// Data for the Buffs page. Keep this list close to the changes in the ROM.
(function () {
    'use strict';

    window.HLW_BUFFS = {
    "featured": [
        {
            "move": "Hidden Power",
            "tags": [
                "rework"
            ],
            "eyebrow": "Adaptive category + visual QoL",
            "summary": "Hidden Power now chooses Physical or Special damage from the user's offensive stats, giving physical attackers IV-based coverage too.",
            "changes": [
                "60 power · 100% accuracy · 15 PP",
                "Physical when Attack > Sp. Atk; Special when Sp. Atk is higher or tied.",
                "IVs determine the type. Category uses stats with IVs, EVs and Nature, ignoring stat stages, held items and Abilities. Damage bonuses still work normally.",
                "Does not make contact. Technician still boosts its 60 power.",
                "Visual QoL: the orbiting and scattering orbs, plus the user's flash, match the actual type: green for Grass, orange for Fire, blue for Water and yellow for Electric, with distinct palettes for all 16 Hidden Power types.",
                "The effective type and category appear in the summary, battle and teaching previews, so you can check before teaching."
            ]
        },
        {
            "move": "Cut",
            "tags": [
                "power",
                "type",
                "accuracy"
            ],
            "eyebrow": "HM rework",
            "summary": "Cut is now a reliable physical Bug-type attack instead of a forgettable Normal-type utility move.",
            "changes": [
                "Power 50 → 70",
                "Type Normal → Bug",
                "Accuracy 95% → 100%"
            ]
        },
        {
            "move": "Covet",
            "tags": [
                "type"
            ],
            "eyebrow": "Item utility",
            "summary": "Covet keeps its item-stealing identity while joining the Fairy type.",
            "changes": [
                "Type Normal → Fairy",
                "Still steals the target's held item"
            ]
        },
        {
            "move": "Rock Smash",
            "tags": [
                "rework",
                "power"
            ],
            "eyebrow": "HM utility",
            "summary": "The early HM finally feels worth carrying: Rock Smash is a dependable Fighting-type attack with a useful Defense drop.",
            "changes": [
                "Power 20 → 40",
                "100% accuracy",
                "50% chance to lower Defense"
            ]
        },
        {
            "move": "Flash",
            "tags": [
                "rework"
            ],
            "eyebrow": "Field rework",
            "summary": "Flash now lights the battlefield for every Pokémon instead of lowering one target's accuracy.",
            "changes": [
                "Field effect shared by all battlers",
                "Most moves bypass accuracy checks for 5 turns; one-hit-KO moves are excluded",
                "No target selection required"
            ]
        },
        {
            "move": "Meditate",
            "tags": [
                "rework"
            ],
            "eyebrow": "Stat buff",
            "summary": "Meditate becomes a compact offensive and defensive setup option.",
            "changes": [
                "Raises Attack",
                "Raises Special Defense"
            ]
        },
        {
            "move": "Constrict",
            "tags": [
                "power",
                "rework"
            ],
            "eyebrow": "Early-game buff",
            "summary": "Constrict is no longer a weak gamble: every hit now reliably slows the target.",
            "changes": [
                "Power 10 → 40",
                "Speed -1 chance 10% → 100%"
            ]
        },
        {
            "move": "Odor Sleuth",
            "tags": [
                "rework"
            ],
            "eyebrow": "Battle information",
            "summary": "Odor Sleuth keeps its anti-evasion and Ghost-busting effect while revealing the target's held item.",
            "changes": [
                "Reveals the target's held item",
                "Still ignores evasion",
                "Still lets Normal- and Fighting-type moves hit Ghosts"
            ]
        },
        {
            "move": "Foresight",
            "tags": [
                "rework"
            ],
            "eyebrow": "Battle information",
            "summary": "Foresight keeps its anti-evasion and Ghost-busting effect while revealing the target's Ability.",
            "changes": [
                "Reveals the target's Ability",
                "Still ignores evasion",
                "Still lets Normal- and Fighting-type moves hit Ghosts"
            ]
        },
        {
            "move": "Attract",
            "tags": [
                "rework",
                "type"
            ],
            "eyebrow": "Infatuation rework",
            "summary": "Attract now works regardless of the target's gender, so same-gender Pokémon can fall in love too.",
            "changes": [
                "Type Normal → Fairy",
                "Infatuates targets regardless of gender",
                "Genderless Pokémon remain unaffected"
            ]
        },
        {
            "move": "Temper Flare",
            "tags": [
                "rework",
                "power",
                "pp"
            ],
            "eyebrow": "Desperation attack",
            "summary": "Temper Flare is stronger and more reliable while keeping its double-power payoff after a failed move.",
            "changes": [
                "Power 75 → 80",
                "PP 10 → 20",
                "Power still doubles if the last move failed"
            ]
        },
        {
            "move": "Spite",
            "tags": [
                "rework",
                "pp"
            ],
            "eyebrow": "Double-battle buff",
            "summary": "Spite now applies to both opposing Pokémon, making its PP denial useful in doubles.",
            "changes": [
                "Targets both opposing Pokémon",
                "Reduces each foe's last move PP"
            ]
        },
        {
            "move": "Grudge",
            "tags": [
                "rework",
                "pp"
            ],
            "eyebrow": "Last stand",
            "summary": "When the user faints after being hit, the attacking Pokémon loses all four move PP. It can still switch out normally.",
            "changes": [
                "Zeros all PP of the attacker",
                "The affected Pokémon uses Struggle if it stays in",
                "Only the attacker that caused the faint is affected"
            ]
        }
    ],
    "pokemon": [
        {
            "name": "Butterfree",
            "sprite": "images/teams/pokemon/butterfree.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Second Ability: Swarm → Shield Dust"
            ]
        },
        {
            "name": "Beedrill",
            "sprite": "images/teams/pokemon/beedrill.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Adaptability added as an Ability"
            ]
        },
        {
            "name": "Fearow",
            "sprite": "images/teams/pokemon/fearow.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Attack 90 → 100",
                "Second Ability: None → Sniper",
                "Hidden Ability: Sniper → Reckless"
            ]
        },
        {
            "name": "Arbok",
            "sprite": "images/teams/pokemon/arbok.png",
            "tags": ["ability"],
            "changes": [
                "Hidden Ability: Unnerve → Strong Jaw"
            ]
        },
        {
            "name": "Raichu",
            "sprite": "images/teams/pokemon/raichu.png",
            "tags": ["ability"],
            "changes": [
                "Second Ability: None → Lightning Rod",
                "Hidden Ability: Lightning Rod → Electric Surge"
            ]
        },
        {
            "name": "Sandslash",
            "sprite": "images/teams/pokemon/sandslash.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Speed 65 → 75",
                "Second Ability: None → Sand Rush",
                "Hidden Ability: Sand Rush → Tough Claws"
            ]
        },
        {
            "name": "Victreebel",
            "sprite": "images/teams/pokemon/victreebel.png",
            "tags": ["ability"],
            "changes": [
                "Second Ability: None → Innards Out"
            ]
        },
        {
            "name": "Dewgong",
            "sprite": "images/teams/pokemon/dewgong.png",
            "tags": ["stats"],
            "changes": [
                "Attack 70 → 50",
                "Special Attack 70 → 100"
            ]
        },
        {
            "name": "Kingler",
            "sprite": "images/teams/pokemon/kingler.png",
            "tags": ["stats"],
            "changes": [
                "HP 55 → 75"
            ]
        },
        {
            "name": "Electabuzz",
            "sprite": "images/teams/pokemon/electabuzz.png",
            "tags": ["ability"],
            "changes": [
                "Second Ability: None → Minus"
            ]
        },
        {
            "name": "Magmar",
            "sprite": "images/teams/pokemon/magmar.png",
            "tags": ["ability"],
            "changes": [
                "Second Ability: None → Flash Fire"
            ]
        },
        {
            "name": "Magmortar",
            "sprite": "images/teams/pokemon/magmortar.png",
            "tags": ["ability"],
            "changes": [
                "Second Ability: None → Mega Launcher"
            ]
        },
        {
            "name": "Electivire",
            "sprite": "images/teams/pokemon/electivire.png",
            "tags": ["ability"],
            "changes": [
                "Second Ability: None → Reckless"
            ]
        },
        {
            "name": "Noctowl",
            "sprite": "images/teams/pokemon/noctowl.png",
            "tags": ["type", "stats"],
            "typesBefore": ["normal", "flying"],
            "typesAfter": ["dark", "flying"],
            "changes": [
                "Type Normal / Flying → Dark / Flying",
                "Defense 50 → 65",
                "Special Attack 86 → 100"
            ]
        },
        {
            "name": "Vaporeon",
            "sprite": "images/teams/pokemon/vaporeon.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "Attack 65 → 40",
                "Special Defense 95 → 110",
                "Speed 65 → 75",
                "Rain Dish added as a second Ability; Water Absorb and Hydration remain unchanged"
            ]
        },
        {
            "name": "Jolteon",
            "sprite": "images/teams/pokemon/jolteon.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Lightning Rod added as a second Ability; Volt Absorb remains primary",
                "Quick Feet replaced by Galvanize as the Hidden Ability"
            ]
        },
        {
            "name": "Flareon",
            "sprite": "images/teams/pokemon/flareon.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "Speed 65 → 85",
                "Special Attack 95 → 75",
                "Solar Power added as a second Ability; Flash Fire and Guts remain unchanged"
            ]
        },
        {
            "name": "Espeon",
            "sprite": "images/teams/pokemon/espeon.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Telepathy added as a second Ability; Synchronize and Magic Bounce remain unchanged"
            ]
        },
        {
            "name": "Umbreon",
            "sprite": "images/teams/pokemon/umbreon.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Inner Focus moved to the second Ability slot; Synchronize remains primary",
                "Magic Guard added as the Hidden Ability"
            ]
        },
        {
            "name": "Glaceon",
            "sprite": "images/teams/pokemon/glaceon.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "HP 65 → 75",
                "Attack 60 → 40",
                "Speed 65 → 75",
                "Ice Body moved to the second Ability slot; Snow Cloak remains primary",
                "Slush Rush added as the Hidden Ability"
            ]
        },
        {
            "name": "Leafeon",
            "sprite": "images/teams/pokemon/leafeon.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Chlorophyll moved to the second Ability slot; Leaf Guard remains primary",
                "Sharpness added as the Hidden Ability"
            ]
        },
        {
            "name": "Sylveon",
            "sprite": "images/teams/pokemon/sylveon.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Healer added as a second Ability; Cute Charm and Pixilate remain available"
            ]
        },
        {
            "name": "Sunflora",
            "sprite": "images/teams/pokemon/sunflora.png",
            "tags": ["ability"],
            "changes": [
                "Hidden Ability: Early Bird → Fire Mane"
            ]
        },
        {
            "name": "Kangaskhan",
            "sprite": "images/teams/pokemon/kangaskhan.png",
            "tags": ["ability"],
            "changes": [
                "First Ability: Early Bird → Inner Focus",
                "Hidden Ability: Inner Focus → Parental Bond"
            ]
        },
        {
            "name": "Seaking",
            "sprite": "images/teams/pokemon/seaking.png",
            "tags": ["stats"],
            "changes": [
                "Special Attack 65 → 92"
            ]
        },
        {
            "name": "Ampharos",
            "sprite": "images/teams/pokemon/ampharos.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Attack 75 → 65",
                "Special Attack 115 → 125",
                "Second Ability: None → Plus",
                "Hidden Ability: Plus → Mold Breaker"
            ]
        },
        {
            "name": "Wailord",
            "sprite": "images/teams/pokemon/wailord.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Attack 90 → 60",
                "Defense 45 → 60",
                "Special Defense 45 → 60",
                "Second Ability: Oblivious → Thick Fat"
            ]
        },
        {
            "name": "Sudowoodo",
            "sprite": "images/teams/pokemon/sudowoodo.png",
            "tags": ["type", "stats"],
            "typesBefore": ["rock"],
            "typesAfter": ["rock", "grass"],
            "changes": [
                "HP 70 → 90",
                "Type Rock → Rock / Grass"
            ]
        },
        {
            "name": "Sableye",
            "sprite": "images/teams/pokemon/sableye.png",
            "tags": ["stats"],
            "changes": [
                "HP 50 → 60",
                "Defense 75 → 85",
                "Special Defense 65 → 75"
            ]
        },
        {
            "name": "Tropius",
            "sprite": "images/teams/pokemon/tropius.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Special Attack 72 → 92",
                "First Ability: Chlorophyll → Thick Fat"
            ]
        },
        {
            "name": "Scyther",
            "sprite": "images/teams/pokemon/scyther.png",
            "tags": ["ability"],
            "changes": [
                "Swarm → Sharpness"
            ]
        },
        {
            "name": "Golduck",
            "sprite": "images/teams/pokemon/golduck.png",
            "tags": ["type", "stats"],
            "typesBefore": ["water"],
            "typesAfter": ["water", "psychic"],
            "changes": [
                "Type Water → Water / Psychic",
                "Attack 82 → 95",
                "Speed 85 → 95"
            ]
        },
        {
            "name": "Parasect",
            "sprite": "images/teams/pokemon/parasect.png",
            "tags": ["stats"],
            "changes": [
                "HP 60 → 80"
            ]
        },
        {
            "name": "Houndoom",
            "sprite": "images/teams/pokemon/houndoom.png",
            "tags": ["ability"],
            "changes": [
                "Early Bird → Unnerve",
                "Hidden Ability: Unnerve → Solar Power"
            ]
        },
        {
            "name": "Exploud",
            "sprite": "images/teams/pokemon/exploud.png",
            "tags": ["ability"],
            "changes": [
                "Second Ability: None → Scrappy",
                "Hidden Ability: Scrappy → Punk Rock"
            ]
        },
        {
            "name": "Mawile",
            "sprite": "images/teams/pokemon/mawile.png",
            "tags": ["ability"],
            "changes": [
                "Hyper Cutter → Huge Power"
            ]
        },
        {
            "name": "Manectric",
            "sprite": "images/teams/pokemon/manectric.png",
            "tags": ["ability"],
            "changes": [
                "Hidden Ability: Minus → Intimidate"
            ]
        },
        {
            "name": "Grumpig",
            "sprite": "images/teams/pokemon/grumpig.png",
            "tags": ["ability"],
            "changes": [
                "Hidden Ability: Gluttony → Psychic Surge"
            ]
        },
        {
            "name": "Hypno",
            "sprite": "images/teams/pokemon/hypno.png",
            "tags": ["ability"],
            "changes": [
                "Hidden Ability: Inner Focus → Psychic Surge"
            ]
        },
        {
            "name": "Mantine",
            "sprite": "images/teams/pokemon/mantine.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Defense 70 → 90",
                "Water Veil → Water Bubble"
            ]
        },
        {
            "name": "Delibird",
            "sprite": "images/teams/pokemon/delibird.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Attack 55 → 85",
                "Hidden Ability: Insomnia → Technician"
            ]
        },
        {
            "name": "Donphan",
            "sprite": "images/teams/pokemon/donphan.png",
            "tags": ["ability"],
            "changes": [
                "Second Ability: None → Sand Veil",
                "Hidden Ability: Sand Veil → Stamina"
            ]
        },
        {
            "name": "Octillery",
            "sprite": "images/teams/pokemon/octillery.png",
            "tags": ["ability"],
            "changes": [
                "Hidden Ability: Moody → Mega Launcher"
            ]
        },
        {
            "name": "Kecleon",
            "sprite": "images/teams/pokemon/kecleon.png",
            "tags": ["stats", "ability"],
            "changes": [
                "HP 60 → 75",
                "Attack 90 → 100",
                "Special Attack 60 → 50",
                "Protean uses its Gen 6 behavior and can change type before every compatible move",
                "Color Change changes type before incoming damage is calculated"
            ]
        },
        {
            "name": "Spinda",
            "sprite": "images/teams/pokemon/spinda.png",
            "tags": ["stats"],
            "changes": [
                "Base Stat Total 360 → 420",
                "All six base stats 60 → 70"
            ]
        },
        {
            "name": "Castform",
            "sprite": "images/teams/pokemon/castform.png",
            "tags": ["stats"],
            "changes": [
                "Weather forms redistribute stats while preserving the 420 BST",
                "Sunny: HP 70 → 40, Attack 70 → 100, Speed 70 → 40, Special Attack 70 → 100",
                "Rainy: Attack 70 → 40, Defense 70 → 40, Speed 70 → 100, Special Defense 70 → 100",
                "Snowy: Attack 70 → 40, Defense 70 → 40, Speed 70 → 100, Special Attack 70 → 100"
            ]
        },
        {
            "name": "Lunatone",
            "sprite": "images/teams/pokemon/lunatone.png",
            "tags": ["stats"],
            "changes": [
                "Attack 55 → 45",
                "Special Attack 95 → 105"
            ]
        },
        {
            "name": "Solrock",
            "sprite": "images/teams/pokemon/solrock.png",
            "tags": ["stats"],
            "changes": [
                "Attack 95 → 105",
                "Special Attack 55 → 45"
            ]
        },
        {
            "name": "Claydol",
            "sprite": "images/teams/pokemon/claydol.png",
            "tags": ["stats"],
            "changes": [
                "Attack 70 → 40",
                "Special Attack 70 → 100"
            ]
        },
        {
            "name": "Armaldo",
            "sprite": "images/teams/pokemon/armaldo.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Speed 45 → 65",
                "Special Attack 70 → 50",
                "Second Ability: None → Swift Swim",
                "Hidden Ability: Swift Swim → Tough Claws"
            ]
        },
        {
            "name": "Rapidash",
            "sprite": "images/teams/pokemon/rapidash.png",
            "tags": ["stats"],
            "changes": [
                "Speed 105 → 115",
                "Special Defense 80 → 70",
                "Stat redistribution; total BST unchanged"
            ]
        },
        {
            "name": "Farfetch'd",
            "sprite": "images/teams/pokemon/farfetchd.png",
            "tags": ["stats"],
            "changes": [
                "Speed 60 → 80"
            ]
        },
        {
            "name": "Dudunsparce",
            "sprite": "images/teams/pokemon/dudunsparce.png",
            "tags": ["type"],
            "typesBefore": ["normal"],
            "typesAfter": ["ground", "flying"],
            "changes": [
                "Type Normal → Ground / Flying"
            ]
        },
        {
            "name": "Altaria",
            "sprite": "images/teams/pokemon/altaria.png",
            "tags": ["type", "ability"],
            "typesBefore": ["dragon", "flying"],
            "typesAfter": ["dragon", "fairy"],
            "changes": [
                "Type Dragon / Flying → Dragon / Fairy",
                "Pixilate added to the Swablu line"
            ]
        },
        {
            "name": "Zangoose",
            "sprite": "images/teams/pokemon/zangoose.png",
            "tags": ["ability"],
            "changes": [
                "Tough Claws added as an Ability",
                "Toxic Boost featured on the Champion's set"
            ]
        },
        {
            "name": "Banette",
            "sprite": "images/teams/pokemon/banette.png",
            "tags": ["type", "stats", "moves", "ability"],
            "typesBefore": ["ghost"],
            "typesAfter": ["ghost", "normal"],
            "changes": [
                "Type Ghost → Ghost / Normal",
                "HP 64 → 87",
                "Attack 115 → 125",
                "Special Attack 83 → 50 (physical redistribution)",
                "Second Ability: Frisk → Prankster",
                "Prankster gives priority to Encore",
                "Body Slam, Retaliate and Double-Edge gain Normal-type STAB"
            ]
        },
        {
            "name": "Absol",
            "sprite": "images/teams/pokemon/absol.png",
            "tags": ["stats", "ability"],
            "changes": [
                "Speed 75 → 95",
                "Super Luck → Magic Bounce"
            ]
        },
        {
            "name": "Glalie",
            "sprite": "images/teams/pokemon/glalie.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Inner Focus → Refrigerate",
                "Normal moves such as Body Slam, Hyper Voice, Double-Edge and Explosion become Ice-type STAB"
            ]
        },
        {
            "name": "Froslass",
            "sprite": "images/teams/pokemon/froslass.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "Attack 80 → 60",
                "Special Attack 80 → 100",
                "Second Ability: None → Cursed Body",
                "Hidden Ability: Cursed Body → Snow Warning"
            ]
        },
        {
            "name": "Xatu",
            "sprite": "images/teams/pokemon/xatu.png",
            "tags": ["stats", "moves", "ability"],
            "designNote": "Xatu's offensive stats were swapped to give it a physical identity alongside HLW's Pidgeot, which focuses on special attacks. Tough Claws powers its contact moves, while Magic Bounce remains an alternative.",
            "changes": [
                "Attack 75 → 95",
                "Special Attack 95 → 75",
                "Second Ability: Early Bird → Tough Claws",
                "Tough Claws strengthens Knock Off, Psychic Fangs, Shadow Claw and Brave Bird",
                "Magic Bounce retained as the Hidden Ability",
                "Stat redistribution; total BST remains 470"
            ]
        },
        {
            "name": "Golem",
            "sprite": "images/teams/pokemon/golem.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Hidden Ability: Sand Veil → Solid Rock",
                "Solid Rock reduces damage from super-effective attacks",
                "Head Smash gains recoil immunity when used with Rock Head",
                "130 base Defense and Iron Defense support Body Press"
            ]
        },
        {
            "name": "Lanturn",
            "sprite": "images/teams/pokemon/lanturn.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "Attack 58 → 38",
                "Special Attack 76 → 96",
                "Illuminate activates Flash on entry",
                "Flash lets most moves bypass accuracy checks for 5 turns on both sides",
                "Hydro Pump and Zap Cannon benefit from the Flash field",
                "Parabolic Charge and Life Dew add recovery options",
                "Illuminate also prevents Accuracy drops and ignores the target's evasion boosts"
            ]
        },
        {
            "name": "Plusle",
            "sprite": "images/teams/pokemon/plusle.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "Special Attack 85 → 95",
                "Special Defense 75 → 65",
                "Second Ability: None → Lightning Rod",
                "Hidden Ability: Lightning Rod → Transistor",
                "Transistor strengthens Electric attacks",
                "Electric Terrain supports Rising Voltage; Parabolic Charge adds recovery"
            ]
        },
        {
            "name": "Minun",
            "sprite": "images/teams/pokemon/minun.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "Special Attack 75 → 65",
                "Special Defense 85 → 95",
                "Second Ability: None → Volt Absorb",
                "Hidden Ability: Volt Absorb → Battery",
                "Battery strengthens allies' special attacks in doubles",
                "Follow Me redirects attacks; Life Dew and Heal Pulse provide team healing"
            ]
        },
        {
            "name": "Barboach",
            "sprite": "images/teams/pokemon/barboach.png",
            "tags": ["moves"],
            "changes": [
                "Acid Armor adds strong physical setup",
                "Aqua Jet provides Water-type priority",
                "Yawn pressures opponents to switch or fall asleep",
                "Stockpile raises both defenses and supports Swallow or Spit Up"
            ]
        },
        {
            "name": "Whiscash",
            "sprite": "images/teams/pokemon/whiscash.png",
            "tags": ["moves", "ability"],
            "includeLevelOneBuffs": true,
            "changes": [
                "Hidden Ability: Hydration → Simple",
                "Acid Armor: +4 Defense with Simple",
                "Amnesia: +4 Special Defense with Simple",
                "Work Up: +2 Attack and Special Attack with Simple",
                "Body Press turns the boosted Defense into offensive pressure"
            ]
        },
        {
            "name": "Lileep",
            "sprite": "images/teams/pokemon/lileep.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Second Ability: None → Regenerator",
                "Regenerator adds recovery when switching out",
                "Synthesis adds reliable recovery; Acid Spray supports special offense"
            ]
        },
        {
            "name": "Cradily",
            "sprite": "images/teams/pokemon/cradily.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "Attack 81 → 61",
                "Special Attack 81 → 101",
                "Stat redistribution; total BST unchanged",
                "Second Ability: None → Regenerator",
                "Regenerator and Strength Sap provide recovery options",
                "Power Gem supplies special Rock-type STAB; Body Press uses Defense for damage"
            ]
        },
        {
            "name": "Murkrow",
            "sprite": "images/teams/pokemon/murkrow.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Tailwind available at level 28 and Parting Shot added at level 30",
                "Prankster gives both support moves priority",
                "Tailwind boosts the team's Speed; Parting Shot weakens the target and pivots to a teammate"
            ]
        },
        {
            "name": "Honchkrow",
            "sprite": "images/teams/pokemon/honchkrow.png",
            "tags": ["stats", "moves"],
            "changes": [
                "Defense 52 → 62",
                "Special Defense 52 → 62",
                "Speed 71 → 81",
                "Special Attack 105 → 75",
                "Stat redistribution; total BST unchanged"
            ]
        },
        {
            "name": "Misdreavus",
            "sprite": "images/teams/pokemon/misdreavus.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Second Ability: None → Magician",
                "Hidden Ability: None → Perish Body"
            ]
        },
        {
            "name": "Mismagius",
            "sprite": "images/teams/pokemon/mismagius.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Second Ability: None → Magician",
                "Hidden Ability: None → Perish Body"
            ]
        },
        {
            "name": "Ambipom",
            "sprite": "images/teams/pokemon/ambipom.png",
            "tags": ["stats", "moves"],
            "changes": [
                "Attack 100 → 105",
                "Special Attack 60 → 55",
                "Expanded multi-hit coverage for Technician or Skill Link"
            ]
        },
        {
            "name": "Lickilicky",
            "sprite": "images/teams/pokemon/lickilicky.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Hidden Ability: Cloud Nine → Simple",
                "Coil: +2 Attack, Defense and Accuracy with Simple",
                "Amnesia: +4 Special Defense with Simple",
                "Stockpile: +2 Defense and Special Defense per use with Simple",
                "Work Up: +2 Attack and Special Attack with Simple"
            ]
        },
        {
            "name": "Dusclops",
            "sprite": "images/teams/pokemon/dusclops.png",
            "tags": ["moves", "ability"],
            "changes": [
                "Second Ability: None → Frisk",
                "Hidden Ability: Frisk → Perish Body"
            ]
        },
        {
            "name": "Dusknoir",
            "sprite": "images/teams/pokemon/dusknoir.png",
            "tags": ["stats", "moves", "ability"],
            "changes": [
                "HP 45 → 65",
                "Special Attack 65 → 45",
                "Second Ability: None → Frisk",
                "Hidden Ability: Frisk → Iron Fist"
            ]
        },
        {
            "name": "Ariados",
            "sprite": "images/teams/pokemon/ariados.png",
            "tags": ["stats", "ability"],
            "changes": [
                "HP 70 → 80",
                "Attack 90 → 100",
                "Special Attack 60 → 40",
                "Insomnia → Intimidate",
                "Sniper → Toxic Debris"
            ]
        },
        {
            "name": "Ledian",
            "sprite": "images/teams/pokemon/ledian.png",
            "tags": ["type", "stats", "ability"],
            "typesBefore": ["bug", "flying"],
            "typesAfter": ["bug", "fighting"],
            "changes": [
                "Type Bug / Flying → Bug / Fighting",
                "Attack 35 → 110",
                "Early Bird → Guts"
            ]
        },
        {
            "name": "Aggron",
            "sprite": "images/teams/pokemon/aggron.png",
            "tags": ["type", "stats", "ability"],
            "typesBefore": ["steel", "rock"],
            "typesAfter": ["steel"],
            "changes": [
                "Type Steel / Rock → Steel",
                "Special Defense 60 → 80",
                "Second Ability: Rock Head → Heavy Metal",
                "Hidden Ability: Heavy Metal → Filter"
            ]
        },
        {
            "name": "Volbeat",
            "sprite": "images/teams/pokemon/volbeat.png",
            "tags": ["type", "stats", "moves", "ability"],
            "typesBefore": ["bug"],
            "typesAfter": ["bug", "electric"],
            "changes": [
                "Type Bug → Bug / Electric",
                "Special Attack 47 → 90",
                "Tail Glow moved to level 75",
                "Illuminate → Volt Absorb"
            ]
        },
        {
            "name": "Illumise",
            "sprite": "images/teams/pokemon/illumise.png",
            "tags": ["type", "stats", "moves", "ability"],
            "typesBefore": ["bug"],
            "typesAfter": ["bug", "fairy"],
            "changes": [
                "Type Bug → Bug / Fairy",
                "Special Attack 73 → 90",
                "Quiver Dance added at level 75",
                "Oblivious → Sweet Veil"
            ]
        }
    ],
    "abilities": [
        {
            "name": "Forecast",
            "kind": "rework",
            "tags": ["rework", "buff", "global"],
            "eyebrow": "Castform ability rework",
            "affected": "Castform",
            "summary": "Forecast changes Castform's form based on active weather effects and, when no weather effect is active, on the type of the move Castform is about to use.",
            "changes": [
                "Weather still determines Castform's form",
                "When no weather effect is active, a Fire-, Water- or Ice-type move changes Castform before it attacks",
                "The reworked forms receive +5 to every base stat (450 BST)"
            ]
        },
        {
            "name": "Parental Bond",
            "kind": "nerf",
            "tags": ["nerf", "global"],
            "eyebrow": "Damage nerf",
            "affected": "Kangaskhan",
            "summary": "Parental Bond keeps its second hit, but the follow-up is intentionally less overwhelming.",
            "changes": [
                "Second-hit damage 25% → 20%",
                "The ability still gives damaging moves a second hit"
            ]
        },
        {
            "name": "Toxic Boost",
            "kind": "buff",
            "tags": ["buff", "pokemon"],
            "eyebrow": "Pokémon Champions-inspired buff",
            "affected": "Zangoose",
            "summary": "Toxic Boost receives the stronger physical-damage multiplier implemented in Hoenn's Last Wish, inspired by Pokémon Champions.",
            "changes": [
                "Physical damage dealt while poisoned: 1.5× → 2×"
            ]
        },
        {
            "name": "Mega Launcher",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Pulse move coverage",
            "affected": "Octillery",
            "summary": "Mega Launcher keeps its 1.5× pulse-move boost while gaining four additional moves in the HLW move data.",
            "changes": [
                "Now also boosts Octazooka, Zap Cannon, Hydro Cannon and Snipe Shot",
                "Pulse moves still receive a 1.5× power multiplier"
            ]
        },
        {
            "name": "Sharpness",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Slicing move coverage",
            "affected": "Scyther and other Sharpness users",
            "summary": "Sharpness applies its 1.5× power boost to the expanded slicing-move group recognized by HLW.",
            "changes": [
                "Boosts Cut, Razor Leaf, Slash, Fury Cutter, Air Cutter, Aerial Ace, Leaf Blade, Night Slash, Air Slash, X-Scissor, Psycho Cut, Cross Poison and Sacred Sword",
                "Also covers Razor Shell, Secret Sword, Solar Blade, Behemoth Blade, Stone Axe, Ceaseless Edge, Population Bomb, Kowtow Cleave, Bitter Blade, Aqua Cutter, Psyblade, Mighty Cleave and Tachyon Cutter"
            ]
        },
        {
            "name": "Forewarn",
            "kind": "rework",
            "tags": ["rework", "global"],
            "eyebrow": "Switch-in information",
            "affected": "Forewarn users",
            "summary": "Forewarn now reveals the complete moveset currently known for every active opposing Pokémon.",
            "changes": [
                "Reveals all moves of the opposing active Pokémon",
                "In double battles, reveals the moves of both opposing Pokémon"
            ]
        },
        {
            "name": "Color Change",
            "kind": "rework",
            "tags": ["rework", "global"],
            "eyebrow": "Defensive type rework",
            "affected": "Color Change users",
            "summary": "Color Change changes the user's type before the incoming damaging move calculates its effectiveness.",
            "changes": [
                "Changes type before taking a damaging move",
                "The new type applies to that hit's damage calculation",
                "Status, Struggle, Stellar and Mystery moves do not trigger the change"
            ]
        },
        {
            "name": "Protean",
            "kind": "rework",
            "tags": ["rework", "buff", "global"],
            "eyebrow": "Gen 6 behavior rework",
            "affected": "Protean and Libero users",
            "summary": "Protean and Libero now change the user's type before each compatible move, with no once-per-battle activation limit.",
            "changes": [
                "Changes the user's type to the move's type before the move is used",
                "Can activate repeatedly during the same battle",
                "Does not activate for Struggle"
            ]
        },
        {
            "name": "Super Luck",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Out-of-battle shiny buff",
            "affected": "Super Luck users",
            "summary": "Super Luck keeps its critical-hit effect and raises shiny odds by 10% when the user leads the party outside battle.",
            "changes": [
                "Critical-hit effect retained",
                "The lead Pokémon raises wild-encounter shiny odds by 10%"
            ]
        },
        {
            "name": "Healer",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Out-of-battle status buff",
            "affected": "Healer users",
            "summary": "Healer keeps its battle effect and may cure a party member's status when the user leads the party.",
            "changes": [
                "Battle effect retained",
                "Every 50 steps, the lead rolls a 30% chance to cure one party member's status",
                "The lead Pokémon is not selected as the out-of-battle target"
            ]
        },
        {
            "name": "Harvest",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Berry harvest buff",
            "affected": "Harvest users",
            "summary": "Harvest keeps its battle effect and gives the lead Pokémon a 20% chance to receive one extra Berry when harvesting a Berry tree.",
            "changes": [
                "Battle effect retained",
                "Lead Pokémon: 20% chance to receive one additional Berry during harvest"
            ]
        },
        {
            "name": "Keen Eye",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Accuracy buff",
            "affected": "Keen Eye users",
            "summary": "Keen Eye prevents accuracy-stage reductions, ignores the target's evasion stages, and increases the user's move accuracy by 30%.",
            "changes": [
                "Accuracy cannot be lowered",
                "Ignores the target's evasion stages",
                "Move accuracy: 1× → 1.3×"
            ]
        },
        {
            "name": "Vital Spirit",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Status and stat buff",
            "affected": "Vital Spirit users",
            "summary": "Vital Spirit prevents the user from falling asleep and prevents Speed-stage reductions.",
            "changes": [
                "Immune to sleep",
                "Speed cannot be lowered"
            ]
        },
        {
            "name": "Insomnia",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Status and stat buff",
            "affected": "Insomnia users",
            "summary": "Insomnia prevents the user from falling asleep and prevents Special Attack-stage reductions.",
            "changes": [
                "Immune to sleep",
                "Special Attack cannot be lowered"
            ]
        },
        {
            "name": "Limber",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Stat immunity buff",
            "affected": "Limber users",
            "summary": "Limber prevents paralysis and prevents Speed-stage reductions.",
            "changes": [
                "Immune to paralysis",
                "Speed cannot be lowered"
            ]
        },
        {
            "name": "Illuminate",
            "kind": "rework",
            "tags": ["rework", "buff", "global"],
            "eyebrow": "Flash field rework",
            "affected": "Illuminate users",
            "summary": "Illuminate uses Flash when the user enters battle and passively lights caves when the user leads the party.",
            "changes": [
                "Uses Flash on switch-in",
                "Plays Flash's normal move animation",
                "The lead Pokémon activates Flash in caves",
                "Most moves bypass accuracy checks for 5 turns; one-hit-KO moves are excluded",
                "The effect applies to every Pokémon on the field"
            ]
        },
        {
            "name": "Stench",
            "kind": "rework",
            "tags": ["rework", "buff", "global"],
            "eyebrow": "Contact move rework",
            "affected": "Stench users",
            "summary": "Stench keeps its 10% flinch chance and now uses Corrosive Gas when a physical contact move hits the user.",
            "changes": [
                "Retains the original 10% flinch chance",
                "Physical contact hits trigger Corrosive Gas",
                "Corrosive Gas uses its normal move animation and item-removal rules",
                "Sticky Hold and Suction Cups can still protect the item"
            ]
        },
        {
            "name": "Water Veil",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Fire resistance buff",
            "affected": "Water Veil users",
            "summary": "Water Veil prevents burns and reduces damage from Fire-type moves by 30%.",
            "changes": [
                "Fire damage: 1× → 0.7×",
                "Still prevents burns",
                "Lead Pokémon halves wild encounter rate while Surfing"
            ]
        },
        {
            "name": "Rock Head",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Headbutt field buff",
            "affected": "Rock Head users",
            "summary": "Rock Head keeps recoil immunity and doubles the Pokémon and item odds when its user Headbutts a tree.",
            "changes": [
                "Recoil immunity retained",
                "Headbutt tree Pokémon chance doubled",
                "Headbutt tree item chance doubled"
            ]
        },
        {
            "name": "Swift Swim",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Surf movement buff",
            "affected": "Swift Swim users",
            "summary": "Swift Swim keeps its battle effect and makes Surf 20% faster when the Swift Swim Pokémon is the one being used to Surf.",
            "changes": [
                "Battle effect retained",
                "Surf movement speed: 1× → 1.2× for the user"
            ]
        },
        {
            "name": "Light Metal",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Speed buff",
            "affected": "Light Metal users",
            "summary": "Light Metal keeps its weight reduction and now increases the user's Speed by 20%.",
            "changes": [
                "Speed: 1× → 1.2×",
                "Still halves weight"
            ]
        },
        {
            "name": "Run Away",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Escape and Repel buff",
            "affected": "Run Away users",
            "summary": "Run Away boosts pivot damage and doubles Repel duration when the user leads the party.",
            "changes": [
                "Pivot move damage: 1× → 1.3×",
                "Applies to U-turn, Volt Switch, Flip Turn and similar moves",
                "Lead doubles Repel duration in steps",
                "The original escape effect is retained"
            ]
        },
        {
            "name": "Leaf Guard",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Sun status buff",
            "affected": "Leaf Guard users",
            "summary": "In sunlight, Leaf Guard blocks major status conditions and cures an existing one at the end of the turn.",
            "changes": [
                "Prevents sleep, burn, poison, paralysis and freeze in sun",
                "Cures an existing major status in sun"
            ]
        },
        {
            "name": "Rain Dish",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Weather recovery buff",
            "affected": "Rain Dish users",
            "summary": "Rain Dish keeps its battle recovery and restores 1 HP to the lead Pokémon after each step in overworld rain.",
            "changes": [
                "Battle recovery retained",
                "Lead Pokémon: +1 HP per step in rain"
            ]
        },
        {
            "name": "Ice Body",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Weather recovery buff",
            "affected": "Ice Body users",
            "summary": "Ice Body keeps its battle recovery and restores 1 HP to the lead Pokémon after each step in overworld snow.",
            "changes": [
                "Battle recovery retained",
                "Lead Pokémon: +1 HP per step in snow"
            ]
        },
        {
            "name": "Sand Veil",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Sandstorm encounter buff",
            "affected": "Sand Veil users",
            "summary": "Sand Veil keeps its evasion effect and halves wild encounter frequency when the user leads during a sandstorm.",
            "changes": [
                "Evasion effect retained",
                "Lead Pokémon halves wild encounter rate in sandstorms"
            ]
        },
        {
            "name": "Speed Boost",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Movement speed buff",
            "affected": "Speed Boost users",
            "summary": "Speed Boost keeps its battle effect and makes the lead Pokémon 10% faster with Running Shoes and bicycles.",
            "changes": [
                "Battle effect retained",
                "Running Shoes and bicycle movement: 1× → 1.1× for the lead"
            ]
        },
        {
            "name": "Anticipation",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Switch-in information",
            "affected": "Anticipation users",
            "summary": "Anticipation reveals the opponent's strongest super-effective move by base power on entry.",
            "changes": [
                "Reveals the strongest super-effective move",
                "Selects the move by base power"
            ]
        },
        {
            "name": "Frisk",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Switch-in information",
            "affected": "Frisk users",
            "summary": "Frisk reveals the target's held item and Ability on entry.",
            "changes": [
                "Reveals held item",
                "Reveals Ability",
                "Works even when the target has no held item"
            ]
        },
        {
            "name": "Early Bird",
            "kind": "buff",
            "tags": ["buff", "global"],
            "eyebrow": "Sleep recovery buff",
            "affected": "Early Bird users",
            "summary": "Early Bird still halves sleep duration and restores 1/8 of the user's maximum HP when it wakes naturally.",
            "changes": [
                "Natural wake-up restores 1/8 max HP",
                "Still wakes twice as fast"
            ]
        },
        {
            "name": "Heavy Metal",
            "kind": "rework",
            "tags": ["rework", "buff", "global"],
            "eyebrow": "Anti-phazing rework",
            "affected": "Heavy Metal users",
            "summary": "Heavy Metal now anchors the Pokémon to the field against forced-switch effects.",
            "changes": [
                "Prevents Roar and Whirlwind",
                "Prevents Dragon Tail, Circle Throw and Red Card phazing"
            ]
        },
        {
            "name": "Suction Cups",
            "kind": "rework",
            "tags": ["rework", "buff", "global"],
            "eyebrow": "Anchored item rework",
            "affected": "Suction Cups users",
            "summary": "Suction Cups keeps the user anchored and now also protects its held item from opposing removal effects.",
            "changes": [
                "Still prevents forced switching",
                "Prevents Knock Off, Thief, Covet, Trick and Switcheroo from removing or exchanging the held item",
                "Also blocks Corrosive Gas and berry removal from Bug Bite or Pluck"
            ]
        },
        {
            "name": "Pickup",
            "kind": "rework",
            "tags": ["rework", "buff", "global"],
            "eyebrow": "Item recovery rework",
            "affected": "Pickup users",
            "summary": "Pickup can recover the user's own consumed held item once per battle when the Pokémon has no held item.",
            "changes": [
                "Recovers the user's own consumed item",
                "Activates only when the Pokémon has no held item",
                "Works in trainer battles as well as wild battles",
                "Can activate only once per battle for that Pokémon"
            ]
        }
    ],
    "tuning": [
        {
            "move": "Bide",
            "tags": [
                "rework",
                "power"
            ],
            "eyebrow": "Variable retaliation",
            "summary": "Bide now charges for one or two turns, rewarding the longer charge with a stronger release.",
            "changes": [
                "1 charge turn: 2× damage received",
                "2 charge turns: 3× damage received"
            ]
        },
        {
            "move": "Mega Punch",
            "tags": [
                "power",
                "accuracy"
            ],
            "changes": [
                "Power 80 → 100",
                "Accuracy 85% → 95%"
            ]
        },
        {
            "move": "Fly",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 95% → 100%"
            ]
        },
        {
            "move": "Slam",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 75% → 95%"
            ]
        },
        {
            "move": "Mega Kick",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 75% → 85%"
            ]
        },
        {
            "move": "Take Down",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 85% → 100%"
            ]
        },
        {
            "move": "Poison Sting",
            "tags": [
                "power"
            ],
            "changes": [
                "Power 15 → 25"
            ]
        },
        {
            "move": "Sonic Boom",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 90% → 100%"
            ]
        },
        {
            "move": "Hydro Pump",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 80% → 85%",
                "PP 5 → 15"
            ]
        },
        {
            "move": "Blizzard",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 70% → 85%",
                "PP 5 → 15"
            ]
        },
        {
            "move": "Hyper Beam",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 90% → 100%"
            ]
        },
        {
            "move": "Absorb",
            "tags": [
                "power"
            ],
            "changes": [
                "Power 20 → 30"
            ]
        },
        {
            "move": "Mega Drain",
            "tags": [
                "power"
            ],
            "changes": [
                "Power 40 → 50"
            ]
        },
        {
            "move": "Razor Leaf",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 95% → 100%"
            ]
        },
        {
            "move": "String Shot",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 95% → 100%"
            ]
        },
        {
            "move": "Thunder",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 70% → 85%",
                "PP 10 → 20"
            ]
        },
        {
            "move": "Rock Throw",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 90% → 95%"
            ]
        },
        {
            "move": "Egg Bomb",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 75% → 95%"
            ]
        },
        {
            "move": "Smog",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 70% → 90%"
            ]
        },
        {
            "move": "Bone Club",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 85% → 100%"
            ]
        },
        {
            "move": "Swift",
            "tags": [
                "power",
                "type"
            ],
            "changes": [
                "Power 60 → 70",
                "Type Normal → Fairy",
                "Always hits"
            ]
        },
        {
            "move": "Dream Eater",
            "tags": [
                "power"
            ],
            "changes": [
                "Power 100 → 110"
            ]
        },
        {
            "move": "Sky Attack",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 90% → 100%"
            ]
        },
        {
            "move": "Bonemerang",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 90% → 100%"
            ]
        },
        {
            "move": "Hyper Fang",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 90% → 95%"
            ]
        },
        {
            "move": "Submission",
            "tags": [
                "power",
                "accuracy"
            ],
            "changes": [
                "Power 80 → 90",
                "Accuracy 80% → 100%"
            ]
        },
        {
            "move": "Rock Slide",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 90% → 100%",
                "PP 10 → 20"
            ]
        },
        {
            "move": "Zap Cannon",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 50% → 70%",
                "PP 5 → 15"
            ]
        },
        {
            "move": "Dynamic Punch",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 50% → 70%",
                "PP 5 → 15"
            ]
        },
        {
            "move": "Overheat",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 90% → 100%",
                "PP 5 → 15"
            ]
        },
        {
            "move": "Focus Blast",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 70% → 80%",
                "PP 5 → 15"
            ]
        },
        {
            "move": "Draco Meteor",
            "tags": [
                "accuracy",
                "pp"
            ],
            "changes": [
                "Accuracy 90% → 100%",
                "PP 5 → 15"
            ]
        },
        {
            "move": "Thunder Wave",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 90% → 100%"
            ]
        },
        {
            "move": "Wild Charge",
            "tags": [
                "power"
            ],
            "changes": [
                "Power 90 → 100"
            ]
        },
        {
            "move": "Hurricane",
            "tags": [
                "accuracy"
            ],
            "changes": [
                "Accuracy 70% → 80%"
            ]
        },
        {
            "move": "Strength",
            "tags": [
                "type"
            ],
            "changes": [
                "Type Normal → Fighting"
            ]
        },
        {
            "move": "Slash",
            "tags": [
                "type"
            ],
            "changes": [
                "Type Normal → Steel"
            ]
        },
        {
            "move": "Comet Punch",
            "tags": [
                "power",
                "type",
                "accuracy"
            ],
            "changes": [
                "Power 18 → 20",
                "Type Normal → Fairy",
                "Accuracy 85% → 90%"
            ]
        },
        {
            "move": "Toxic",
            "tags": [
                "pp"
            ],
            "changes": [
                "PP 10 → 20"
            ]
        },
        {
            "move": "Recover",
            "tags": [
                "pp"
            ],
            "changes": [
                "PP increased for more reliable recovery"
            ]
        },
        {
            "move": "Protect",
            "tags": [
                "pp"
            ],
            "changes": [
                "PP 10 → 20"
            ]
        },
        {
            "move": "Sunny Day",
            "tags": [
                "pp"
            ],
            "changes": [
                "PP 5 → 15"
            ]
        },
        {
            "move": "Rain Dance",
            "tags": [
                "pp"
            ],
            "changes": [
                "PP 5 → 15"
            ]
        }
    ],
    "ppNames": [
        "10000000_VOLT_THUNDERBOLT",
        "ACID_DOWNPOUR",
        "AEROBLAST",
        "ALLURING_VOICE",
        "ALL_OUT_PUMMELING",
        "ANCIENT_POWER",
        "APPLE_ACID",
        "AQUA_CUTTER",
        "AQUA_STEP",
        "AQUA_TAIL",
        "ARMOR_CANNON",
        "AROMATHERAPY",
        "ASSURANCE",
        "ASTRAL_BARRAGE",
        "AURA_WHEEL",
        "AUTOTOMIZE",
        "AVALANCHE",
        "AXE_KICK",
        "BANEFUL_BUNKER",
        "BEAT_UP",
        "BEHEMOTH_BASH",
        "BEHEMOTH_BLADE",
        "BELCH",
        "BELLY_DRUM",
        "BIDE",
        "BITTER_BLADE",
        "BITTER_MALICE",
        "BLACK_HOLE_ECLIPSE",
        "BLAST_BURN",
        "BLAZE_KICK",
        "BLAZING_TORQUE",
        "BLOCK",
        "BLOOD_MOON",
        "BLOOM_DOOM",
        "BLUE_FLARE",
        "BODY_PRESS",
        "BOLT_BEAK",
        "BOLT_STRIKE",
        "BONEMERANG",
        "BONE_RUSH",
        "BOOMBURST",
        "BOUNCE",
        "BREAKNECK_BLITZ",
        "BRINE",
        "BUG_BITE",
        "BUG_BUZZ",
        "BURNING_BULWARK",
        "BURNING_JEALOUSY",
        "BURN_UP",
        "CAPTIVATE",
        "CATASTROPIKA",
        "CELEBRATE",
        "CHARGE_BEAM",
        "CHILLY_RECEPTION",
        "CHLOROBLAST",
        "CIRCLE_THROW",
        "CLANGING_SCALES",
        "CLANGOROUS_SOUL",
        "CLANGOROUS_SOULBLAZE",
        "CLOSE_COMBAT",
        "COACHING",
        "COLLISION_COURSE",
        "COMBAT_TORQUE",
        "COMEUPPANCE",
        "CONFUSE_RAY",
        "CONTINENTAL_CRUSH",
        "CORE_ENFORCER",
        "CORKSCREW_CRASH",
        "CORROSIVE_GAS",
        "COTTON_GUARD",
        "COURT_CHANGE",
        "CRABHAMMER",
        "CRAFTY_SHIELD",
        "CROSS_CHOP",
        "CRUSH_CLAW",
        "CRUSH_GRIP",
        "CURSE",
        "CUT",
        "DARKEST_LARIAT",
        "DARK_VOID",
        "DAZZLING_GLEAM",
        "DEFEND_ORDER",
        "DESTINY_BOND",
        "DETECT",
        "DEVASTATING_DRAKE",
        "DIAMOND_STORM",
        "DIG",
        "DIVE",
        "DIZZY_PUNCH",
        "DOODLE",
        "DOOM_DESIRE",
        "DOUBLE_HIT",
        "DOUBLE_IRON_BASH",
        "DOUBLE_SHOCK",
        "DOUBLE_SLAP",
        "DRACO_METEOR",
        "DRAGON_ASCENT",
        "DRAGON_CHEER",
        "DRAGON_DARTS",
        "DRAGON_ENERGY",
        "DRAGON_PULSE",
        "DRAGON_RAGE",
        "DRAGON_RUSH",
        "DRAGON_TAIL",
        "DRAINING_KISS",
        "DRILL_RUN",
        "DRUM_BEATING",
        "DUAL_CHOP",
        "DUAL_WINGBEAT",
        "DYNAMAX_CANNON",
        "DYNAMIC_PUNCH",
        "EARTHQUAKE",
        "EARTH_POWER",
        "EERIE_SPELL",
        "EGG_BOMB",
        "ELECTRIC_TERRAIN",
        "ELECTRO_BALL",
        "ELECTRO_DRIFT",
        "ELECTRO_SHOT",
        "EMBARGO",
        "ENCORE",
        "ENDEAVOR",
        "ENDURE",
        "ENERGY_BALL",
        "ERUPTION",
        "ESPER_WING",
        "ETERNABEAM",
        "EXPANDING_FORCE",
        "EXPLOSION",
        "EXTREME_EVOBOOST",
        "EXTREME_SPEED",
        "FAIRY_LOCK",
        "FAKE_OUT",
        "FALSE_SURRENDER",
        "FEINT",
        "FICKLE_BEAM",
        "FIERY_DANCE",
        "FIERY_WRATH",
        "FILLET_AWAY",
        "FINAL_GAMBIT",
        "FIRE_BLAST",
        "FIRE_PLEDGE",
        "FIRST_IMPRESSION",
        "FISHIOUS_REND",
        "FISSURE",
        "FLASH_CANNON",
        "FLEUR_CANNON",
        "FLING",
        "FLORAL_HEALING",
        "FLOWER_SHIELD",
        "FLOWER_TRICK",
        "FLYING_PRESS",
        "FOCUS_BLAST",
        "FORCE_PALM",
        "FREEZE_SHOCK",
        "FREEZING_GLARE",
        "FRENZY_PLANT",
        "FROST_BREATH",
        "FUSION_BOLT",
        "FUSION_FLARE",
        "GASTRO_ACID",
        "GENESIS_SUPERNOVA",
        "GEOMANCY",
        "GIGATON_HAMMER",
        "GIGAVOLT_HAVOC",
        "GIGA_IMPACT",
        "GLACIAL_LANCE",
        "GLACIATE",
        "GLAIVE_RUSH",
        "GRASSY_GLIDE",
        "GRASSY_TERRAIN",
        "GRASS_PLEDGE",
        "GRAVITY",
        "GRAV_APPLE",
        "GRUDGE",
        "GUARDIAN_OF_ALOLA",
        "GUARD_SPLIT",
        "GUARD_SWAP",
        "GUILLOTINE",
        "GUNK_SHOT",
        "GYRO_BALL",
        "G_MAX_BEFUDDLE",
        "G_MAX_CANNONADE",
        "G_MAX_CENTIFERNO",
        "G_MAX_CHI_STRIKE",
        "G_MAX_CUDDLE",
        "G_MAX_DEPLETION",
        "G_MAX_DRUM_SOLO",
        "G_MAX_FINALE",
        "G_MAX_FIREBALL",
        "G_MAX_FOAM_BURST",
        "G_MAX_GOLD_RUSH",
        "G_MAX_GRAVITAS",
        "G_MAX_HYDROSNIPE",
        "G_MAX_MALODOR",
        "G_MAX_MELTDOWN",
        "G_MAX_ONE_BLOW",
        "G_MAX_RAPID_FLOW",
        "G_MAX_REPLENISH",
        "G_MAX_RESONANCE",
        "G_MAX_SANDBLAST",
        "G_MAX_SMITE",
        "G_MAX_SNOOZE",
        "G_MAX_STEELSURGE",
        "G_MAX_STONESURGE",
        "G_MAX_STUN_SHOCK",
        "G_MAX_SWEETNESS",
        "G_MAX_TARTNESS",
        "G_MAX_TERROR",
        "G_MAX_VINE_LASH",
        "G_MAX_VOLCALITH",
        "G_MAX_VOLT_CRASH",
        "G_MAX_WILDFIRE",
        "G_MAX_WIND_RAGE",
        "HAMMER_ARM",
        "HARD_PRESS",
        "HEADLONG_RUSH",
        "HEAD_SMASH",
        "HEALING_WISH",
        "HEAL_BELL",
        "HEAL_BLOCK",
        "HEAL_ORDER",
        "HEAL_PULSE",
        "HEART_SWAP",
        "HEAT_CRASH",
        "HEAT_WAVE",
        "HEAVY_SLAM",
        "HEX",
        "HIGH_HORSEPOWER",
        "HORN_DRILL",
        "HORN_LEECH",
        "HURRICANE",
        "HYDRO_CANNON",
        "HYDRO_PUMP",
        "HYDRO_VORTEX",
        "HYPERSPACE_FURY",
        "HYPERSPACE_HOLE",
        "HYPER_BEAM",
        "HYPER_DRILL",
        "HYPER_VOICE",
        "ICE_BURN",
        "ICE_HAMMER",
        "ICE_SHARD",
        "ICE_SPINNER",
        "ICICLE_CRASH",
        "IMPRISON",
        "INFERNO",
        "INFERNO_OVERDRIVE",
        "IVY_CUDGEL",
        "JAW_LOCK",
        "JUDGMENT",
        "JUNGLE_HEALING",
        "KINGS_SHIELD",
        "KOWTOW_CLEAVE",
        "LANDS_WRATH",
        "LASH_OUT",
        "LAST_RESORT",
        "LAST_RESPECTS",
        "LEAF_STORM",
        "LEAF_TORNADO",
        "LEECH_SEED",
        "LETS_SNUGGLE_FOREVER",
        "LIFE_DEW",
        "LIGHT_OF_RUIN",
        "LIGHT_THAT_BURNS_THE_SKY",
        "LIQUIDATION",
        "LOCK_ON",
        "LOVELY_KISS",
        "LUMINA_CRASH",
        "LUNAR_BLESSING",
        "LUNAR_DANCE",
        "LUSTER_PURGE",
        "MAGICAL_TORQUE",
        "MAGIC_ROOM",
        "MAGMA_STORM",
        "MAGNET_RISE",
        "MAKE_IT_RAIN",
        "MALICIOUS_MOONSAULT",
        "MALIGNANT_CHAIN",
        "MATCHA_GOTCHA",
        "MAX_AIRSTREAM",
        "MAX_DARKNESS",
        "MAX_FLARE",
        "MAX_FLUTTERBY",
        "MAX_GEYSER",
        "MAX_GUARD",
        "MAX_HAILSTORM",
        "MAX_KNUCKLE",
        "MAX_LIGHTNING",
        "MAX_MINDSTORM",
        "MAX_OOZE",
        "MAX_OVERGROWTH",
        "MAX_PHANTASM",
        "MAX_QUAKE",
        "MAX_ROCKFALL",
        "MAX_STARFALL",
        "MAX_STEELSPIKE",
        "MAX_STRIKE",
        "MAX_WYRMWIND",
        "MEAN_LOOK",
        "MEGAHORN",
        "MEGA_KICK",
        "MEMENTO",
        "MENACING_MOONRAZE_MAELSTROM",
        "METAL_BURST",
        "METEOR_ASSAULT",
        "METEOR_BEAM",
        "METEOR_MASH",
        "METRONOME",
        "MIGHTY_CLEAVE",
        "MIMIC",
        "MIND_BLOWN",
        "MIND_READER",
        "MIRROR_SHOT",
        "MISTY_EXPLOSION",
        "MISTY_TERRAIN",
        "MIST_BALL",
        "MOONGEIST_BEAM",
        "MOONLIGHT",
        "MORNING_SUN",
        "MORTAL_SPIN",
        "MOUNTAIN_GALE",
        "MUDDY_WATER",
        "MUD_BOMB",
        "MUD_SLAP",
        "MULTI_ATTACK",
        "MYSTICAL_FIRE",
        "MYSTICAL_POWER",
        "NATURAL_GIFT",
        "NATURES_MADNESS",
        "NEVER_ENDING_NIGHTMARE",
        "NIGHT_DAZE",
        "NOXIOUS_TORQUE",
        "NO_RETREAT",
        "OBLIVION_WING",
        "OBSTRUCT",
        "OCEANIC_OPERETTA",
        "OCTAZOOKA",
        "OMINOUS_WIND",
        "ORDER_UP",
        "ORIGIN_PULSE",
        "OVERDRIVE",
        "OVERHEAT",
        "PAYBACK",
        "PERISH_SONG",
        "PHANTOM_FORCE",
        "PHOTON_GEYSER",
        "PLAY_ROUGH",
        "POLTERGEIST",
        "POPULATION_BOMB",
        "POUNCE",
        "POWER_SHIFT",
        "POWER_SPLIT",
        "POWER_SWAP",
        "POWER_TRICK",
        "POWER_TRIP",
        "POWER_WHIP",
        "PRECIPICE_BLADES",
        "PRISMATIC_LASER",
        "PROTECT",
        "PSYCHIC",
        "PSYCHIC_NOISE",
        "PSYCHIC_TERRAIN",
        "PSYCHO_BOOST",
        "PSYCHO_SHIFT",
        "PSYCH_UP",
        "PSYSHIELD_BASH",
        "PSYSHOCK",
        "PSYSTRIKE",
        "PULVERIZING_PANCAKE",
        "PUNISHMENT",
        "PURIFY",
        "PYRO_BALL",
        "QUICK_GUARD",
        "RAGE_FIST",
        "RAGING_BULL",
        "RAGING_FURY",
        "RAIN_DANCE",
        "RAZOR_SHELL",
        "RAZOR_WIND",
        "RECOVER",
        "RECYCLE",
        "RELIC_SONG",
        "RETALIATE",
        "REVENGE",
        "REVIVAL_BLESSING",
        "ROAR_OF_TIME",
        "ROCK_BLAST",
        "ROCK_SLIDE",
        "ROCK_WRECKER",
        "ROLE_PLAY",
        "ROTOTILLER",
        "RUINATION",
        "SACRED_FIRE",
        "SALT_CURE",
        "SANDSTORM",
        "SAVAGE_SPIN_OUT",
        "SCARY_FACE",
        "SCORCHING_SANDS",
        "SEARING_SHOT",
        "SEARING_SUNRAZE_SMASH",
        "SECRET_SWORD",
        "SEED_BOMB",
        "SEED_FLARE",
        "SELF_DESTRUCT",
        "SHADOW_BONE",
        "SHADOW_FORCE",
        "SHATTERED_PSYCHE",
        "SHED_TAIL",
        "SHEER_COLD",
        "SHELL_SIDE_ARM",
        "SHELL_TRAP",
        "SHELTER",
        "SHIFT_GEAR",
        "SHOCK_WAVE",
        "SIGNAL_BEAM",
        "SILK_TRAP",
        "SILVER_WIND",
        "SINISTER_ARROW_RAID",
        "SKETCH",
        "SKILL_SWAP",
        "SKITTER_SMACK",
        "SKY_ATTACK",
        "SKY_DROP",
        "SLEEP_TALK",
        "SLUDGE_BOMB",
        "SLUDGE_WAVE",
        "SMART_STRIKE",
        "SMELLING_SALTS",
        "SNATCH",
        "SNOWSCAPE",
        "SOAK",
        "SOLAR_BEAM",
        "SOLAR_BLADE",
        "SOUL_STEALING_7_STAR_STRIKE",
        "SPACIAL_REND",
        "SPARKLING_ARIA",
        "SPECTRAL_THIEF",
        "SPEED_SWAP",
        "SPIDER_WEB",
        "SPIKY_SHIELD",
        "SPIN_OUT",
        "SPIRIT_SHACKLE",
        "SPIT_UP",
        "SPLINTERED_STORMSHARDS",
        "SPRINGTIDE_STORM",
        "STEAM_ERUPTION",
        "STEEL_BEAM",
        "STEEL_ROLLER",
        "STOKED_SPARKSURFER",
        "STOMPING_TANTRUM",
        "STONE_AXE",
        "STONE_EDGE",
        "STORED_POWER",
        "STORM_THROW",
        "STRANGE_STEAM",
        "STRENGTH",
        "STRENGTH_SAP",
        "STUFF_CHEEKS",
        "SUBMISSION",
        "SUBSTITUTE",
        "SUBZERO_SLAMMER",
        "SUCKER_PUNCH",
        "SUNNY_DAY",
        "SUNSTEEL_STRIKE",
        "SUPERCELL_SLAM",
        "SUPERPOWER",
        "SUPERSONIC_SKYSTRIKE",
        "SUPER_FANG",
        "SURF",
        "SURGING_STRIKES",
        "SWALLOW",
        "SWEET_KISS",
        "SWITCHEROO",
        "SYNTHESIS",
        "SYRUP_BOMB",
        "TACHYON_CUTTER",
        "TAIL_SLAP",
        "TAKE_HEART",
        "TEATIME",
        "TECHNO_BLAST",
        "TECTONIC_RAGE",
        "TEMPER_FLARE",
        "TERA_BLAST",
        "TERA_STARSTORM",
        "TERRAIN_PULSE",
        "THOUSAND_ARROWS",
        "THOUSAND_WAVES",
        "THUNDER",
        "THUNDERCLAP",
        "THUNDEROUS_KICK",
        "THUNDER_WAVE",
        "TIDY_UP",
        "TORCH_SONG",
        "TOXIC",
        "TOXIC_SPIKES",
        "TRANSFORM",
        "TRICK",
        "TRICK_ROOM",
        "TRIPLE_ARROWS",
        "TRIPLE_AXEL",
        "TRIPLE_DIVE",
        "TRIPLE_KICK",
        "TRUMP_CARD",
        "TWINKLE_TACKLE",
        "TWIN_BEAM",
        "U_TURN",
        "VENOSHOCK",
        "VINE_WHIP",
        "VITAL_THROW",
        "VOLT_SWITCH",
        "V_CREATE",
        "WAKE_UP_SLAP",
        "WATER_PLEDGE",
        "WATER_SPOUT",
        "WAVE_CRASH",
        "WEATHER_BALL",
        "WICKED_BLOW",
        "WICKED_TORQUE",
        "WIDE_GUARD",
        "WILD_CHARGE",
        "WISH",
        "WONDER_ROOM",
        "WORRY_SEED",
        "WRING_OUT",
        "YAWN",
        "ZAP_CANNON",
        "ZING_ZAP"
    ]
};
}());
