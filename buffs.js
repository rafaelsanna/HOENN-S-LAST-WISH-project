// Interactions for the Buffs page.
(function () {
    'use strict';

    const data = window.HLW_BUFFS;
    if (!data) return;

    const featuredGrid = document.getElementById('buff-featured-grid');
    const tuningGrid = document.getElementById('buff-tuning-grid');
    const pokemonGrid = document.getElementById('pokemon-buff-grid');
    const emptyState = document.getElementById('buffs-empty');
    const searchInput = document.getElementById('buff-search');
    const resultCount = document.getElementById('buff-result-count');
    const totalStat = document.getElementById('buff-stat-total');
    const featuredStat = document.getElementById('buff-stat-featured');
    const pokemonStat = document.getElementById('buff-stat-pokemon');
    const filterButtons = Array.from(document.querySelectorAll('[data-buff-filter]'));
    const pokemonSortButtons = Array.from(document.querySelectorAll('[data-pokemon-sort]'));
    const panelLinks = Array.from(document.querySelectorAll('[data-buffs-panel-link]'));
    const panelElements = Array.from(document.querySelectorAll('[data-buffs-panel]'));
    if (!featuredGrid || !tuningGrid || !pokemonGrid || !emptyState || !searchInput || !resultCount) return;

    const tagLabels = {
        rework: 'Rework',
        power: 'Power',
        accuracy: 'Accuracy',
        type: 'Type',
        pp: 'PP',
        stats: 'Stats',
        moves: 'Moves',
        ability: 'Ability'
    };
    const pokemonTagWeights = {
        moves: 6,
        type: 5,
        ability: 4,
        stats: 3
    };
    const pokemonDexOrder = {
        Butterfree: 12,
        Beedrill: 15,
        Fearow: 22,
        Arbok: 24,
        Raichu: 26,
        Sandslash: 28,
        Golduck: 55,
        Parasect: 47,
        Victreebel: 71,
        Rapidash: 78,
        "Farfetch'd": 83,
        Dewgong: 87,
        Kingler: 99,
        Hypno: 97,
        Noctowl: 164,
        Flareon: 136,
        Sunflora: 192,
        Dudunsparce: 206,
        Kangaskhan: 115,
        Seaking: 119,
        Scyther: 123,
        Ledian: 166,
        Ariados: 168,
        Ampharos: 181,
        Sudowoodo: 185,
        Wailord: 321,
        Mantine: 226,
        Delibird: 225,
        Octillery: 224,
        Houndoom: 229,
        Sableye: 302,
        Exploud: 295,
        Mawile: 303,
        Aggron: 306,
        Manectric: 310,
        Volbeat: 313,
        Illumise: 314,
        Grumpig: 326,
        Spinda: 327,
        Altaria: 334,
        Lunatone: 337,
        Solrock: 338,
        Claydol: 344,
        Armaldo: 348,
        Zangoose: 335,
        Banette: 354,
        Kecleon: 352,
        Castform: 351,
        Tropius: 357,
        Absol: 359,
        Glalie: 362,
    };
    const pokemonLearnsetBuffs = {
        Butterfree: ['1:HARDEN', '1:TACKLE', '1:STRING_SHOT', '1:BUG_BITE', '1:STRUGGLE_BUG', '24:AIR_SLASH', '32:BUG_BUZZ', '36:TAILWIND', '38:PSYCHIC', '40:RAGE_POWDER', '44:QUIVER_DANCE', '55:SPORE'],
        Beedrill: ['1:GUST', '5:SAND_ATTACK', '7:DISARMING_VOICE', '12:QUICK_ATTACK', '15:AIR_CUTTER', '19:WHIRLWIND', '25:AIR_SLASH', '28:WING_ATTACK', '40:TAILWIND', '44:MIRROR_MOVE', '46:HURRICANE'],
        Fearow: ['1:DRILL_RUN', '1:PLUCK', '1:SNATCH', '8:ASSURANCE', '15:AERIAL_ACE', '18:WING_ATTACK', '23:TAKE_DOWN', '32:FOCUS_ENERGY', '36:ROOST'],
        Arbok: ['0:CRUNCH', '1:FIRE_FANG', '1:ICE_FANG', '1:THUNDER_FANG', '32:ACID_SPRAY', '39:SLUDGE_BOMB', '44:GASTRO_ACID', '48:BELCH', '56:COIL', '63:GUNK_SHOT'],
        Raichu: ['0:THUNDER_PUNCH', '1:ELECTRO_BALL', '1:DISCHARGE', '1:FEINT', '1:IRON_TAIL', '1:SPARK', '1:CHARM', '1:SWEET_KISS', '1:PLAY_NICE', '1:NUZZLE', '1:AGILITY', '1:THUNDER_WAVE', '1:GROWL', '1:DOUBLE_TEAM', '1:LIGHT_SCREEN', '30:NASTY_PLOT', '50:THUNDER'],
        Sandslash: ['0:SPIKES', '1:CRUSH_CLAW', '9:ROLLOUT', '12:FURY_CUTTER', '15:RAPID_SPIN', '18:BULLDOZE', '41:DIG', '46:GYRO_BALL', '51:SWORDS_DANCE', '61:EARTHQUAKE'],
        Victreebel: ['0:LEAF_STORM', '1:STOCKPILE', '1:SPIT_UP', '1:SWALLOW', '1:GASTRO_ACID', '44:LEAF_BLADE', '50:POWER_WHIP'],
        Dewgong: ['13:ENCORE', '17:ICE_SHARD', '23:AQUA_RING', '31:AQUA_JET', '33:BRINE', '45:DIVE', '49:AQUA_TAIL', '65:SNOWSCAPE'],
        Kingler: ['1:WIDE_GUARD', '1:WATER_GUN', '1:METAL_CLAW', '20:BUBBLE_BEAM', '31:FLAIL', '36:RAZOR_SHELL', '42:SLAM', '45:HAMMER_ARM', '48:SWORDS_DANCE'],
        Noctowl: ['1:ECHOED_VOICE', '15:DEFOG', '18:AIR_SLASH', '23:EXTRASENSORY', '33:UPROAR', '38:ROOST', '43:MOONBLAST', '45:SKY_ATTACK', '50:PSYCHIC', '60:HURRICANE'],
        Flareon: ['1:SWIFT', '1:TAKE_DOWN', '1:DOUBLE_EDGE', '1:COPYCAT', '1:GROWL', '1:COVET', '1:BATON_PASS', '1:CHARM', '15:BABY_DOLL_EYES', '30:FIRE_FANG', '40:LAVA_PLUME', '45:SCARY_FACE', '50:FLARE_BLITZ', '55:LAST_RESORT'],
        Sunflora: ['0:FIRE_SPIN', '1:TACKLE', '10:MEGA_DRAIN', '13:LEECH_SEED', '19:WORRY_SEED', '22:GIGA_DRAIN', '34:MYSTICAL_FIRE', '43:LEAF_STORM', '49:WEATHER_BALL', '50:PETAL_BLIZZARD', '60:OVERHEAT'],
        Kangaskhan: ['1:POUND', '4:GROWL', '16:STOMP', '20:FOCUS_ENERGY', '24:HEADBUTT', '28:SUCKER_PUNCH', '32:DOUBLE_HIT', '36:CRUNCH', '48:OUTRAGE', '52:LAST_RESORT'],
        Seaking: ['1:WATER_PULSE', '25:AQUA_RING', '44:SOAK', '51:MEGAHORN'],
        Ampharos: ['1:FIRE_PUNCH', '1:DRAGON_PULSE', '1:MAGNETIC_FLUX', '16:CHARGE', '20:TAKE_DOWN', '25:ELECTRO_BALL', '29:CONFUSE_RAY', '35:POWER_GEM', '40:DISCHARGE', '46:COTTON_GUARD', '51:DAZZLING_GLEAM', '58:ZAP_CANNON'],
        Wailord: ['1:SOAK', '1:NOBLE_ROAR', '21:HEAVY_SLAM', '24:BRINE', '30:DIVE', '33:BOUNCE', '36:BODY_SLAM'],
        Sudowoodo: ['1:COPYCAT', '1:FAKE_TEARS', '20:ROCK_TOMB', '24:TEARFUL_LOOK', '28:SUCKER_PUNCH', '40:COUNTER', '45:WOOD_HAMMER', '50:HAMMER_ARM', '50:HEAD_SMASH', '60:STONE_EDGE'],
        Sableye: ['9:SHADOW_SNEAK', '15:DISABLE', '30:QUASH', '33:SHADOW_CLAW', '39:POWER_GEM', '42:ZEN_HEADBUTT', '48:FOUL_PLAY'],
        Tropius: ['30:WIDE_GUARD', '36:AIR_SLASH', '46:OUTRAGE', '60:LEAF_STORM'],
        Scyther: ['20:DOUBLE_HIT', '34:BUG_BITE', '36:AIR_SLASH', '40:X_SCISSOR'],
        Golduck: ['1:WATER_GUN', '1:AQUA_JET', '1:RAIN_DANCE', '12:WATER_PULSE', '18:ZEN_HEADBUTT', '23:PSYBEAM', '24:AQUA_TAIL', '25:DAZZLING_GLEAM', '27:SOAK', '33:CALM_MIND', '34:PSYCHIC', '36:AMNESIA', '38:FLIP_TURN', '42:PLAY_ROUGH', '45:WONDER_ROOM', '47:NASTY_PLOT', '50:FOCUS_BLAST', '55:FUTURE_SIGHT', '60:STORED_POWER'],
        Parasect: ['1:CROSS_POISON', '1:ABSORB', '17:FURY_CUTTER', '59:RAGE_POWDER', '66:X_SCISSOR'],
        Houndoom: ['1:THUNDER_FANG', '20:INCINERATE', '26:BEAT_UP', '30:FIRE_FANG', '35:TORMENT', '41:COMEUPPANCE', '45:FOUL_PLAY', '52:NASTY_PLOT', '62:INFERNO'],
        Exploud: ['0:CRUNCH', '1:BITE', '1:ICE_FANG', '1:FIRE_FANG', '1:THUNDER_FANG', '1:ECHOED_VOICE', '72:BOOMBURST'],
        Mawile: ['1:GROWL', '4:FAIRY_WIND', '20:SUCKER_PUNCH', '36:IRON_HEAD', '40:TAUNT', '48:PLAY_ROUGH'],
        Manectric: ['1:FIRE_FANG', '16:SHOCK_WAVE', '24:THUNDER_FANG', '36:DISCHARGE', '44:THUNDERBOLT', '48:WILD_CHARGE', '60:ELECTRIC_TERRAIN'],
        Grumpig: ['0:TEETER_DANCE', '1:CONFUSION', '1:BELCH', '26:ZEN_HEADBUTT', '29:POWER_GEM', '42:PSYSHOCK', '46:PAYBACK'],
        Hypno: ['1:SWITCHEROO', '21:PSYBEAM', '32:ZEN_HEADBUTT', '37:SWAGGER', '47:NASTY_PLOT', '51:PSYSHOCK'],
        Mantine: ['1:PSYBEAM', '1:BULLET_SEED', '1:ROOST', '1:WATER_GUN', '16:WIDE_GUARD', '28:HEADBUTT', '32:AIR_SLASH', '36:AQUA_RING', '40:BOUNCE', '48:HYDRO_PUMP'],
        Delibird: ['25:DRILL_PECK'],
        Octillery: ['1:GUNK_SHOT', '1:ROCK_BLAST', '1:HELPING_HAND', '1:WRAP', '1:WATER_PULSE', '24:LOCK_ON', '30:BULLET_SEED', '42:HYDRO_PUMP', '48:SOAK'],
        Kecleon: ['7:SHADOW_SNEAK', '10:FEINT', '16:DISABLE', '30:DETECT', '33:SHADOW_CLAW', '46:SUCKER_PUNCH', '50:FOUL_PLAY'],
        Spinda: ['5:COPYCAT', '23:BODY_SLAM', '28:SUCKER_PUNCH'],
        Castform: ['15:HEADBUTT', '35:HYDRO_PUMP', '35:FIRE_BLAST', '35:BLIZZARD', '45:HURRICANE'],
        Lunatone: ['1:MOONLIGHT', '10:ROCK_POLISH', '15:ROCK_SLIDE', '20:PSYSHOCK', '35:MOONBLAST', '35:STONE_EDGE', '45:MAGIC_ROOM'],
        Solrock: ['1:MORNING_SUN', '5:HYPNOSIS', '10:ROCK_POLISH', '20:ZEN_HEADBUTT', '30:PSYCHIC', '35:STONE_EDGE', '45:WONDER_ROOM', '55:FLARE_BLITZ'],
        Claydol: ['12:POWER_TRICK', '21:IMPRISON', '27:EXTRASENSORY', '30:EARTH_POWER', '38:GUARD_SPLIT', '38:POWER_SPLIT'],
        Armaldo: ['1:SMACK_DOWN', '20:BUG_BITE', '24:BRINE', '32:CRUSH_CLAW', '48:X_SCISSOR'],
        Rapidash: ['0:SMART_STRIKE', '1:POISON_JAB', '1:QUICK_ATTACK', '15:FLAME_CHARGE', '25:FLAME_WHEEL', '49:INFERNO', '52:MEGAHORN', '63:FLARE_BLITZ'],
        "Farfetch'd": ['15:CUT', '20:AERIAL_ACE', '25:AIR_CUTTER', '50:AIR_SLASH', '55:LEAF_BLADE', '65:BRAVE_BIRD'],
        Dudunsparce: ['50:BOUNCE'],
        Altaria: ['0:DRAGON_PULSE', '1:PLUCK', '1:DISARMING_VOICE', '16:ROUND', '18:COVET', '32:COTTON_GUARD', '44:MOONBLAST', '51:PLAY_ROUGH'],
        Zangoose: ['1:DOUBLE_KICK', '1:DISABLE', '1:FURY_SWIPES', '1:CURSE', '1:FLAIL', '1:FEINT', '1:NIGHT_SLASH', '1:DOUBLE_HIT', '1:QUICK_GUARD', '3:BITE', '10:MUD_SHOT', '12:METAL_CLAW', '15:HONE_CLAWS', '20:DIG', '22:POWER_TRIP', '24:FOUL_PLAY', '25:BULLDOZE', '30:COUNTER', '30:KNOCK_OFF', '33:SWITCHEROO', '35:BELLY_DRUM', '38:CRUNCH', '40:X_SCISSOR', '45:SUCKER_PUNCH', '50:CLOSE_COMBAT', '55:FINAL_GAMBIT', '55:EARTHQUAKE'],
        Banette: ['19:SHADOW_SNEAK', '22:HEX', '34:ROLE_PLAY', '40:SUCKER_PUNCH', '46:TRICK', '53:PHANTOM_FORCE'],
        Absol: ['1:ME_FIRST', '1:FEINT', '1:MIST', '1:FAIRY_WIND', '10:KNOCK_OFF', '15:DETECT', '17:PURSUIT', '22:HONE_CLAWS', '24:DAZZLING_GLEAM', '27:PSYCHO_CUT', '30:NIGHT_SLASH', '32:AERIAL_ACE', '34:WILL_O_WISP', '35:FOCUS_ENERGY', '36:MOONBLAST', '40:SUCKER_PUNCH', '45:PLAY_ROUGH', '69:MOONLIGHT'],
        Glalie: ['0:FREEZE_DRY', '1:ASTONISH', '15:ICE_SHARD', '30:FROST_BREATH', '40:ICE_FANG', '47:SNOWSCAPE', '54:WEATHER_BALL'],
        Ariados: ['0:FELL_STINGER', '1:ABSORB', '1:BUG_BITE', '1:FOCUS_ENERGY', '8:INFESTATION', '19:SHADOW_SNEAK', '28:SUCKER_PUNCH', '33:TOXIC_SPIKES', '35:PIN_MISSILE', '39:SWORDS_DANCE', '41:ZEN_HEADBUTT', '43:HORN_LEECH', '46:POISON_JAB', '50:CROSS_POISON', '54:STICKY_WEB', '59:TOXIC_THREAD', '62:LUNGE', '65:FIRST_IMPRESSION', '70:MEGAHORN'],
        Ledian: ['0:MACH_PUNCH', '1:STRUGGLE_BUG', '8:KARATE_CHOP', '15:BUG_BITE', '20:ROOST', '24:DRAIN_PUNCH', '31:U_TURN', '36:BRICK_BREAK', '38:FACADE', '42:ACROBATICS', '55:CLOSE_COMBAT', '65:FIRST_IMPRESSION'],
        Aggron: ['1:ROCK_TOMB', '22:BULLDOZE', '24:ROCK_SLIDE', '28:IRON_HEAD', '31:MAGNITUDE', '48:AUTOTOMIZE', '62:EARTHQUAKE', '72:HEAVY_SLAM', '82:FISSURE', '88:METAL_BURST'],
        Volbeat: ['15:STRUGGLE_BUG', '29:ZEN_HEADBUTT', '36:BUG_BUZZ', '40:PLAY_ROUGH', '47:INFESTATION'],
        Illumise: ['1:PLAY_NICE', '15:STRUGGLE_BUG', '33:ZEN_HEADBUTT', '40:BUG_BUZZ', '43:PLAY_ROUGH', '47:INFESTATION'],
    };
    const moveMeta = {
        'Cut': ['bug', 'physical'],
        'Covet': ['fairy', 'physical'],
        'Rock Smash': ['fighting', 'physical'],
        'Flash': ['normal', 'status'],
        'Meditate': ['psychic', 'status'],
        'Bide': ['normal', 'physical'],
        'Constrict': ['normal', 'physical'],
        'Odor Sleuth': ['normal', 'status'],
        'Foresight': ['normal', 'status'],
        'Spite': ['ghost', 'status'],
        'Grudge': ['ghost', 'status'],
        'Mega Punch': ['normal', 'physical'],
        'Fly': ['flying', 'physical'],
        'Slam': ['normal', 'physical'],
        'Mega Kick': ['normal', 'physical'],
        'Take Down': ['normal', 'physical'],
        'Poison Sting': ['poison', 'physical'],
        'Sonic Boom': ['normal', 'special'],
        'Hydro Pump': ['water', 'special'],
        'Blizzard': ['ice', 'special'],
        'Hyper Beam': ['normal', 'special'],
        'Absorb': ['grass', 'special'],
        'Mega Drain': ['grass', 'special'],
        'Razor Leaf': ['grass', 'physical'],
        'String Shot': ['bug', 'status'],
        'Thunder': ['electric', 'special'],
        'Rock Throw': ['rock', 'physical'],
        'Egg Bomb': ['normal', 'physical'],
        'Smog': ['poison', 'special'],
        'Bone Club': ['ground', 'physical'],
        'Swift': ['fairy', 'special'],
        'Dream Eater': ['psychic', 'special'],
        'Sky Attack': ['flying', 'physical'],
        'Bonemerang': ['ground', 'physical'],
        'Hyper Fang': ['normal', 'physical'],
        'Submission': ['fighting', 'physical'],
        'Rock Slide': ['rock', 'physical'],
        'Zap Cannon': ['electric', 'special'],
        'Dynamic Punch': ['fighting', 'physical'],
        'Overheat': ['fire', 'special'],
        'Focus Blast': ['fighting', 'special'],
        'Draco Meteor': ['dragon', 'special'],
        'Thunder Wave': ['electric', 'status'],
        'Wild Charge': ['electric', 'physical'],
        'Hurricane': ['flying', 'special'],
        'Strength': ['fighting', 'physical'],
        'Slash': ['steel', 'physical'],
        'Attract': ['fairy', 'status'],
        'Comet Punch': ['fairy', 'physical'],
        'Toxic': ['poison', 'status'],
        'Recover': ['normal', 'status'],
        'Protect': ['normal', 'status'],
        'Sunny Day': ['fire', 'status'],
        'Rain Dance': ['water', 'status'],
        'Temper Flare': ['fire', 'physical']
    };
    const typeLabels = {
        bug: 'Bug',
        fairy: 'Fairy',
        normal: 'Normal',
        psychic: 'Psychic',
        ghost: 'Ghost',
        flying: 'Flying',
        poison: 'Poison',
        water: 'Water',
        ice: 'Ice',
        grass: 'Grass',
        electric: 'Electric',
        rock: 'Rock',
        dark: 'Dark',
        fighting: 'Fighting',
        ground: 'Ground',
        fire: 'Fire',
        dragon: 'Dragon',
        steel: 'Steel'
    };
    const typeImageNames = {
        fighting: 'fight'
    };
    const categoryLabels = {
        physical: 'Physical',
        special: 'Special',
        status: 'Status'
    };
    let activeFilter = 'all';
    let activePokemonSort = 'dex';

    if (totalStat && featuredStat) {
        const allMoveNames = new Set(data.featured.concat(data.tuning).map(function (item) {
            return item.move;
        }));
        totalStat.textContent = allMoveNames.size.toLocaleString();
        featuredStat.textContent = data.featured.length.toLocaleString();
    }
    if (pokemonStat) {
        pokemonStat.textContent = data.pokemon.length.toLocaleString();
    }

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[character];
        });
    }

    function normalized(value) {
        return String(value).toLowerCase();
    }

    function prettyMoveName(value) {
        return String(value)
            .toLowerCase()
            .replace(/(^|_)([a-z])/g, function (_, prefix, letter) {
                return prefix + letter.toUpperCase();
            })
            .replace(/_/g, ' ');
    }

    function searchableText(item) {
        return normalized([
            item.move,
            item.eyebrow || '',
            item.summary || '',
            (item.changes || []).join(' ')
        ].join(' '));
    }

    function matches(item, filter, query) {
        const hasTag = filter === 'all' || item.tags.indexOf(filter) !== -1;
        return hasTag && (!query || searchableText(item).indexOf(query) !== -1);
    }

    function tagsHtml(tags) {
        return tags.map(function (tag) {
            return '<span class="buff-tag buff-tag-' + escapeHtml(tag) + '">' +
                escapeHtml(tagLabels[tag] || tag) + '</span>';
        }).join('');
    }

    function changesHtml(changes) {
        return '<ul class="buff-change-list">' + changes.map(function (change) {
            return '<li>' + escapeHtml(change) + '</li>';
        }).join('') + '</ul>';
    }

    function pokemonLearnsetMoves(item) {
        return pokemonLearnsetBuffs[item.name] || [];
    }

    function pokemonChangeCount(item) {
        return (item.changes || []).length + pokemonLearnsetMoves(item).length;
    }

    function pokemonLearnsetHtml(item) {
        const moves = pokemonLearnsetMoves(item);
        if (!moves.length) return '';
        return '<div class="pokemon-buff-learnset">' +
            '<span class="pokemon-buff-learnset-label">Learnset buffs</span>' +
            '<ul class="pokemon-buff-learnset-list">' + moves.map(function (entry) {
                const parts = entry.split(':');
                const level = Number(parts.shift());
                const move = prettyMoveName(parts.join(':'));
                const timing = level === 0 ? 'Upon evolution' : 'Level ' + level;
                return '<li><span>' + escapeHtml(move) + '</span><small>' + escapeHtml(timing) + '</small></li>';
            }).join('') + '</ul>' +
            '</div>';
    }

    function pokemonDexValue(item) {
        return pokemonDexOrder[item.name] || Number.MAX_SAFE_INTEGER;
    }

    function pokemonRelevanceValue(item) {
        const tags = (item.tags || []).slice();
        if (pokemonLearnsetMoves(item).length && tags.indexOf('moves') === -1) tags.push('moves');
        const tagScore = tags.reduce(function (score, tag) {
            return score + (pokemonTagWeights[tag] || 1);
        }, 0);
        return tagScore + (pokemonChangeCount(item) * 2);
    }

    function comparePokemon(left, right) {
        if (activePokemonSort === 'dex') {
            return pokemonDexValue(left) - pokemonDexValue(right);
        }

        const leftValue = activePokemonSort === 'changes' ? pokemonChangeCount(left) : pokemonRelevanceValue(left);
        const rightValue = activePokemonSort === 'changes' ? pokemonChangeCount(right) : pokemonRelevanceValue(right);
        if (rightValue !== leftValue) return rightValue - leftValue;

        if (activePokemonSort === 'relevance') {
            const leftChanges = pokemonChangeCount(left);
            const rightChanges = pokemonChangeCount(right);
            if (rightChanges !== leftChanges) return rightChanges - leftChanges;
        }
        return pokemonDexValue(left) - pokemonDexValue(right);
    }

    function moveMetaHtml(move) {
        const meta = moveMeta[move];
        if (!meta) return '';
        const type = meta[0];
        const category = meta[1];
        const typeImage = typeImageNames[type] || type;
        return '<div class="buff-move-meta" aria-label="' + escapeHtml(typeLabels[type] + ', ' + categoryLabels[category]) + '">' +
            '<span class="buff-move-type"><img src="images/move-types/' + escapeHtml(typeImage) + '.png" alt="' + escapeHtml(typeLabels[type] + ' type') + '"><span>' + escapeHtml(typeLabels[type]) + '</span></span>' +
            '<span class="buff-move-category buff-category-' + escapeHtml(category) + '"><span class="buff-category-icon" aria-hidden="true"></span><span>' + escapeHtml(categoryLabels[category]) + '</span></span>' +
            '</div>';
    }

    function pokemonTypesHtml(types, label) {
        return '<div class="pokemon-buff-types" aria-label="' + escapeHtml(label) + '">' + types.map(function (type) {
            const typeImage = typeImageNames[type] || type;
            return '<span class="pokemon-buff-type"><img src="images/move-types/' + escapeHtml(typeImage) + '.png" alt="' + escapeHtml(typeLabels[type] + ' type') + '"><span>' + escapeHtml(typeLabels[type]) + '</span></span>';
        }).join('') + '</div>';
    }

    function pokemonCard(item) {
        const sprite = item.sprite ? '<img class="pokemon-buff-sprite" src="' + escapeHtml(item.sprite) + '" alt="' + escapeHtml(item.name) + '">' : '<span class="pokemon-buff-sprite-fallback" aria-hidden="true">✦</span>';
        const tags = (item.tags || []).slice();
        if (pokemonLearnsetMoves(item).length && tags.indexOf('moves') === -1) tags.push('moves');
        const typeChange = item.typesBefore && item.typesAfter ?
            '<div class="pokemon-buff-type-change">' +
                '<div><span class="pokemon-buff-type-label">Before</span>' + pokemonTypesHtml(item.typesBefore, 'Original typing') + '</div>' +
                '<span class="pokemon-buff-type-arrow" aria-hidden="true">→</span>' +
                '<div><span class="pokemon-buff-type-label">HLW</span>' + pokemonTypesHtml(item.typesAfter, "Hoenn's Last Wish typing") + '</div>' +
            '</div>' : '';
        return '<article class="pokemon-buff-card">' +
            '<div class="pokemon-buff-card-top">' + sprite + '<div><h3>' + escapeHtml(item.name) + '</h3></div><span class="buff-card-mark" aria-hidden="true">✦</span></div>' +
            typeChange +
            '<div class="buff-tags">' + tagsHtml(tags) + '</div>' +
            pokemonLearnsetHtml(item) +
            changesHtml(item.changes) +
            '</article>';
    }

    function renderCard(item, featured) {
        const eyebrow = item.eyebrow || 'Move rebalance';
        return '<article class="buff-card' + (featured ? ' buff-card-featured' : '') + '">' +
            '<div class="buff-card-heading">' +
                '<div><p class="buff-card-eyebrow">' + escapeHtml(eyebrow) + '</p>' +
                '<h3 class="buff-move-title buff-type-' + escapeHtml((moveMeta[item.move] || ['normal'])[0]) + '">' + escapeHtml(item.move) + '</h3></div>' +
                '<span class="buff-card-mark" aria-hidden="true">✦</span>' +
            '</div>' +
            moveMetaHtml(item.move) +
            '<div class="buff-tags">' + tagsHtml(item.tags) + '</div>' +
            (item.summary ? '<p class="buff-card-summary">' + escapeHtml(item.summary) + '</p>' : '') +
            changesHtml(item.changes) +
            '</article>';
    }

    function render() {
        const query = normalized(searchInput.value.trim());
        const featuredItems = data.featured.filter(function (item) {
            return matches(item, activeFilter, query);
        });
        const tuningItems = data.tuning.filter(function (item) {
            return matches(item, activeFilter, query);
        });
        featuredGrid.innerHTML = featuredItems.map(function (item) {
            return renderCard(item, true);
        }).join('');
        tuningGrid.innerHTML = tuningItems.map(function (item) {
            return renderCard(item, false);
        }).join('');
        pokemonGrid.innerHTML = data.pokemon.slice().sort(comparePokemon).map(pokemonCard).join('');

        featuredGrid.parentElement.hidden = featuredItems.length === 0;
        tuningGrid.parentElement.hidden = tuningItems.length === 0;

        const visibleCount = featuredItems.length + tuningItems.length;
        resultCount.textContent = visibleCount.toLocaleString() + ' changes shown';
        emptyState.hidden = visibleCount !== 0;
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            activeFilter = button.dataset.buffFilter;
            filterButtons.forEach(function (otherButton) {
                const isActive = otherButton === button;
                otherButton.classList.toggle('active', isActive);
                otherButton.setAttribute('aria-pressed', String(isActive));
            });
            render();
        });
    });

    pokemonSortButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            activePokemonSort = button.dataset.pokemonSort;
            pokemonSortButtons.forEach(function (otherButton) {
                const isActive = otherButton === button;
                otherButton.classList.toggle('active', isActive);
                otherButton.setAttribute('aria-pressed', String(isActive));
            });
            render();
        });
    });

    searchInput.addEventListener('input', render);
    render();

    function showPanel(panelId, updateHash) {
        panelElements.forEach(function (panel) {
            panel.hidden = panel.dataset.buffsPanel !== panelId;
        });
        panelLinks.forEach(function (link) {
            const isActive = link.dataset.buffsPanelLink === panelId;
            link.classList.toggle('active', isActive);
            link.setAttribute('aria-current', isActive ? 'page' : 'false');
        });
        if (updateHash) {
            history.replaceState(null, '', '#' + panelId);
        }
    }

    panelLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            showPanel(link.dataset.buffsPanelLink, true);
        });
    });

    const requestedPanel = window.location.hash.slice(1);
    showPanel(requestedPanel === 'pokemon-buffs' || requestedPanel === 'move-buffs' ? requestedPanel : '', false);
    window.addEventListener('hashchange', function () {
        const panel = window.location.hash.slice(1);
        showPanel(panel === 'pokemon-buffs' || panel === 'move-buffs' ? panel : '', false);
    });
}());
