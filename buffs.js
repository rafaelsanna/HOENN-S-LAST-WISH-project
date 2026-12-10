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
        Butterfree: ['1:STRUGGLE_BUG', '38:PSYCHIC', '55:SPORE'],
        Raichu: ['30:NASTY_PLOT', '50:THUNDER'],
        Sandslash: ['0:SPIKES'],
        Golduck: ['1:RAIN_DANCE', '23:PSYBEAM', '25:DAZZLING_GLEAM', '33:CALM_MIND', '34:PSYCHIC', '38:FLIP_TURN', '42:PLAY_ROUGH', '47:NASTY_PLOT', '50:FOCUS_BLAST', '55:FUTURE_SIGHT', '60:STORED_POWER'],
        Victreebel: ['50:POWER_WHIP'],
        Kingler: ['45:HAMMER_ARM'],
        Rapidash: ['52:MEGAHORN'],
        Scyther: ['34:BUG_BITE'],
        Noctowl: ['45:SKY_ATTACK', '50:PSYCHIC', '60:HURRICANE'],
        Sunflora: ['0:FIRE_SPIN', '34:MYSTICAL_FIRE', '49:WEATHER_BALL', '60:OVERHEAT'],
        Ampharos: ['58:ZAP_CANNON'],
        Sudowoodo: ['45:WOOD_HAMMER', '50:HAMMER_ARM', '50:HEAD_SMASH', '60:STONE_EDGE'],
        Houndoom: ['52:NASTY_PLOT'],
        Manectric: ['44:THUNDERBOLT'],
        Altaria: ['18:COVET', '51:PLAY_ROUGH'],
        Zangoose: ['3:BITE', '10:MUD_SHOT', '20:DIG', '24:FOUL_PLAY', '25:BULLDOZE', '27:NIGHT_SLASH', '30:COUNTER', '30:KNOCK_OFF', '35:BELLY_DRUM', '38:CRUNCH', '45:SUCKER_PUNCH', '55:FINAL_GAMBIT', '55:EARTHQUAKE'],
        Absol: ['1:ME_FIRST', '1:FEINT', '1:MIST', '1:FAIRY_WIND', '17:PURSUIT', '22:HONE_CLAWS', '24:DAZZLING_GLEAM', '27:PSYCHO_CUT', '32:AERIAL_ACE', '34:WILL_O_WISP', '36:MOONBLAST', '45:PLAY_ROUGH', '69:MOONLIGHT'],
        Ariados: ['0:FELL_STINGER', '33:TOXIC_SPIKES', '39:SWORDS_DANCE', '41:ZEN_HEADBUTT', '43:HORN_LEECH', '62:LUNGE', '65:FIRST_IMPRESSION', '70:MEGAHORN'],
        Ledian: ['0:MACH_PUNCH', '1:STRUGGLE_BUG', '8:KARATE_CHOP', '15:BUG_BITE', '24:DRAIN_PUNCH', '31:U_TURN', '36:BRICK_BREAK', '38:FACADE', '42:ACROBATICS', '55:CLOSE_COMBAT', '65:FIRST_IMPRESSION'],
        Aggron: ['22:BULLDOZE', '31:MAGNITUDE', '62:EARTHQUAKE', '82:FISSURE'],
        Lunatone: ['35:MOONBLAST'],
        Solrock: ['55:FLARE_BLITZ'],
        Tropius: ['60:LEAF_STORM'],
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
