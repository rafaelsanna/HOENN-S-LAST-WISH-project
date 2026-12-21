import re
import json
import shutil
from pathlib import Path

source = Path.home() / "HOENN-S-LAST-WISH-source/src/data/pokemon/level_up_learnsets/gen_9.h"
target = Path.home() / "HOENN-S-LAST-WISH-project/pokedex-data.js"

def normalize(name):
    return re.sub(r"[^a-z0-9]", "", name.lower())

text = source.read_text(encoding="utf-8")
original = target.read_text(encoding="utf-8")

blocks = re.findall(
    r"static\s+const\s+struct\s+LevelUpMove\s+"
    r"s(\w+)LevelUpLearnset\[\]\s*=\s*\{(.*?)\};",
    text, re.S
)

learnsets = {}

for name, body in blocks:
    # Evita interpretar blocos com condicionais internas.
    if re.search(r"^\s*#", body, re.M):
        continue

    moves = re.findall(
        r"LEVEL_UP_MOVE\(\s*(\d+)\s*,\s*MOVE_(\w+)\s*\)",
        body
    )

    if moves:
        key = normalize(name)
        if key in learnsets:
            raise SystemExit("Nome ambiguo: " + name)
        learnsets[key] = moves

match = re.search(
    r"window\.HLW_POKEDEX\s*=\s*", original
)

if not match:
    raise SystemExit("Array HLW_POKEDEX nao encontrado.")

data, end = json.JSONDecoder().raw_decode(
    original[match.end():]
)

# Preserva a grafia dos golpes ja existentes no site.
move_names = {}

for pokemon in data:
    for level, name in pokemon.get("moveset", []):
        move_names[normalize(name)] = name

special = {
    "WILL_O_WISP": "Will-O-Wisp",
    "U_TURN": "U-turn",
    "X_SCISSOR": "X-Scissor",
    "DOUBLE_EDGE": "Double-Edge",
    "BABY_DOLL_EYES": "Baby-Doll Eyes",
    "SELF_DESTRUCT": "Self-Destruct",
    "FREEZE_DRY": "Freeze-Dry",
    "SOFT_BOILED": "Soft-Boiled",
    "POWER_UP_PUNCH": "Power-Up Punch",
    "WAKE_UP_SLAP": "Wake-Up Slap",
    "V_CREATE": "V-create",
}

def move_name(token):
    return move_names.get(
        normalize(token),
        special.get(token, token.replace("_", " ").title())
    )

updated = []
missing = []
hidden = 0

for pokemon in data:
    name = pokemon.get("name", "")

    # Preserva entradas ocultas e silhuetas.
    if "moveset" not in pokemon:
        hidden += 1
        continue

    aliases = {
        "Nidoran♀": "nidoranf",
        "Nidoran♂": "nidoranm",
        "Deoxys": "deoxysnormal",
    }
    key = aliases.get(name, normalize(name))

    if key not in learnsets:
        missing.append(name)
        continue

    new_moves = [
        [int(level), move_name(move)]
        for level, move in learnsets[key]
    ]

    old_moves = pokemon["moveset"]

    if new_moves != old_moves:
        updated.append(
            (name, len(old_moves), len(new_moves))
        )
        pokemon["moveset"] = new_moves

array = "[\n" + ",\n".join(
    "    " + json.dumps(
        pokemon,
        ensure_ascii=False,
        separators=(",", ":")
    )
    for pokemon in data
) + "\n]"

result = (
    original[:match.end()]
    + array
    + original[match.end() + end:]
)

backup = target.with_suffix(".js.bak")

if not backup.exists():
    shutil.copy2(target, backup)

target.write_text(result, encoding="utf-8")

for name, old, new in updated:
    print(f"{name}: {old} -> {new} golpes")

print("\n========== HLW SYNC ==========")
print("Learnsets encontrados:", len(learnsets))
print("Pokemon atualizados:", len(updated))
print("Entradas ocultas preservadas:", hidden)
print("Sem correspondencia:", len(missing))

if missing:
    print(", ".join(missing))

print("Backup:", backup)
print("Sincronizacao concluida.")
