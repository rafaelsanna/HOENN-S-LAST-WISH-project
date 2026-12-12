// Interactions for the Buffs page.
(function () {
    'use strict';

    const data = window.HLW_BUFFS;
    if (!data) return;

    const featuredGrid = document.getElementById('buff-featured-grid');
    const tuningGrid = document.getElementById('buff-tuning-grid');
    const pokemonGrid = document.getElementById('pokemon-buff-grid');
    const abilityGrid = document.getElementById('ability-buff-grid');
    const emptyState = document.getElementById('buffs-empty');
    const abilityEmptyState = document.getElementById('abilities-empty');
    const searchInput = document.getElementById('buff-search');
    const abilitySearchInput = document.getElementById('ability-search');
    const resultCount = document.getElementById('buff-result-count');
    const abilityResultCount = document.getElementById('ability-result-count');
    const totalStat = document.getElementById('buff-stat-total');
    const featuredStat = document.getElementById('buff-stat-featured');
    const pokemonStat = document.getElementById('buff-stat-pokemon');
    const filterButtons = Array.from(document.querySelectorAll('[data-buff-filter]'));
    const abilityFilterButtons = Array.from(document.querySelectorAll('[data-ability-filter]'));
    const pokemonSortButtons = Array.from(document.querySelectorAll('[data-pokemon-sort]'));
    const panelLinks = Array.from(document.querySelectorAll('[data-buffs-panel-link]'));
    const panelElements = Array.from(document.querySelectorAll('[data-buffs-panel]'));
    if (!featuredGrid || !tuningGrid || !pokemonGrid || !abilityGrid || !emptyState || !abilityEmptyState || !searchInput || !abilitySearchInput || !resultCount || !abilityResultCount) return;

    const tagLabels = {
        rework: 'Rework',
        power: 'Power',
        accuracy: 'Accuracy',
        type: 'Type',
        pp: 'PP',
        stats: 'Stats',
        moves: 'Moves',
        ability: 'Ability',
        buff: 'Buff',
        nerf: 'Nerf',
        global: 'Global',
        pokemon: 'Pokémon'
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
        Electabuzz: 125,
        Magmar: 126,
        Electivire: 125.1,
        Magmortar: 126.1,
        Vaporeon: 134.0,
        Jolteon: 134.1,
        Hypno: 97,
        Noctowl: 164,
        Flareon: 134.2,
        Espeon: 134.3,
        Umbreon: 134.4,
        Donphan: 232,
        Leafeon: 134.5,
        Glaceon: 134.6,
        Sylveon: 134.7,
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
        Dusclops: 356,
        Absol: 359,
        Glalie: 362,
        // Keep cross-generation evolutions beside their original families.
        Dusknoir: 356.1,
        Froslass: 362.1,
        Lickilicky: 108.1,
        Ambipom: 190.1,
        Misdreavus: 200,
        Mismagius: 200.1,
        Murkrow: 198,
        Honchkrow: 198.1,
        Lileep: 345,
        Cradily: 346,
        Barboach: 339,
        Whiscash: 340,
        Plusle: 311,
        Minun: 312,
        Lanturn: 171,
        Golem: 76,
        Xatu: 178,
    };
    const pokemonLearnsetBuffs = {
        Butterfree: ['1:STRUGGLE_BUG', '38:PSYCHIC', '55:SPORE'],
        Beedrill: ['55:FIRST_IMPRESSION'],
        Fearow: ['50:DOUBLE_EDGE', '60:BRAVE_BIRD'],
        Arbok: ['24:POISON_FANG', '46:PSYCHIC_FANGS', '53:JAW_LOCK'],
        Raichu: ['30:NASTY_PLOT', '50:THUNDER'],
        Sandslash: ['0:SPIKES'],
        Parasect: ['29:LEECH_LIFE', '33:LEECH_SEED', '44:SEED_BOMB', '55:STRENGTH_SAP'],
        Golduck: ['34:PSYCHIC', '38:FLIP_TURN', '47:NASTY_PLOT', '50:FOCUS_BLAST'],
        Victreebel: ['35:SNAP_TRAP', '42:SLUDGE_BOMB', '46:STRENGTH_SAP', '55:SLUDGE_WAVE'],
        Kingler: ['24:AQUA_JET', '45:HAMMER_ARM', '51:LIQUIDATION', '57:CLOSE_COMBAT'],
        Rapidash: ['40:TEMPER_FLARE', '45:HIGH_HORSEPOWER', '52:MEGAHORN', '60:JUMP_KICK'],
        "Farfetch'd": ['63:SACRED_SWORD', '70:CEASELESS_EDGE'],
        Dewgong: ['33:SCALD', '39:FREEZE_DRY', '43:SLACK_OFF', '45:AURORA_VEIL'],
        Hypno: ['35:PSYCHIC_NOISE', '45:CALM_MIND', '60:DAZZLING_GLEAM', '70:EXPANDING_FORCE'],
        Kangaskhan: ['42:BODY_SLAM', '58:HAMMER_ARM', '65:DOUBLE_EDGE'],
        Seaking: ['20:AQUA_JET', '37:DRILL_RUN', '44:SWORDS_DANCE', '48:LIQUIDATION'],
        Scyther: ['34:BUG_BITE', '50:DUAL_WINGBEAT', '60:LUNGE'],
        Flareon: ['25:FLAME_CHARGE', '40:TEMPER_FLARE', '60:PLAY_ROUGH', '65:MORNING_SUN'],
        Vaporeon: ['45:SCALD', '48:FLIP_TURN', '60:WISH', '65:CALM_MIND'],
        Jolteon: ['34:CHARGE_BEAM', '38:VOLT_SWITCH', '48:HYPER_VOICE', '60:RISING_VOLTAGE'],
        Espeon: ['45:PSYCHIC_NOISE', '60:WISH', '65:CALM_MIND', '70:STORED_POWER'],
        Umbreon: ['45:FOUL_PLAY', '52:PARTING_SHOT', '58:YAWN', '60:WISH'],
        Leafeon: ['38:SEED_BOMB', '52:GRASSY_GLIDE', '65:SWORDS_DANCE', '70:SOLAR_BLADE'],
        Sylveon: ['45:HYPER_VOICE', '52:HEAL_BELL', '60:WISH', '65:CALM_MIND'],
        Glaceon: ['48:AURORA_VEIL', '60:WISH', '65:CALM_MIND', '70:SHEER_COLD'],
        Noctowl: ['35:DARK_PULSE', '40:PARTING_SHOT', '55:FOUL_PLAY', '65:NASTY_PLOT'],
        Sunflora: ['0:FIRE_SPIN', '34:MYSTICAL_FIRE', '49:WEATHER_BALL', '60:OVERHEAT'],
        Ampharos: ['51:DAZZLING_GLEAM', '65:PARABOLIC_CHARGE', '70:RISING_VOLTAGE', '80:TAIL_GLOW'],
        Wailord: ['35:SCALD', '46:BODY_PRESS', '60:SLACK_OFF', '65:WAVE_CRASH'],
        Sudowoodo: ['45:WOOD_HAMMER', '50:HAMMER_ARM', '50:HEAD_SMASH', '60:STONE_EDGE'],
        Houndoom: ['43:SCORCHING_SANDS', '48:DARK_PULSE', '52:NASTY_PLOT', '72:OVERHEAT'],
        Manectric: ['0:VOLT_SWITCH', '18:ELECTROWEB', '28:SNARL', '70:RISING_VOLTAGE'],
        Volbeat: ['17:ELECTROWEB', '45:DISCHARGE', '60:RISING_VOLTAGE', '75:TAIL_GLOW'],
        Illumise: ['17:DRAINING_KISS', '45:DAZZLING_GLEAM', '60:MOONBLAST', '75:QUIVER_DANCE'],
        Grumpig: ['39:PSYCHIC_NOISE', '49:CALM_MIND', '56:ALLURING_VOICE', '70:EXPANDING_FORCE'],
        Spinda: ['33:FOLLOW_ME', '44:BATON_PASS', '58:WISH', '65:SUPERPOWER'],
        Altaria: ['30:HEAL_BELL', '35:ROOST', '60:HYPER_VOICE', '75:DRAGON_DANCE'],
        Zangoose: ['22:FAKE_OUT', '60:DOUBLE_EDGE', '65:FACADE', '70:SWORDS_DANCE'],
        Absol: ['27:PSYCHO_CUT', '34:WILL_O_WISP', '36:MOONBLAST', '45:PLAY_ROUGH'],
        Ariados: ['33:TOXIC_SPIKES', '39:SWORDS_DANCE', '65:FIRST_IMPRESSION', '70:MEGAHORN'],
        Ledian: ['24:DRAIN_PUNCH', '31:U_TURN', '55:CLOSE_COMBAT', '65:FIRST_IMPRESSION'],
        Aggron: ['60:BODY_PRESS', '68:HEAD_SMASH', '85:HARD_PRESS'],
        Lunatone: ['38:TRICK_ROOM', '56:STORED_POWER', '60:HEALING_WISH', '70:METEOR_BEAM'],
        Solrock: ['38:SUNNY_DAY', '44:WILL_O_WISP', '52:SOLAR_BLADE', '70:HEAD_SMASH'],
        Claydol: ['53:PSYCHIC_NOISE', '55:SHORE_UP', '70:CALM_MIND', '75:STORED_POWER'],
        Armaldo: ['18:AQUA_JET', '45:WIDE_GUARD', '65:WAVE_CRASH', '75:HEAD_SMASH'],
        Banette: ['44:BODY_SLAM', '51:RETALIATE', '66:DOUBLE_EDGE'],
        Tropius: ['60:LEAF_STORM'],
        Glalie: ['44:BODY_SLAM', '48:HYPER_VOICE', '60:DOUBLE_EDGE', '75:EXPLOSION'],
        Froslass: ['40:AURORA_VEIL', '50:FREEZE_DRY', '54:NASTY_PLOT', '58:MOONBLAST'],
        Lickilicky: ['38:STOCKPILE', '62:AMNESIA', '65:WORK_UP', '75:COIL'],
        Ambipom: ['20:ARM_THRUST', '34:BULLET_SEED', '40:ROCK_BLAST', '44:TAIL_SLAP'],
        Misdreavus: ['12:DISABLE', '30:SNATCH', '48:ALLURING_VOICE', '65:MOONBLAST'],
        Mismagius: ['12:DISABLE', '34:SNATCH', '52:ALLURING_VOICE', '69:MOONBLAST'],
        Murkrow: ['28:TAILWIND', '30:PARTING_SHOT'],
        Honchkrow: ['28:TAILWIND', '30:PARTING_SHOT', '50:KNOCK_OFF', '58:THROAT_CHOP'],
        Lileep: ['10:INFESTATION', '22:ACID_SPRAY', '26:SYNTHESIS', '34:POWER_GEM'],
        Cradily: ['22:ACID_SPRAY', '34:POWER_GEM', '58:STRENGTH_SAP', '62:BODY_PRESS'],
        Barboach: ['7:ACID_ARMOR', '16:AQUA_JET', '28:YAWN', '35:STOCKPILE'],
        Whiscash: ['1:ACID_ARMOR', '18:AMNESIA', '55:WORK_UP', '60:BODY_PRESS'],
        Plusle: ['28:PARABOLIC_CHARGE', '45:DAZZLING_GLEAM', '55:RISING_VOLTAGE', '58:MAGNET_RISE'],
        Minun: ['28:EERIE_IMPULSE', '30:FOLLOW_ME', '45:LIFE_DEW', '55:HEAL_PULSE'],
        Lanturn: ['48:PARABOLIC_CHARGE', '54:HYDRO_PUMP', '58:LIFE_DEW', '70:ZAP_CANNON'],
        Golem: ['70:HEAD_SMASH'],
        Xatu: ['52:KNOCK_OFF', '58:PSYCHIC_FANGS', '65:SHADOW_CLAW', '70:BRAVE_BIRD'],
        Dusclops: ['35:PAIN_SPLIT', '50:TRICK_ROOM', '60:PERISH_SONG', '65:BODY_PRESS'],
        Dusknoir: ['0:FOCUS_PUNCH', '46:DRAIN_PUNCH', '52:SUCKER_PUNCH', '65:POLTERGEIST'],
        Dudunsparce: ['26:SPIKES', '34:AIR_SLASH', '38:SCORCHING_SANDS', '46:EARTH_POWER'],
        Octillery: ['33:DARK_PULSE', '39:FLASH_CANNON', '51:DRAGON_PULSE', '60:SNIPE_SHOT'],
        Delibird: ['22:FAKE_OUT', '52:CHILLY_RECEPTION', '55:TRIPLE_AXEL', '60:BRAVE_BIRD'],
        Mantine: ['30:FLIP_TURN', '38:SCALD', '46:HAZE', '65:HURRICANE'],
        Exploud: ['42:PARTING_SHOT', '49:PSYCHIC_NOISE', '58:OVERDRIVE', '67:ALLURING_VOICE'],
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
    let activeAbilityFilter = 'all';
    let activePokemonSort = 'dex';

    const abilityItems = data.abilities || [];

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
            item.name || '',
            item.affected || '',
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
        return (pokemonLearnsetBuffs[item.name] || []).filter(function (entry) {
            return Number(entry.split(':')[0]) !== 1 || item.includeLevelOneBuffs === true;
        });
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
        if (move === 'Hidden Power') {
            return '<div class="buff-move-meta" aria-label="IV-based type, adaptive Physical or Special category">' +
                '<span class="buff-move-type"><span>IV-based type</span></span>' +
                '<span class="buff-move-category"><span>Physical / Special</span></span>' +
                '</div>';
        }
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
            (item.designNote ? '<p class="buff-card-summary"><strong>Design note:</strong> ' + escapeHtml(item.designNote) + '</p>' : '') +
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

    function renderAbilityCard(item) {
        const kind = item.kind || 'rework';
        const affected = item.affected ?
            '<p class="ability-card-affected"><span>Affected:</span> ' + escapeHtml(item.affected) + '</p>' : '';
        return '<article class="buff-card ability-card ability-card-' + escapeHtml(kind) + '">' +
            '<div class="buff-card-heading">' +
                '<div><p class="buff-card-eyebrow">' + escapeHtml(item.eyebrow || 'Ability change') + '</p>' +
                '<h3 class="ability-title ability-title-' + escapeHtml(kind) + '">' + escapeHtml(item.name) + '</h3></div>' +
                '<span class="buff-card-mark" aria-hidden="true">✦</span>' +
            '</div>' +
            affected +
            '<div class="buff-tags">' + tagsHtml(item.tags || [kind]) + '</div>' +
            (item.summary ? '<p class="buff-card-summary">' + escapeHtml(item.summary) + '</p>' : '') +
            changesHtml(item.changes || []) +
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

        const abilityQuery = normalized(abilitySearchInput.value.trim());
        const visibleAbilities = abilityItems.filter(function (item) {
            return matches(item, activeAbilityFilter, abilityQuery);
        });
        abilityGrid.innerHTML = visibleAbilities.map(renderAbilityCard).join('');
        abilityResultCount.textContent = visibleAbilities.length.toLocaleString() + ' changes shown';
        abilityEmptyState.hidden = visibleAbilities.length !== 0;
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

    abilityFilterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            activeAbilityFilter = button.dataset.abilityFilter;
            abilityFilterButtons.forEach(function (otherButton) {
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
    abilitySearchInput.addEventListener('input', render);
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
    const validPanels = ['pokemon-buffs', 'move-buffs', 'ability-buffs'];
    showPanel(validPanels.indexOf(requestedPanel) !== -1 ? requestedPanel : '', false);
    window.addEventListener('hashchange', function () {
        const panel = window.location.hash.slice(1);
        showPanel(validPanels.indexOf(panel) !== -1 ? panel : '', false);
    });
}());
