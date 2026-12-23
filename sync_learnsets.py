#!/usr/bin/env python3
"""Refresh the public Pokédex from a configured Hoenn's Last Wish source tree."""

import argparse
import importlib.util
import json
import re
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parent
TILE_SIZE = 64
TILES_PER_ROW = 16
BASE_FORMS = {
    "SPECIES_CASTFORM": "SPECIES_CASTFORM_NORMAL",
    "SPECIES_DUDUNSPARCE": "SPECIES_DUDUNSPARCE_TWO_SEGMENT",
    "SPECIES_DEOXYS": "SPECIES_DEOXYS_NORMAL",
}
# These four existing public entries do not have regional Pokédex numbers.
EXTRAS = ("SPECIES_ARTICUNO", "SPECIES_ZAPDOS", "SPECIES_MOLTRES", "SPECIES_MEWTWO")
STAT_FIELDS = ("HP", "Attack", "Defense", "SpAttack", "SpDefense", "Speed")


def load_exporter(source):
    path = source / "tools/wishdex/generate.py"
    if not path.is_file():
        raise SystemExit(f"WishDex exporter not found in {source}")
    spec = importlib.util.spec_from_file_location("wishdex_game", path)
    exporter = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(exporter)
    return exporter


def regional_species(source, exporter):
    text = exporter.preprocess('#include "constants/pokedex.h"\n')
    enum = text.split("enum HoennDexOrder", 1)[1].split("};", 1)[0]
    hoenn_ids = re.findall(r"\b(HOENN_DEX_\w+)\s*,", enum)
    assert hoenn_ids.pop(0) == "HOENN_DEX_NONE"

    table = (source / "src/pokemon.c").read_text(encoding="utf-8")
    table = table.split("static const enum NationalDexOrder sHoennToNationalOrder", 1)[1]
    table = table.split("};", 1)[0]
    table = exporter.preprocess(
        "#define HOENN_TO_NATIONAL(name) [HOENN_DEX_##name - 1] = NATIONAL_DEX_##name\n"
        + table
    )
    mapping = dict(re.findall(
        r"\[(HOENN_DEX_\w+)\s*-\s*1\]\s*=\s*(NATIONAL_DEX_\w+)", table
    ))
    assert set(hoenn_ids) == set(mapping), "Regional Pokédex mapping is incomplete"

    slots = []
    for number in hoenn_ids:
        slot = mapping[number].replace("NATIONAL_DEX_", "SPECIES_", 1)
        slots.append(BASE_FORMS.get(slot, slot))
    assert len(slots) == len(set(slots)), "Regional Pokédex contains duplicate species"
    return slots


def redact_hidden(text, hidden_names):
    for name in hidden_names:
        text = re.sub(rf"\b{re.escape(name)}\b", "an undiscovered Pokémon", text, flags=re.I)
    return text


def evolution_key(entry):
    # Retain the site's curated wording for equivalent game rules.
    method = entry["method"].lower().replace("’", "'").replace("up-grade", "upgrade")
    method = method.removeprefix("use ").replace("while ", "").replace(" in ", " at ")
    method = method.replace(" (female)", " if female").replace(" (male)", " if male")
    return entry["target"], method


def refresh_profile(row, slot, exporter, tables, hidden_names, curated):
    species, shared, _, learnsets, abilities, moves, items = tables
    block = species[slot]
    ability_names = []
    for index, expression in enumerate(exporter.split_arguments(exporter.field(block, "abilities")[1:-1])):
        token = exporter.evaluate(expression)
        if token == "ABILITY_NONE":
            continue
        label = abilities[token] + (" (Hidden)" if index == 2 else "")
        if label not in ability_names:
            ability_names.append(label)

    description = exporter.field(block, "description")
    description = exporter.strings(description) if '"' in description else shared[description]
    description = redact_hidden(" ".join(description.replace("$", "").split()), hidden_names)

    evolutions = row["evolutions"]
    try:
        game_evolutions = exporter.evolution_details(
            exporter.field(block, "evolutions"), species, moves, items
        )
    except ValueError as error:
        if not str(error).startswith("Unsupported evolution "):
            raise
        curated.append(row["name"])
    else:
        if [evolution_key(e) for e in evolutions] != [evolution_key(e) for e in game_evolutions]:
            evolutions = game_evolutions
    evolutions = [
        {key: redact_hidden(value, hidden_names) for key, value in evolution.items()}
        for evolution in evolutions
    ]

    row.update(
        types=exporter.type_names(exporter.field(block, "types")),
        stats=[exporter.evaluate(exporter.field(block, "base" + field)) for field in STAT_FIELDS],
        abilities=ability_names,
        species=exporter.strings(exporter.field(block, "categoryName")) + " Pokémon",
        description=description,
        height=f"{exporter.evaluate(exporter.field(block, 'height')) / 10:.1f} m",
        weight=f"{exporter.evaluate(exporter.field(block, 'weight')) / 10:.1f} kg",
        moveset=[[level, moves[move]] for level, move in learnsets[exporter.field(block, "levelUpLearnset")]],
        evolutions=evolutions,
    )


def paste_tile(sheet, tile, picture):
    x = TILE_SIZE * (tile % TILES_PER_ROW)
    y = TILE_SIZE * (tile // TILES_PER_ROW)
    assert picture is not None and picture.size == (TILE_SIZE, TILE_SIZE)
    assert x + TILE_SIZE <= sheet.width and y + TILE_SIZE <= sheet.height, f"Sprite tile {tile} is out of bounds"
    sheet.paste(picture, (x, y))


def synchronize(source, check=False):
    exporter = load_exporter(source)
    tables = exporter.game_tables()
    species, _, graphics, *_ = tables
    hidden_names = [exporter.strings(exporter.field(species[slot], "speciesName"))
                    for slot in exporter.HIDDEN]
    wish_ids = {slot: index for index, slot in enumerate(exporter.MANIFEST, 1)}

    target = ROOT / "pokedex-data.js"
    original = target.read_text(encoding="utf-8")
    match = re.search(r"window\.HLW_POKEDEX\s*=\s*", original)
    if not match:
        raise SystemExit("Array HLW_POKEDEX not found.")
    old_data, end = json.JSONDecoder().raw_decode(original[match.end():])
    old_rows = {row.get("name", row.get("hiddenId")): row for row in old_data}
    assert len(old_rows) == len(old_data), "Duplicate public Pokédex entry"

    sheet_paths = {"tile": ROOT / "images/pokedex.png",
                   "frameTile": ROOT / "images/dex-frames.png",
                   "shinyTile": ROOT / "images/dex-shiny.png"}
    sheets = {key: Image.open(path).convert("RGBA") for key, path in sheet_paths.items()}
    initial_pixels = {key: image.tobytes() for key, image in sheets.items()}
    used_tiles = {key: set() for key in sheets}

    regional = regional_species(source, exporter)
    slots = regional + [slot for slot in EXTRAS if slot not in regional]
    data = []
    public_keys = set()
    updated = 0
    curated = []
    for slot in slots:
        block = species[slot]
        name = exporter.public_species_name(slot, species)
        key = wish_ids[slot] if slot in exporter.HIDDEN else name
        if key not in old_rows and slot in wish_ids and wish_ids[slot] in old_rows:
            # A newly revealed entry previously keyed its silhouette by Wish ID.
            key = wish_ids[slot]
        if key not in old_rows:
            raise SystemExit(f"Missing public Pokédex entry for {key!r}; add its sprite metadata first")
        public_keys.add(key)
        if slot in wish_ids:
            # The separate WishDex export owns these profiles and sprites.
            data.append({"hiddenId": key} if slot in exporter.HIDDEN else {"name": name})
            continue

        row = dict(old_rows[key])
        refresh_profile(row, slot, exporter, tables, hidden_names, curated)
        if row != old_rows[key]:
            updated += 1
        for field, sheet in sheets.items():
            if field in row:
                tile = row[field]
                assert tile not in used_tiles[field], f"Duplicate {field} {tile}"
                used_tiles[field].add(tile)
                picture = exporter.image_for(block, graphics, frame=int(field == "frameTile"),
                                             shiny=field == "shinyTile")
                paste_tile(sheet, tile, picture)
        data.append(row)

    assert public_keys == set(old_rows), "Public Pokédex contains entries absent from the game roster and extras"
    assert len(wish_ids) == sum(slot in wish_ids for slot in slots), "Missing WishDex profile from the public roster"
    array = "[\n" + ",\n".join(
        "    " + json.dumps(row, ensure_ascii=False, separators=(",", ":"))
        for row in data
    ) + "\n]"
    prefix = re.sub(r"then the \d+ extra entries", f"then the {len(slots) - len(regional)} extra entries",
                    original[:match.end()])
    result = prefix + array + original[match.end() + end:]
    for name in hidden_names:
        assert name.lower() not in result.lower(), "Unrevealed Wish Form leaked into the public Pokédex"

    changed = []
    if result != original:
        changed.append(target.name)
        if not check:
            target.write_text(result, encoding="utf-8")
    for field, sheet in sheets.items():
        if sheet.tobytes() != initial_pixels[field]:
            changed.append(str(sheet_paths[field].relative_to(ROOT)))
            if not check:
                sheet.save(sheet_paths[field])

    if check and changed:
        raise SystemExit("Pokédex needs regeneration:\n" + "\n".join(changed))
    print(f"Pokédex: {len(regional)} regional entries, {len(slots) - len(regional)} extras, "
          f"{len(wish_ids)} Wish profiles ({len(exporter.HIDDEN)} hidden), {len(slots) - len(wish_ids)} refreshed non-Wish profiles.")
    print(f"{updated} profile changes, {len(changed)} {'outdated' if check else 'updated'} files.")
    print("Curated evolution text retained:", ", ".join(curated) or "none")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, nargs="?", default=Path.home() / "Projects/HLW",
                        help="path to the game source repository")
    parser.add_argument("--check", action="store_true", help="verify exports without writing")
    args = parser.parse_args()
    synchronize(args.source.expanduser().resolve(), args.check)
