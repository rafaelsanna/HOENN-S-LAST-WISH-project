// Changes are [label, old value, new value] or [label, addition]. Level 0 means evolution.
window.HLW_BUFFS = {
    "featured": [
        {
            "move": "Hidden Power",
            "tags": ["rework"],
            "summary": "IVs set the type. If Attack is higher than Sp. Atk, Hidden Power is physical. Otherwise, it’s special.",
            "details": [
                "How it works",
                "60 power · 100% accuracy · 15 PP",
                "You can preview the type and category before teaching it. The animation matches the type.",
                "Compare the stats on the Summary screen. Items, Abilities and stat changes in battle don’t change the category. Technician still boosts damage."
            ],
            "changes": []
        },
        {
            "move": "Cut",
            "tags": ["power", "type", "accuracy"],
            "type": "bug",
            "category": "physical",
            "changes": [
                ["Power", "50", "70"],
                ["Type", "Normal", "Bug"],
                ["Accuracy", "95%", "100%"]
            ]
        },
        {
            "move": "Covet",
            "tags": ["type"],
            "type": "fairy",
            "category": "physical",
            "summary": "Steals the target’s held item if the user isn’t holding one.",
            "changes": [
                ["Type", "Normal", "Fairy"]
            ]
        },
        {
            "move": "Rock Smash",
            "tags": ["rework", "power"],
            "type": "fighting",
            "category": "physical",
            "summary": "Has a 50% chance to lower the target’s Defense by one stage.",
            "changes": [
                ["Power", "20", "40"]
            ]
        },
        {
            "move": "Flash",
            "tags": ["rework"],
            "type": "normal",
            "category": "status",
            "summary": "For five turns, most moves on both sides bypass normal accuracy checks. One-hit KO moves still use their usual accuracy rules.",
            "changes": []
        },
        {
            "move": "Meditate",
            "tags": ["rework"],
            "type": "psychic",
            "category": "status",
            "summary": "Raises Attack and Sp. Def by one stage each.",
            "changes": []
        },
        {
            "move": "Constrict",
            "tags": ["power", "rework"],
            "type": "normal",
            "category": "physical",
            "summary": "Lowers the target’s Speed by one stage.",
            "changes": [
                ["Power", "10", "40"],
                ["Chance to lower Speed", "10%", "100%"]
            ]
        },
        {
            "move": "Odor Sleuth",
            "tags": ["rework"],
            "type": "normal",
            "category": "status",
            "summary": "Reveals the target’s held item. Still ignores evasion boosts and lets Normal- and Fighting-type moves hit Ghost types.",
            "changes": []
        },
        {
            "move": "Foresight",
            "tags": ["rework"],
            "type": "normal",
            "category": "status",
            "summary": "Reveals the target’s Ability. Still ignores evasion boosts and lets Normal- and Fighting-type moves hit Ghost types.",
            "changes": []
        },
        {
            "move": "Attract",
            "tags": ["rework", "type"],
            "type": "fairy",
            "category": "status",
            "summary": "Can now infatuate Pokémon of the same gender. Genderless Pokémon are still immune.",
            "changes": [
                ["Type", "Normal", "Fairy"]
            ]
        },
        {
            "move": "Temper Flare",
            "tags": ["rework", "power", "pp"],
            "type": "fire",
            "category": "physical",
            "summary": "Power doubles if the user’s last move failed.",
            "changes": [
                ["Power", "75", "80"],
                ["PP", "10", "20"]
            ]
        },
        {
            "move": "Spite",
            "tags": ["rework", "pp"],
            "type": "ghost",
            "category": "status",
            "summary": "Takes 4 PP from the last move each opponent used. Hits both opponents in Double Battles.",
            "changes": []
        },
        {
            "move": "Grudge",
            "tags": ["rework", "pp"],
            "type": "ghost",
            "category": "status",
            "summary": "If an attack knocks the user out, the attacker loses all PP for every move. It can switch out or use Struggle.",
            "changes": []
        }
    ],
    "pokemon": [
        {
            "name": "Gengar",
            "sprite": "images/teams/pokemon/gengar.png?v=1837c3de9ff0",
            "order": 94,
            "changes": [
                ["Ability 1", "Cursed Body", "Levitate"],
                ["Ability 2", "Cursed Body"]
            ],
            "moves": [
                [0, "Shadow Ball"],
                [50, "Sludge Bomb"],
                [68, "Sludge Wave"],
                [74, "Infernal Parade"],
                [80, "Nasty Plot"]
            ]
        },
        {
            "name": "Milotic",
            "sprite": "images/teams/pokemon/milotic.png?v=0dca6495d9c4",
            "order": 350,
            "typesBefore": ["water"],
            "typesAfter": ["water", "fairy"],
            "changes": [],
            "moves": [
                [22, "Draining Kiss"],
                [34, "Haze"],
                [42, "Dazzling Gleam"],
                [60, "Misty Terrain"],
                [62, "Alluring Voice"],
                [68, "Dragon Cheer"],
                [70, "Calm Mind"],
                [77, "Moonblast"],
                [80, "Water Spout"]
            ]
        },
        {
            "name": "Butterfree",
            "sprite": "images/teams/pokemon/butterfree.png",
            "order": 12,
            "changes": [
                ["Ability 2", "Swarm", "Shield Dust"]
            ],
            "moves": [
                [38, "Psychic"],
                [55, "Spore"]
            ]
        },
        {
            "name": "Beedrill",
            "sprite": "images/teams/pokemon/beedrill.png",
            "order": 15,
            "changes": [
                ["Hidden Ability", "Adaptability"]
            ],
            "moves": [
                [70, "First Impression"]
            ]
        },
        {
            "name": "Fearow",
            "sprite": "images/teams/pokemon/fearow.png",
            "order": 22,
            "changes": [
                ["Attack", "90", "100"],
                ["Ability 2", "Sniper"],
                ["Hidden Ability", "Sniper", "Reckless"]
            ],
            "moves": [
                [50, "Double-Edge"],
                [60, "Brave Bird"]
            ]
        },
        {
            "name": "Arbok",
            "sprite": "images/teams/pokemon/arbok.png?v=50a3cacce3f5",
            "order": 24,
            "changes": [
                ["Hidden Ability", "Unnerve", "Strong Jaw"]
            ],
            "moves": [
                [24, "Poison Fang"],
                [46, "Psychic Fangs"],
                [53, "Jaw Lock"]
            ]
        },
        {
            "name": "Raichu",
            "sprite": "images/teams/pokemon/raichu.png?v=3375eb380751",
            "order": 26,
            "changes": [
                ["Ability 2", "Lightning Rod"],
                ["Hidden Ability", "Lightning Rod", "Electric Surge"]
            ],
            "moves": [
                [30, "Nasty Plot"],
                [50, "Thunder"]
            ]
        },
        {
            "name": "Sandslash",
            "sprite": "images/teams/pokemon/sandslash.png?v=d4a3ca6e7144",
            "order": 28,
            "changes": [
                ["Speed", "65", "75"],
                ["Ability 2", "Sand Rush"],
                ["Hidden Ability", "Sand Rush", "Tough Claws"]
            ],
            "moves": [
                [0, "Spikes"]
            ]
        },
        {
            "name": "Victreebel",
            "sprite": "images/teams/pokemon/victreebel.png?v=32b6fe81b339",
            "order": 71,
            "changes": [
                ["Ability 2", "Innards Out"]
            ],
            "moves": [
                [35, "Snap Trap"],
                [42, "Sludge Bomb"],
                [46, "Strength Sap"],
                [55, "Sludge Wave"]
            ]
        },
        {
            "name": "Dewgong",
            "sprite": "images/teams/pokemon/dewgong.png?v=85aba4935cc7",
            "order": 87,
            "changes": [
                ["Attack", "70", "50"],
                ["Sp. Atk", "70", "100"]
            ],
            "moves": [
                [33, "Scald"],
                [39, "Freeze-Dry"],
                [43, "Slack Off"],
                [45, "Aurora Veil"]
            ]
        },
        {
            "name": "Kingler",
            "sprite": "images/teams/pokemon/kingler.png",
            "order": 99,
            "changes": [
                ["HP", "55", "75"]
            ],
            "moves": [
                [14, "Aqua Jet"],
                [42, "Liquidation"],
                [45, "Hammer Arm"],
                [57, "Close Combat"]
            ]
        },
        {
            "name": "Electabuzz",
            "sprite": "images/teams/pokemon/electabuzz.png?v=fba445159962",
            "order": 125,
            "changes": [
                ["Ability 2", "Minus"]
            ]
        },
        {
            "name": "Magmar",
            "sprite": "images/teams/pokemon/magmar.png?v=ec450bd746b2",
            "order": 126,
            "changes": [
                ["Ability 2", "Flash Fire"]
            ]
        },
        {
            "name": "Magmortar",
            "sprite": "images/teams/pokemon/magmortar.png?v=a9ad19090e80",
            "order": 126.1,
            "changes": [
                ["Ability 2", "Mega Launcher"]
            ]
        },
        {
            "name": "Electivire",
            "sprite": "images/teams/pokemon/electivire.png",
            "order": 125.1,
            "changes": [
                ["Ability 2", "Reckless"]
            ]
        },
        {
            "name": "Noctowl",
            "sprite": "images/teams/pokemon/noctowl.png",
            "order": 164,
            "typesBefore": ["normal", "flying"],
            "typesAfter": ["dark", "flying"],
            "changes": [
                ["Defense", "50", "65"],
                ["Sp. Atk", "86", "100"]
            ],
            "moves": [
                [35, "Dark Pulse"],
                [40, "Parting Shot"],
                [55, "Foul Play"],
                [65, "Nasty Plot"]
            ]
        },
        {
            "name": "Vaporeon",
            "sprite": "images/teams/pokemon/vaporeon.png?v=8d2b69866c93",
            "order": 134,
            "changes": [
                ["Attack", "65", "40"],
                ["Sp. Def", "95", "110"],
                ["Speed", "65", "75"],
                ["Ability 2", "Rain Dish"]
            ],
            "moves": [
                [45, "Scald"],
                [48, "Flip Turn"],
                [60, "Wish"],
                [65, "Calm Mind"]
            ]
        },
        {
            "name": "Jolteon",
            "sprite": "images/teams/pokemon/jolteon.png?v=3a1367480582",
            "order": 134.1,
            "changes": [
                ["Ability 2", "Lightning Rod"],
                ["Hidden Ability", "Quick Feet", "Galvanize"]
            ],
            "moves": [
                [34, "Charge Beam"],
                [38, "Volt Switch"],
                [60, "Rising Voltage"],
                [72, "Hyper Voice"]
            ]
        },
        {
            "name": "Flareon",
            "sprite": "images/teams/pokemon/flareon.png?v=cc19c94a4fd0",
            "order": 134.2,
            "changes": [
                ["Speed", "65", "85"],
                ["Sp. Atk", "95", "75"],
                ["Ability 2", "Solar Power"]
            ],
            "moves": [
                [25, "Flame Charge"],
                [40, "Temper Flare"],
                [60, "Play Rough"],
                [65, "Morning Sun"]
            ]
        },
        {
            "name": "Espeon",
            "sprite": "images/teams/pokemon/espeon.png",
            "order": 134.3,
            "changes": [
                ["Ability 2", "Telepathy"]
            ],
            "moves": [
                [45, "Psychic Noise"],
                [60, "Wish"],
                [65, "Calm Mind"],
                [70, "Stored Power"]
            ]
        },
        {
            "name": "Umbreon",
            "sprite": "images/teams/pokemon/umbreon.png?v=1b1f40ea9588",
            "order": 134.4,
            "changes": [
                ["Ability 2", "Inner Focus"],
                ["Hidden Ability", "Inner Focus", "Magic Guard"]
            ],
            "moves": [
                [45, "Foul Play"],
                [52, "Parting Shot"],
                [58, "Yawn"],
                [60, "Wish"]
            ]
        },
        {
            "name": "Glaceon",
            "sprite": "images/teams/pokemon/glaceon.png",
            "order": 134.6,
            "changes": [
                ["HP", "65", "75"],
                ["Attack", "60", "40"],
                ["Speed", "65", "75"],
                ["Ability 2", "Ice Body"],
                ["Hidden Ability", "Ice Body", "Slush Rush"]
            ],
            "moves": [
                [48, "Aurora Veil"],
                [60, "Wish"],
                [65, "Calm Mind"],
                [70, "Sheer Cold"]
            ]
        },
        {
            "name": "Leafeon",
            "sprite": "images/teams/pokemon/leafeon.png?v=f4f5d38de73f",
            "order": 134.5,
            "changes": [
                ["Ability 2", "Chlorophyll"],
                ["Hidden Ability", "Chlorophyll", "Sharpness"]
            ],
            "moves": [
                [38, "Seed Bomb"],
                [52, "Grassy Glide"],
                [65, "Swords Dance"],
                [70, "Solar Blade"]
            ]
        },
        {
            "name": "Sylveon",
            "sprite": "images/teams/pokemon/sylveon.png?v=15f5ba20f66a",
            "order": 134.7,
            "changes": [
                ["Ability 2", "Healer"]
            ],
            "moves": [
                [45, "Hyper Voice"],
                [52, "Heal Bell"],
                [60, "Wish"],
                [65, "Calm Mind"]
            ]
        },
        {
            "name": "Sunflora",
            "sprite": "images/teams/pokemon/sunflora.png",
            "order": 192,
            "changes": [
                ["Hidden Ability", "Early Bird", "Fire Mane"]
            ],
            "moves": [
                [0, "Fire Spin"],
                [34, "Mystical Fire"],
                [50, "Weather Ball"],
                [74, "Overheat"]
            ]
        },
        {
            "name": "Kangaskhan",
            "sprite": "images/teams/pokemon/kangaskhan.png",
            "order": 115,
            "changes": [
                ["Ability 1", "Early Bird", "Inner Focus"],
                ["Hidden Ability", "Inner Focus", "Parental Bond"]
            ],
            "moves": [
                [42, "Body Slam"],
                [58, "Hammer Arm"],
                [65, "Double-Edge"]
            ]
        },
        {
            "name": "Seaking",
            "sprite": "images/teams/pokemon/seaking.png",
            "order": 119,
            "changes": [
                ["Sp. Atk", "65", "92"]
            ],
            "moves": [
                [20, "Aqua Jet"],
                [37, "Drill Run"],
                [44, "Swords Dance"],
                [48, "Liquidation"]
            ]
        },
        {
            "name": "Ampharos",
            "sprite": "images/teams/pokemon/ampharos.png",
            "order": 181,
            "changes": [
                ["Attack", "75", "65"],
                ["Sp. Atk", "115", "125"],
                ["Ability 2", "Plus"],
                ["Hidden Ability", "Plus", "Mold Breaker"]
            ],
            "moves": [
                [51, "Dazzling Gleam"],
                [65, "Parabolic Charge"],
                [70, "Rising Voltage"],
                [80, "Tail Glow"]
            ]
        },
        {
            "name": "Wailord",
            "sprite": "images/teams/pokemon/wailord.png?v=99d0da16ff3a",
            "order": 321,
            "changes": [
                ["Attack", "90", "60"],
                ["Defense", "45", "60"],
                ["Sp. Def", "45", "60"],
                ["Ability 2", "Oblivious", "Thick Fat"]
            ],
            "moves": [
                [35, "Scald"],
                [46, "Body Press"],
                [60, "Slack Off"],
                [65, "Wave Crash"]
            ]
        },
        {
            "name": "Sudowoodo",
            "sprite": "images/teams/pokemon/sudowoodo.png",
            "order": 185,
            "typesBefore": [
                "rock"
            ],
            "typesAfter": ["rock", "grass"],
            "changes": [
                ["HP", "70", "90"]
            ],
            "moves": [
                [58, "Hammer Arm"],
                [60, "Stone Edge"],
                [64, "Wood Hammer"],
                [80, "Head Smash"]
            ]
        },
        {
            "name": "Sableye",
            "sprite": "images/teams/pokemon/sableye.png?v=0be168134c92",
            "order": 302,
            "changes": [
                ["HP", "50", "60"],
                ["Defense", "75", "85"],
                ["Sp. Def", "65", "75"]
            ]
        },
        {
            "name": "Tropius",
            "sprite": "images/teams/pokemon/tropius.png?v=ecf8e27e5c62",
            "order": 357,
            "changes": [
                ["Sp. Atk", "72", "92"],
                ["Ability 1", "Chlorophyll", "Thick Fat"]
            ],
            "moves": [
                [60, "Leaf Storm"]
            ]
        },
        {
            "name": "Scyther",
            "sprite": "images/teams/pokemon/scyther.png?v=ff3307be8052",
            "order": 123,
            "changes": [
                ["Ability 1", "Swarm", "Sharpness"]
            ],
            "moves": [
                [34, "Bug Bite"],
                [50, "Dual Wingbeat"],
                [60, "Lunge"]
            ]
        },
        {
            "name": "Golduck",
            "sprite": "images/teams/pokemon/golduck.png?v=4dd7824d248c",
            "order": 55,
            "typesBefore": [
                "water"
            ],
            "typesAfter": ["water", "psychic"],
            "changes": [
                ["Attack", "82", "95"],
                ["Speed", "85", "95"]
            ],
            "moves": [
                [34, "Psychic"],
                [38, "Flip Turn"],
                [47, "Nasty Plot"],
                [50, "Focus Blast"]
            ]
        },
        {
            "name": "Parasect",
            "sprite": "images/teams/pokemon/parasect.png?v=db2146d59216",
            "order": 47,
            "changes": [
                ["HP", "60", "80"]
            ],
            "moves": [
                [29, "Leech Life"],
                [33, "Leech Seed"],
                [44, "Seed Bomb"],
                [55, "Strength Sap"]
            ]
        },
        {
            "name": "Houndoom",
            "sprite": "images/teams/pokemon/houndoom.png",
            "order": 229,
            "changes": [
                ["Ability 1", "Early Bird", "Unnerve"],
                ["Hidden Ability", "Unnerve", "Solar Power"]
            ],
            "moves": [
                [43, "Scorching Sands"],
                [48, "Dark Pulse"],
                [52, "Nasty Plot"],
                [72, "Overheat"]
            ]
        },
        {
            "name": "Exploud",
            "sprite": "images/teams/pokemon/exploud.png?v=04466e07fb9d",
            "order": 295,
            "changes": [
                ["Ability 2", "Scrappy"],
                ["Hidden Ability", "Scrappy", "Punk Rock"]
            ],
            "moves": [
                [42, "Parting Shot"],
                [49, "Psychic Noise"],
                [58, "Overdrive"],
                [67, "Alluring Voice"]
            ]
        },
        {
            "name": "Mawile",
            "sprite": "images/teams/pokemon/mawile.png",
            "order": 303,
            "changes": [
                ["Ability 1", "Hyper Cutter", "Huge Power"]
            ]
        },
        {
            "name": "Manectric",
            "sprite": "images/teams/pokemon/manectric.png",
            "order": 310,
            "changes": [
                ["Hidden Ability", "Minus", "Intimidate"]
            ],
            "moves": [
                [0, "Volt Switch"],
                [18, "Electroweb"],
                [28, "Snarl"],
                [70, "Rising Voltage"]
            ]
        },
        {
            "name": "Grumpig",
            "sprite": "images/teams/pokemon/grumpig.png",
            "order": 326,
            "changes": [
                ["Hidden Ability", "Gluttony", "Psychic Surge"]
            ],
            "moves": [
                [39, "Psychic Noise"],
                [49, "Calm Mind"],
                [56, "Alluring Voice"],
                [70, "Expanding Force"]
            ]
        },
        {
            "name": "Hypno",
            "sprite": "images/teams/pokemon/hypno.png",
            "order": 97,
            "changes": [
                ["Hidden Ability", "Inner Focus", "Psychic Surge"]
            ],
            "moves": [
                [35, "Psychic Noise"],
                [45, "Calm Mind"],
                [60, "Dazzling Gleam"],
                [70, "Expanding Force"]
            ]
        },
        {
            "name": "Mantine",
            "sprite": "images/teams/pokemon/mantine.png",
            "order": 226,
            "changes": [
                ["Defense", "70", "90"],
                ["Hidden Ability", "Water Veil", "Water Bubble"]
            ],
            "moves": [
                [30, "Flip Turn"],
                [38, "Scald"],
                [46, "Haze"],
                [65, "Hurricane"]
            ]
        },
        {
            "name": "Delibird",
            "sprite": "images/teams/pokemon/delibird.png",
            "order": 225,
            "changes": [
                ["Attack", "55", "85"],
                ["Hidden Ability", "Insomnia", "Technician"]
            ],
            "moves": [
                [22, "Fake Out"],
                [52, "Chilly Reception"],
                [55, "Triple Axel"],
                [60, "Brave Bird"]
            ]
        },
        {
            "name": "Donphan",
            "sprite": "images/teams/pokemon/donphan.png?v=a5807f472025",
            "order": 232,
            "changes": [
                ["Ability 2", "Sand Veil"],
                ["Hidden Ability", "Sand Veil", "Stamina"]
            ]
        },
        {
            "name": "Octillery",
            "sprite": "images/teams/pokemon/octillery.png?v=5b3f3e8b6c25",
            "order": 224,
            "changes": [
                ["Hidden Ability", "Moody", "Mega Launcher"]
            ],
            "moves": [
                [33, "Dark Pulse"],
                [39, "Flash Cannon"],
                [51, "Dragon Pulse"],
                [60, "Snipe Shot"]
            ]
        },
        {
            "name": "Kecleon",
            "sprite": "images/teams/pokemon/kecleon.png",
            "order": 352,
            "changes": [
                ["HP", "60", "75"],
                ["Attack", "90", "100"],
                ["Sp. Atk", "60", "50"]
            ],
            "summary": "Protean works on every move. Color Change now takes effect before the hit."
        },
        {
            "name": "Spinda",
            "sprite": "images/teams/pokemon/spinda.png",
            "order": 327,
            "changes": [
                ["All six base stats", "60", "70"]
            ],
            "moves": [
                [33, "Follow Me"],
                [44, "Baton Pass"],
                [58, "Wish"],
                [65, "Superpower"]
            ]
        },
        {
            "name": "Castform",
            "sprite": "images/teams/pokemon/castform.png",
            "order": 351,
            "details": ["Base stats by form", "Normal has 75 in every stat. The other forms keep 75 HP, with 45 Attack and 105 Sp. Atk.", "Sunny has 105 Speed and 45 Defense. Rainy has 105 Sp. Def and 45 Defense. Snowy has 105 Defense and 45 Sp. Def. All other stats are 75."],
            "changes": [
                ["Base stat total", "420", "450"]
            ],
            "summary": "In clear weather, Forecast now changes Castform’s form when it uses a Fire-, Water- or Ice-type move."
        },
        {
            "name": "Lunatone",
            "sprite": "images/teams/pokemon/lunatone.png",
            "order": 337,
            "changes": [
                ["Attack", "55", "45"],
                ["Sp. Atk", "95", "105"]
            ],
            "moves": [
                [38, "Trick Room"],
                [56, "Stored Power"],
                [60, "Healing Wish"],
                [70, "Meteor Beam"]
            ]
        },
        {
            "name": "Solrock",
            "sprite": "images/teams/pokemon/solrock.png",
            "order": 338,
            "changes": [
                ["Attack", "95", "105"],
                ["Sp. Atk", "55", "45"]
            ],
            "moves": [
                [38, "Sunny Day"],
                [44, "Will-O-Wisp"],
                [52, "Solar Blade"],
                [70, "Head Smash"]
            ]
        },
        {
            "name": "Claydol",
            "sprite": "images/teams/pokemon/claydol.png",
            "order": 344,
            "changes": [
                ["Attack", "70", "40"],
                ["Sp. Atk", "70", "100"]
            ],
            "moves": [
                [53, "Psychic Noise"],
                [55, "Shore Up"],
                [70, "Calm Mind"],
                [75, "Stored Power"]
            ]
        },
        {
            "name": "Armaldo",
            "sprite": "images/teams/pokemon/armaldo.png?v=3eb2dfff3f80",
            "order": 348,
            "changes": [
                ["Speed", "45", "65"],
                ["Sp. Atk", "70", "50"],
                ["Ability 2", "Swift Swim"],
                ["Hidden Ability", "Swift Swim", "Tough Claws"]
            ],
            "moves": [
                [18, "Aqua Jet"],
                [45, "Wide Guard"],
                [65, "Wave Crash"],
                [75, "Head Smash"]
            ]
        },
        {
            "name": "Rapidash",
            "sprite": "images/teams/pokemon/rapidash.png?v=33b041780eb7",
            "order": 78,
            "changes": [
                ["Speed", "105", "115"],
                ["Sp. Def", "80", "70"]
            ],
            "moves": [
                [40, "Temper Flare"],
                [45, "High Horsepower"],
                [52, "Megahorn"],
                [60, "Jump Kick"]
            ]
        },
        {
            "name": "Farfetch'd",
            "sprite": "images/teams/pokemon/farfetchd.png",
            "order": 83,
            "changes": [
                ["Speed", "60", "80"]
            ],
            "moves": [
                [63, "Sacred Sword"],
                [70, "Ceaseless Edge"]
            ]
        },
        {
            "name": "Dudunsparce",
            "sprite": "images/teams/pokemon/dudunsparce.png",
            "order": 206,
            "typesBefore": [
                "normal"
            ],
            "typesAfter": ["ground", "flying"],
            "changes": [
                ["Two-Segment Attack", "100", "125"],
                ["Two-Segment Sp. Atk", "85", "65"],
                ["Three-Segment Attack", "100", "65"],
                ["Three-Segment Sp. Atk", "85", "125"]
            ],
            "summary": "The Two-Segment Form favors physical attacks. The Three-Segment Form favors special attacks.",
            "moves": [
                [26, "Spikes"],
                [34, "Air Slash"],
                [38, "Scorching Sands"],
                [46, "Earth Power"]
            ]
        },
        {
            "name": "Altaria",
            "sprite": "images/teams/pokemon/altaria.png",
            "order": 334,
            "typesBefore": ["dragon", "flying"],
            "typesAfter": ["dragon", "fairy"],
            "changes": [
                ["Ability 2", "Pixilate"]
            ],
            "moves": [
                [30, "Heal Bell"],
                [35, "Roost"],
                [60, "Hyper Voice"],
                [75, "Dragon Dance"]
            ]
        },
        {
            "name": "Zangoose",
            "sprite": "images/teams/pokemon/zangoose.png",
            "order": 335,
            "changes": [
                ["Ability 2", "Tough Claws"]
            ],
            "moves": [
                [60, "Double-Edge"],
                [65, "Facade"],
                [70, "Fake Out"],
                [80, "Swords Dance"]
            ]
        },
        {
            "name": "Banette",
            "sprite": "images/teams/pokemon/banette.png",
            "order": 354,
            "typesBefore": [
                "ghost"
            ],
            "typesAfter": ["ghost", "normal"],
            "changes": [
                ["HP", "64", "87"],
                ["Attack", "115", "125"],
                ["Sp. Atk", "83", "50"],
                ["Ability 2", "Frisk", "Prankster"]
            ],
            "moves": [
                [44, "Body Slam"],
                [51, "Retaliate"],
                [66, "Double-Edge"]
            ]
        },
        {
            "name": "Absol",
            "sprite": "images/teams/pokemon/absol.png",
            "order": 359,
            "changes": [
                ["Speed", "75", "95"],
                ["Ability 2", "Super Luck", "Magic Bounce"]
            ],
            "moves": [
                [27, "Psycho Cut"],
                [34, "Will-O-Wisp"],
                [36, "Moonblast"],
                [45, "Play Rough"]
            ]
        },
        {
            "name": "Glalie",
            "sprite": "images/teams/pokemon/glalie.png",
            "order": 362,
            "changes": [
                ["Ability 1", "Inner Focus", "Refrigerate"]
            ],
            "summary": "Refrigerate turns Normal-type moves into Ice-type moves.",
            "moves": [
                [43, "Rapid Spin"],
                [44, "Body Slam"],
                [48, "Hyper Voice"],
                [60, "Double-Edge"],
                [75, "Explosion"]
            ]
        },
        {
            "name": "Froslass",
            "sprite": "images/teams/pokemon/froslass.png",
            "order": 362.1,
            "changes": [
                ["Attack", "80", "60"],
                ["Sp. Atk", "80", "100"],
                ["Ability 2", "Cursed Body"],
                ["Hidden Ability", "Cursed Body", "Snow Warning"]
            ],
            "moves": [
                [40, "Aurora Veil"],
                [50, "Freeze-Dry"],
                [54, "Nasty Plot"],
                [58, "Moonblast"]
            ]
        },
        {
            "name": "Golem",
            "sprite": "images/teams/pokemon/golem.png",
            "order": 76,
            "changes": [
                ["Hidden Ability", "Sand Veil", "Solid Rock"]
            ],
            "moves": [
                [70, "Head Smash"]
            ]
        },
        {
            "name": "Lanturn",
            "sprite": "images/teams/pokemon/lanturn.png",
            "order": 171,
            "changes": [
                ["Attack", "58", "38"],
                ["Sp. Atk", "76", "96"]
            ],
            "summary": "Illuminate activates Flash when Lanturn enters battle.",
            "moves": [
                [48, "Parabolic Charge"],
                [54, "Hydro Pump"],
                [58, "Life Dew"],
                [70, "Zap Cannon"]
            ]
        },
        {
            "name": "Plusle",
            "sprite": "images/teams/pokemon/plusle.png",
            "order": 311,
            "changes": [
                ["Sp. Atk", "85", "95"],
                ["Sp. Def", "75", "65"],
                ["Ability 2", "Lightning Rod"],
                ["Hidden Ability", "Lightning Rod", "Transistor"]
            ],
            "moves": [
                [28, "Parabolic Charge"],
                [45, "Dazzling Gleam"],
                [55, "Rising Voltage"],
                [58, "Magnet Rise"]
            ]
        },
        {
            "name": "Minun",
            "sprite": "images/teams/pokemon/minun.png",
            "order": 312,
            "changes": [
                ["Sp. Atk", "75", "65"],
                ["Sp. Def", "85", "95"],
                ["Ability 2", "Volt Absorb"],
                ["Hidden Ability", "Volt Absorb", "Battery"]
            ],
            "moves": [
                [28, "Eerie Impulse"],
                [30, "Follow Me"],
                [45, "Life Dew"],
                [55, "Heal Pulse"]
            ]
        },
        {
            "name": "Barboach",
            "sprite": "images/teams/pokemon/barboach.png",
            "order": 339,
            "changes": [],
            "moves": [
                [7, "Acid Armor"],
                [16, "Aqua Jet"],
                [28, "Yawn"],
                [35, "Stockpile"]
            ]
        },
        {
            "name": "Whiscash",
            "sprite": "images/teams/pokemon/whiscash.png",
            "order": 340,
            "changes": [
                ["Hidden Ability", "Hydration", "Simple"]
            ],
            "summary": "With Simple, Amnesia raises Sp. Def by four stages and Work Up raises both attacking stats by two.",
            "moves": [
                [1, "Acid Armor"],
                [18, "Amnesia"],
                [55, "Work Up"],
                [60, "Body Press"]
            ]
        },
        {
            "name": "Lileep",
            "sprite": "images/teams/pokemon/lileep.png",
            "order": 345,
            "changes": [
                ["Ability 2", "Regenerator"]
            ],
            "moves": [
                [10, "Infestation"],
                [22, "Acid Spray"],
                [26, "Synthesis"],
                [34, "Power Gem"]
            ]
        },
        {
            "name": "Cradily",
            "sprite": "images/teams/pokemon/cradily.png",
            "order": 346,
            "changes": [
                ["Attack", "81", "61"],
                ["Sp. Atk", "81", "101"],
                ["Ability 2", "Regenerator"]
            ],
            "moves": [
                [22, "Acid Spray"],
                [34, "Power Gem"],
                [58, "Strength Sap"],
                [62, "Body Press"]
            ]
        },
        {
            "name": "Murkrow",
            "sprite": "images/teams/pokemon/murkrow.png",
            "order": 198,
            "changes": [],
            "summary": "Prankster gives Tailwind and Parting Shot priority.",
            "moves": [
                [28, "Tailwind"],
                [30, "Parting Shot"]
            ]
        },
        {
            "name": "Honchkrow",
            "sprite": "images/teams/pokemon/honchkrow.png",
            "order": 198.1,
            "changes": [
                ["Defense", "52", "62"],
                ["Sp. Def", "52", "62"],
                ["Speed", "71", "81"],
                ["Sp. Atk", "105", "75"]
            ],
            "moves": [
                [28, "Tailwind"],
                [30, "Parting Shot"],
                [51, "Knock Off"],
                [58, "Throat Chop"]
            ]
        },
        {
            "name": "Misdreavus",
            "sprite": "images/teams/pokemon/misdreavus.png",
            "order": 200,
            "changes": [
                ["Ability 2", "Magician"],
                ["Hidden Ability", "Perish Body"]
            ],
            "moves": [
                [12, "Disable"],
                [30, "Snatch"],
                [48, "Alluring Voice"],
                [65, "Moonblast"]
            ]
        },
        {
            "name": "Mismagius",
            "sprite": "images/teams/pokemon/mismagius.png",
            "order": 200.1,
            "changes": [
                ["Ability 2", "Magician"],
                ["Hidden Ability", "Perish Body"]
            ],
            "moves": [
                [12, "Disable"],
                [30, "Snatch"],
                [48, "Alluring Voice"],
                [65, "Moonblast"]
            ]
        },
        {
            "name": "Ambipom",
            "sprite": "images/teams/pokemon/ambipom.png",
            "order": 190.1,
            "changes": [
                ["Attack", "100", "105"],
                ["Sp. Atk", "60", "55"]
            ],
            "moves": [
                [20, "Arm Thrust"],
                [34, "Bullet Seed"],
                [40, "Rock Blast"],
                [50, "Tail Slap"]
            ]
        },
        {
            "name": "Lickilicky",
            "sprite": "images/teams/pokemon/lickilicky.png",
            "order": 108.1,
            "changes": [
                ["Hidden Ability", "Cloud Nine", "Simple"]
            ],
            "summary": "With Simple, Coil raises Attack, Defense and accuracy by two stages each.",
            "moves": [
                [38, "Stockpile"],
                [62, "Amnesia"],
                [65, "Work Up"],
                [75, "Coil"]
            ]
        },
        {
            "name": "Dusclops",
            "sprite": "images/teams/pokemon/dusclops.png",
            "order": 356,
            "changes": [
                ["Ability 2", "Frisk"],
                ["Hidden Ability", "Frisk", "Perish Body"]
            ],
            "moves": [
                [35, "Pain Split"],
                [50, "Trick Room"],
                [60, "Perish Song"],
                [65, "Body Press"]
            ]
        },
        {
            "name": "Dusknoir",
            "sprite": "images/teams/pokemon/dusknoir.png",
            "order": 356.1,
            "changes": [
                ["HP", "45", "65"],
                ["Sp. Atk", "65", "45"],
                ["Ability 2", "Frisk"],
                ["Hidden Ability", "Frisk", "Iron Fist"]
            ],
            "moves": [
                [0, "Focus Punch"],
                [46, "Drain Punch"],
                [52, "Sucker Punch"],
                [65, "Poltergeist"]
            ]
        },
        {
            "name": "Ariados",
            "sprite": "images/teams/pokemon/ariados.png",
            "order": 168,
            "changes": [
                ["HP", "70", "80"],
                ["Attack", "90", "100"],
                ["Sp. Atk", "60", "40"],
                ["Ability 2", "Insomnia", "Intimidate"],
                ["Hidden Ability", "Sniper", "Toxic Debris"]
            ],
            "moves": [
                [33, "Toxic Spikes"],
                [39, "Swords Dance"],
                [65, "First Impression"],
                [70, "Megahorn"]
            ]
        },
        {
            "name": "Ledian",
            "sprite": "images/teams/pokemon/ledian.png",
            "order": 166,
            "typesBefore": ["bug", "flying"],
            "typesAfter": ["bug", "fighting"],
            "changes": [
                ["Attack", "35", "110"],
                ["Ability 2", "Early Bird", "Guts"]
            ],
            "moves": [
                [24, "Drain Punch"],
                [31, "U-turn"],
                [55, "Close Combat"],
                [65, "First Impression"]
            ]
        },
        {
            "name": "Aggron",
            "sprite": "images/teams/pokemon/aggron.png",
            "order": 306,
            "typesBefore": ["steel", "rock"],
            "typesAfter": [
                "steel"
            ],
            "changes": [
                ["Sp. Def", "60", "80"],
                ["Ability 2", "Rock Head", "Heavy Metal"],
                ["Hidden Ability", "Heavy Metal", "Filter"]
            ],
            "moves": [
                [60, "Body Press"],
                [68, "Head Smash"],
                [76, "Hard Press"]
            ]
        },
        {
            "name": "Volbeat",
            "sprite": "images/teams/pokemon/volbeat.png",
            "order": 313,
            "typesBefore": [
                "bug"
            ],
            "typesAfter": ["bug", "electric"],
            "changes": [
                ["Sp. Atk", "47", "90"],
                ["Ability 1", "Illuminate", "Volt Absorb"]
            ],
            "moves": [
                [17, "Electroweb"],
                [45, "Discharge"],
                [60, "Rising Voltage"],
                [75, "Tail Glow"]
            ]
        },
        {
            "name": "Illumise",
            "sprite": "images/teams/pokemon/illumise.png",
            "order": 314,
            "typesBefore": [
                "bug"
            ],
            "typesAfter": ["bug", "fairy"],
            "changes": [
                ["Sp. Atk", "73", "90"],
                ["Ability 1", "Oblivious", "Sweet Veil"]
            ],
            "moves": [
                [17, "Draining Kiss"],
                [45, "Dazzling Gleam"],
                [60, "Moonblast"],
                [75, "Quiver Dance"]
            ]
        }
    ],
    "abilities": [
        {
            "name": "Forecast",
            "kind": "rework",
            "summary": "Castform changes form in sun, rain, hail or snow. In clear weather, it changes form just before using a Fire-, Water- or Ice-type move.",
            "affected": "Castform"
        },
        {
            "name": "Parental Bond",
            "kind": "nerf",
            "summary": "The second hit now deals 20% of the first hit’s damage, down from 25%.",
            "affected": "Kangaskhan"
        },
        {
            "name": "Toxic Boost",
            "kind": "buff",
            "summary": "Doubles Attack while poisoned, up from a 50% boost.",
            "affected": "Zangoose"
        },
        {
            "name": "Mega Launcher",
            "kind": "buff",
            "summary": "Flash Cannon, Octazooka, Zap Cannon, Hydro Cannon and Snipe Shot now get the same 50% boost as pulse moves. Shiftry and Blastoise also get STAB on Flash Cannon.",
            "affected": "Shiftry, Blastoise, Octillery"
        },
        {
            "name": "Fire Mane",
            "kind": "buff",
            "summary": "A custom Ability that boosts the damage of Fire-type attacks by 50%.",
            "affected": "Sunflora"
        },
        {
            "name": "Sharpness",
            "kind": "buff",
            "summary": "Boosts the power of slicing moves by 50%.",
            "details": ["Which moves?", "Cut, Razor Leaf, Slash, Fury Cutter, Air Cutter, Aerial Ace, Leaf Blade, Night Slash, Air Slash, X-Scissor, Psycho Cut, Cross Poison, Sacred Sword, Razor Shell, Secret Sword, Solar Blade, Behemoth Blade, Stone Axe, Ceaseless Edge, Population Bomb, Kowtow Cleave, Bitter Blade, Aqua Cutter, Psyblade, Mighty Cleave and Tachyon Cutter."]
        },
        {
            "name": "Forewarn",
            "kind": "rework",
            "summary": "Reveals every move the opponent knows. In Double Battles, you see both opponents’ moves."
        },
        {
            "name": "Color Change",
            "kind": "rework",
            "summary": "Changes to the incoming move’s type before taking damage, so the new type counts for that hit.",
            "details": ["Exceptions", "Status moves, Struggle, Stellar-type moves and ???-type moves don’t trigger Color Change."]
        },
        {
            "name": "Protean & Libero",
            "kind": "rework",
            "summary": "Changes the user’s type to match each move it uses, even if it’s already changed types this battle. Struggle doesn’t count."
        },
        {
            "name": "Super Luck",
            "kind": "buff",
            "summary": "Put this Pokémon first in your party for a 10% boost to your chances of finding a wild Shiny. It still lands critical hits more often."
        },
        {
            "name": "Healer",
            "kind": "buff",
            "summary": "If this Pokémon leads your party, every 50 steps it has a 30% chance to cure another party member’s status."
        },
        {
            "name": "Harvest",
            "kind": "buff",
            "summary": "With this Pokémon in front, you have a 20% chance to pick an extra Berry from a tree."
        },
        {
            "name": "Keen Eye",
            "kind": "buff",
            "summary": "Boosts accuracy by 30%. Other Pokémon can’t lower its accuracy or dodge its moves by raising their evasion."
        },
        {
            "name": "Vital Spirit",
            "kind": "buff",
            "summary": "Prevents sleep. Opponents can’t lower this Pokémon’s Speed."
        },
        {
            "name": "Insomnia",
            "kind": "buff",
            "summary": "Prevents sleep. Opponents can’t lower this Pokémon’s Sp. Atk."
        },
        {
            "name": "Limber",
            "kind": "buff",
            "summary": "Prevents paralysis. Opponents can’t lower this Pokémon’s Speed."
        },
        {
            "name": "Illuminate",
            "kind": "rework",
            "summary": "Uses Flash when it enters battle. Put it first in your party and it lights up dark caves, too.",
            "details": ["How does Flash work?", "For five turns, most moves on both sides bypass normal accuracy checks. One-hit KO moves still use their usual accuracy rules. Illuminate also prevents accuracy drops."]
        },
        {
            "name": "Stench",
            "kind": "rework",
            "summary": "Uses Corrosive Gas when hit by a physical move that makes contact. Its attacks still have a 10% chance to make the target flinch.",
            "details": ["What protects the item?", "Sticky Hold and Suction Cups both block Corrosive Gas."]
        },
        {
            "name": "Water Veil",
            "kind": "buff",
            "summary": "Prevents burns and cuts damage from Fire-type moves by 30%. If it leads your party, you’ll find half as many wild Pokémon while surfing."
        },
        {
            "name": "Rock Head",
            "kind": "buff",
            "summary": "Prevents recoil damage. When this Pokémon uses Headbutt on a tree, it’s twice as likely to find a Pokémon or an item."
        },
        {
            "name": "Swift Swim",
            "kind": "buff",
            "summary": "Surf 20% faster when you ride this Pokémon. Its Speed still doubles in rain."
        },
        {
            "name": "Light Metal",
            "kind": "buff",
            "summary": "Halves this Pokémon’s weight and boosts its Speed by 20%."
        },
        {
            "name": "Run Away",
            "kind": "buff",
            "summary": "Moves that switch you out, like U-turn, Volt Switch and Flip Turn, deal 30% more damage. With this Pokémon in front, Repels last twice as long.",
            "details": ["Escaping battles", "You can still run from wild Pokémon."]
        },
        {
            "name": "Leaf Guard",
            "kind": "buff",
            "summary": "In sunlight, prevents status conditions and cures any you already have at the end of the turn."
        },
        {
            "name": "Rain Dish",
            "kind": "buff",
            "summary": "If this Pokémon leads your party, it also recovers 1 HP with every step you take in the rain."
        },
        {
            "name": "Ice Body",
            "kind": "buff",
            "summary": "If this Pokémon leads your party, it also recovers 1 HP with every step you take in the snow."
        },
        {
            "name": "Sand Veil",
            "kind": "buff",
            "summary": "If this Pokémon leads your party in a sandstorm, you’ll run into half as many wild Pokémon."
        },
        {
            "name": "Speed Boost",
            "kind": "buff",
            "summary": "Put this Pokémon first in your party to run and ride your bike 10% faster."
        },
        {
            "name": "Anticipation",
            "kind": "buff",
            "summary": "When it enters battle, it reveals the opposing Pokémon’s strongest super effective move by base power."
        },
        {
            "name": "Frisk",
            "kind": "buff",
            "summary": "Reveals the opponent’s Ability and held item on entry. You’ll see the Ability even if the opponent isn’t holding anything."
        },
        {
            "name": "Early Bird",
            "kind": "buff",
            "summary": "Wakes up twice as fast and recovers ⅛ of its max HP when it wakes up on its own."
        },
        {
            "name": "Heavy Metal",
            "kind": "rework",
            "summary": "Doubles this Pokémon’s weight and stops it from being forced out by moves like Roar or items like Red Card."
        },
        {
            "name": "Suction Cups",
            "kind": "rework",
            "summary": "Stops opponents from forcing this Pokémon out or taking, swapping or removing its held item.",
            "details": ["Which moves?", "Blocks item loss from Knock Off, Thief, Covet, Trick, Switcheroo, Corrosive Gas, Bug Bite and Pluck."]
        },
        {
            "name": "Pickup",
            "kind": "rework",
            "summary": "Once per battle, this Pokémon can recover an item it used up if it isn’t holding anything. This works in Trainer battles, too."
        }
    ],
    "tuning": [
        {
            "move": "Bide",
            "tags": ["rework", "power"],
            "type": "normal",
            "category": "physical",
            "summary": "Stores damage for one or two turns. Deals twice the damage taken after one turn, or three times as much after two.",
            "changes": []
        },
        {
            "move": "Mega Punch",
            "tags": ["power", "accuracy"],
            "type": "normal",
            "category": "physical",
            "changes": [
                ["Power", "80", "100"],
                ["Accuracy", "85%", "95%"]
            ]
        },
        {
            "move": "Fly",
            "tags": ["accuracy"],
            "type": "flying",
            "category": "physical",
            "changes": [
                ["Accuracy", "95%", "100%"]
            ]
        },
        {
            "move": "Slam",
            "tags": ["accuracy"],
            "type": "normal",
            "category": "physical",
            "changes": [
                ["Accuracy", "75%", "95%"]
            ]
        },
        {
            "move": "Mega Kick",
            "tags": ["accuracy"],
            "type": "normal",
            "category": "physical",
            "changes": [
                ["Accuracy", "75%", "85%"]
            ]
        },
        {
            "move": "Take Down",
            "tags": ["accuracy"],
            "type": "normal",
            "category": "physical",
            "changes": [
                ["Accuracy", "85%", "100%"]
            ]
        },
        {
            "move": "Poison Sting",
            "tags": ["power"],
            "type": "poison",
            "category": "physical",
            "changes": [
                ["Power", "15", "25"]
            ]
        },
        {
            "move": "Sonic Boom",
            "tags": ["accuracy"],
            "type": "normal",
            "category": "special",
            "changes": [
                ["Accuracy", "90%", "100%"]
            ]
        },
        {
            "move": "Hydro Pump",
            "tags": ["accuracy", "pp"],
            "type": "water",
            "category": "special",
            "changes": [
                ["Accuracy", "80%", "85%"],
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Blizzard",
            "tags": ["accuracy", "pp"],
            "type": "ice",
            "category": "special",
            "changes": [
                ["Accuracy", "70%", "85%"],
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Hyper Beam",
            "tags": ["accuracy"],
            "type": "normal",
            "category": "special",
            "changes": [
                ["Accuracy", "90%", "100%"]
            ]
        },
        {
            "move": "Absorb",
            "tags": ["power"],
            "type": "grass",
            "category": "special",
            "changes": [
                ["Power", "20", "30"]
            ]
        },
        {
            "move": "Mega Drain",
            "tags": ["power"],
            "type": "grass",
            "category": "special",
            "changes": [
                ["Power", "40", "50"]
            ]
        },
        {
            "move": "Razor Leaf",
            "tags": ["accuracy"],
            "type": "grass",
            "category": "physical",
            "changes": [
                ["Accuracy", "95%", "100%"]
            ]
        },
        {
            "move": "String Shot",
            "tags": ["accuracy"],
            "type": "bug",
            "category": "status",
            "changes": [
                ["Accuracy", "95%", "100%"]
            ]
        },
        {
            "move": "Thunder",
            "tags": ["accuracy", "pp"],
            "type": "electric",
            "category": "special",
            "changes": [
                ["Accuracy", "70%", "85%"],
                ["PP", "10", "20"]
            ]
        },
        {
            "move": "Rock Throw",
            "tags": ["accuracy"],
            "type": "rock",
            "category": "physical",
            "changes": [
                ["Accuracy", "90%", "95%"]
            ]
        },
        {
            "move": "Egg Bomb",
            "tags": ["accuracy"],
            "type": "normal",
            "category": "physical",
            "changes": [
                ["Accuracy", "75%", "95%"]
            ]
        },
        {
            "move": "Smog",
            "tags": ["accuracy"],
            "type": "poison",
            "category": "special",
            "changes": [
                ["Accuracy", "70%", "90%"]
            ]
        },
        {
            "move": "Bone Club",
            "tags": ["accuracy"],
            "type": "ground",
            "category": "physical",
            "changes": [
                ["Accuracy", "85%", "100%"]
            ]
        },
        {
            "move": "Swift",
            "tags": ["power", "type"],
            "type": "fairy",
            "category": "special",
            "summary": "Always hits.",
            "changes": [
                ["Power", "60", "70"],
                ["Type", "Normal", "Fairy"]
            ]
        },
        {
            "move": "Dream Eater",
            "tags": ["power"],
            "type": "psychic",
            "category": "special",
            "changes": [
                ["Power", "100", "110"]
            ]
        },
        {
            "move": "Sky Attack",
            "tags": ["accuracy"],
            "type": "flying",
            "category": "physical",
            "changes": [
                ["Accuracy", "90%", "100%"]
            ]
        },
        {
            "move": "Bonemerang",
            "tags": ["accuracy"],
            "type": "ground",
            "category": "physical",
            "changes": [
                ["Accuracy", "90%", "100%"]
            ]
        },
        {
            "move": "Hyper Fang",
            "tags": ["accuracy"],
            "type": "normal",
            "category": "physical",
            "changes": [
                ["Accuracy", "90%", "95%"]
            ]
        },
        {
            "move": "Submission",
            "tags": ["power", "accuracy"],
            "type": "fighting",
            "category": "physical",
            "changes": [
                ["Power", "80", "90"],
                ["Accuracy", "80%", "100%"]
            ]
        },
        {
            "move": "Rock Slide",
            "tags": ["accuracy", "pp"],
            "type": "rock",
            "category": "physical",
            "changes": [
                ["Accuracy", "90%", "100%"],
                ["PP", "10", "20"]
            ]
        },
        {
            "move": "Zap Cannon",
            "tags": ["accuracy", "pp"],
            "type": "electric",
            "category": "special",
            "changes": [
                ["Accuracy", "50%", "70%"],
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Dynamic Punch",
            "tags": ["accuracy", "pp"],
            "type": "fighting",
            "category": "physical",
            "changes": [
                ["Accuracy", "50%", "70%"],
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Overheat",
            "tags": ["accuracy", "pp"],
            "type": "fire",
            "category": "special",
            "changes": [
                ["Accuracy", "90%", "100%"],
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Focus Blast",
            "tags": ["accuracy", "pp"],
            "type": "fighting",
            "category": "special",
            "changes": [
                ["Accuracy", "70%", "80%"],
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Draco Meteor",
            "tags": ["accuracy", "pp"],
            "type": "dragon",
            "category": "special",
            "changes": [
                ["Accuracy", "90%", "100%"],
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Thunder Wave",
            "tags": ["accuracy"],
            "type": "electric",
            "category": "status",
            "changes": [
                ["Accuracy", "90%", "100%"]
            ]
        },
        {
            "move": "Wild Charge",
            "tags": ["power"],
            "type": "electric",
            "category": "physical",
            "changes": [
                ["Power", "90", "100"]
            ]
        },
        {
            "move": "Hurricane",
            "tags": ["accuracy"],
            "type": "flying",
            "category": "special",
            "changes": [
                ["Accuracy", "70%", "80%"]
            ]
        },
        {
            "move": "Strength",
            "tags": ["type"],
            "type": "fighting",
            "category": "physical",
            "changes": [
                ["Type", "Normal", "Fighting"]
            ]
        },
        {
            "move": "Slash",
            "tags": ["type"],
            "type": "steel",
            "category": "physical",
            "changes": [
                ["Type", "Normal", "Steel"]
            ]
        },
        {
            "move": "Comet Punch",
            "tags": ["power", "type", "accuracy"],
            "type": "fairy",
            "category": "physical",
            "changes": [
                ["Power", "18", "20"],
                ["Type", "Normal", "Fairy"],
                ["Accuracy", "85%", "90%"]
            ]
        },
        {
            "move": "Toxic",
            "tags": ["pp"],
            "type": "poison",
            "category": "status",
            "changes": [
                ["PP", "10", "20"]
            ]
        },
        {
            "move": "Recover",
            "tags": ["pp"],
            "type": "normal",
            "category": "status",
            "changes": [
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Protect",
            "tags": ["pp"],
            "type": "normal",
            "category": "status",
            "changes": [
                ["PP", "10", "20"]
            ]
        },
        {
            "move": "Sunny Day",
            "tags": ["pp"],
            "type": "fire",
            "category": "status",
            "changes": [
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Rain Dance",
            "tags": ["pp"],
            "type": "water",
            "category": "status",
            "changes": [
                ["PP", "5", "15"]
            ]
        },
        {
            "move": "Mountain Gale",
            "tags": ["rework"],
            "type": "ice",
            "category": "physical",
            "summary": "Hits both opposing Pokémon in doubles. Each target has a 30% chance to flinch on a successful hit.",
            "changes": [
                ["Target", "One opponent", "Both opponents"]
            ]
        },
        {
            "move": "Esper Wing",
            "tags": ["rework", "pp"],
            "type": "psychic",
            "category": "special",
            "summary": "Retains its increased critical-hit ratio while raising the user's Speed less reliably.",
            "changes": [
                ["Chance to raise Speed", "100%", "66%"],
                ["PP", "10", "20"]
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
