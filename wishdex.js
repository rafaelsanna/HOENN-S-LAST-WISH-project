// One profile layout for Wish Forms, buffed Pokémon and the rest of the HLW roster.
window.renderDexProfile = function (pokemon, pokemonByName) {
    'use strict';

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
        });
    }

    function evolutionTargetHtml(target) {
        const targetPokemon = pokemonByName.get(target);
        if (!targetPokemon) return escapeHtml(target);
        return '<button type="button" class="evolution-link" data-pokemon="' +
            escapeHtml(targetPokemon.name) + '">' + escapeHtml(target) + '</button>';
    }

    function moveHtml(move) {
        const type = window.WISHDEX_SETS?.moves[move]?.[0] ??
            (['Frustration', 'Return', 'Secret Power'].includes(move) ? 'normal' : null);
        if (!type) return escapeHtml(move);
        if (move === 'Hidden Power') {
            return '<span class="type-name" data-type="variable" title="Type depends on IVs">' +
                '<span class="variable-type" aria-label="Variable type">VAR</span>Hidden Power</span>';
        }
        const icon = type === 'fighting' ? 'fight' : type;
        const hint = move === 'Weather Ball' ? 'Normal outside weather. Type changes with the weather.' : type;
        return '<span class="type-name" data-type="' + escapeHtml(type) + '">' +
            '<img src="images/move-types/' + escapeHtml(icon) + '.png" alt="' + escapeHtml(type) +
            '" title="' + escapeHtml(hint) + '" width="32" height="16">' + escapeHtml(move) + '</span>';
    }

    function machinesHtml() {
        const data = window.HLW_MACHINES;
        const learned = data?.byName[pokemon.name];
        if (!learned) return '';

        function group(prefix, names, offset) {
            const indices = learned.filter(i => i >= offset && i < offset + names.length);
            const items = indices.map(i => {
                const number = String(i - offset + 1).padStart(2, '0');
                return '<li class="move-item"><span class="move-level">' + prefix + number +
                    '</span>' + moveHtml(names[i - offset]) + '</li>';
            }).join('');
            return '<h4>' + prefix + 's (' + indices.length + ')</h4>' +
                (items ? '<ul class="moveset-grid">' + items + '</ul>' : '<p>None</p>');
        }

        const content = learned.length
            ? group('TM', data.tms, 0) + group('HM', data.hms, data.tms.length)
            : '<p>This Pokémon cannot learn any TMs or HMs.</p>';
        return '<details class="dex-machines"><summary>TMs &amp; HMs</summary>' +
            content + '</details>';
    }

    function buffsHtml(buff) {
        if (!buff) return '';
        const changes = [...buff.changes];
        if (buff.typesBefore) {
            const types = list => list.map(t => t[0].toUpperCase() + t.slice(1)).join(' / ');
            changes.unshift(['Type', types(buff.typesBefore), types(buff.typesAfter)]);
        }
        const rows = changes.map(([label, first, second]) => {
            const oldValue = second ? '<span class="previous">' + escapeHtml(first) + ' → </span>' : '';
            return '<div><dt>' + escapeHtml(label) + '</dt><dd>' + oldValue +
                '<strong>' + escapeHtml(second || first) + '</strong></dd></div>';
        }).join('');
        const moves = (buff.moves || []).map(([level, move]) =>
            '<li>' + moveHtml(move) + '<small>' + (level ? 'Lv. ' + level : 'On evolution') + '</small></li>'
        ).join('');
        return '<section class="pokemon-moveset buff-summary"><h3>HLW Buffs</h3>' +
            (buff.summary ? '<p>' + escapeHtml(buff.summary) + '</p>' : '') +
            (rows ? '<dl class="change-list">' + rows + '</dl>' : '') +
            (buff.details || []).map(line => '<p>' + escapeHtml(line) + '</p>').join('') +
            (moves ? '<h4>New and updated moves</h4><ul class="learnset">' + moves + '</ul>' : '') +
            '</section>';
    }

    function recommendedSetHtml(pokemon) {
        const recommendations = window.WISHDEX_SETS;
        const set = recommendations?.sets[pokemon.name];
        if (!set) return '';

        const moves = set.map(function (move) {
            const sourceHint = recommendations.moves[move]?.[1];
            const learned = pokemon.moveset.find(entry => entry.move === move);
            const machine = /^(TM|HM)(\d+)$/.exec(sourceHint || '');
            const data = window.HLW_MACHINES;
            const machineIndex = machine && data
                ? Number(machine[2]) - 1 + (machine[1] === 'HM' ? data.tms.length : 0)
                : -1;
            const compatible = machineIndex < 0 || data.byName[pokemon.name]?.includes(machineIndex);
            const source = learned ? (learned.level === 0 ? 'On evolution' : 'Lv. ' + learned.level)
                : compatible ? sourceHint : null;
            return '<li title="' + escapeHtml(source || 'Recommended move') + '">' + moveHtml(move) + '</li>';
        }).join('');
        return '<section class="pokemon-moveset"><h3>Recommended Set</h3>' +
            '<ul class="recommended-moves">' + moves + '</ul></section>';
    }

    const baseStats = [
        ['hp', 'HP'], ['attack', 'Attack'], ['defense', 'Defense'],
        ['spAttack', 'Sp. Attack'], ['spDefense', 'Sp. Defense'], ['speed', 'Speed']
    ];

    const statHtml = baseStats.map(function ([key, label], index) {
        const value = pokemon.stats[index];
        const percentage = Math.max(0, Math.min(255, Number(value))) / 255 * 100;
        return '<div class="stat" data-stat="' + key + '"><span class="stat-name">' + label + '</span>' +
            '<span class="stat-value">' + escapeHtml(value) + '</span>' +
            '<div class="stat-bar" aria-hidden="true"><div class="stat-fill" style="width: ' +
            percentage + '%;"></div></div></div>';
    }).join('');
    const evolutionHtml = pokemon.evolutions.length
        ? pokemon.evolutions.map(function (evolution) {
            return '<p>' + escapeHtml(evolution.method) + ' → ' + evolutionTargetHtml(evolution.target) + '</p>';
        }).join('')
        : '<p>Fully evolved</p>';
    const movesHtml = pokemon.moveset.map(function (move) {
        const level = move.level === 0 ? 'On evolution' : 'Lv. ' + move.level;
        return '<div class="move-item"><span class="move-level">' + escapeHtml(level) +
            '</span>' + moveHtml(move.move) + '</div>';
    }).join('');
    const typesHtml = pokemon.types.map(function (type) {
        return '<span class="type type-' + escapeHtml(type.toLowerCase()) + '">' + escapeHtml(type) + '</span>';
    }).join('');
    const shinyHtml = pokemon.shinySprite || pokemon.shinyTile != null
        ? '<button type="button" class="shiny-toggle" id="shiny-toggle-btn" ' +
          'aria-label="Show shiny form" aria-pressed="false" title="Show shiny form">' +
          '<span aria-hidden="true">✦</span></button>'
        : '';
    const artists = Array.isArray(pokemon.spriteArtists) && pokemon.spriteArtists.length
        ? pokemon.spriteArtists.join(' / ')
        : 'Rafael Sanna';
    return '<div class="pokemon-info-card">' +
        '<div class="pokemon-info-header"><div class="pokemon-sprite-column"><div class="pokemon-sprite-large">' +
        shinyHtml + '</div>' +
        (pokemon.wish ? '<p class="sprite-credit">Sprite by: ' + escapeHtml(artists) + '</p>' : '') + '</div>' +
        '<div class="pokemon-title"><div class="dex-name-row"><h2 id="modal-pokemon-name">' +
        escapeHtml(pokemon.name) + '</h2><span class="dex-number">#' + String(pokemon.number).padStart(3, '0') +
        '</span></div>' +
        '<div class="dex-abilities"><h3>Abilities</h3><p>' + escapeHtml(pokemon.abilities.join(', ')) + '</p></div>' +
        '<p class="species">' + escapeHtml(pokemon.species) + '</p><div class="types">' + typesHtml + '</div></div></div>' +
        '<div class="pokemon-description"><h3>Description</h3><p>' + escapeHtml(pokemon.description) + '</p></div>' +
        '<div class="pokemon-stats"><h3>Base Stats <small>Total ' + pokemon.total + '</small></h3><div class="stats-grid">' + statHtml + '</div></div>' +
        buffsHtml(pokemon.buff) +
        '<div class="pokemon-moveset"><h3>Level-up Learnset</h3><div class="moveset-grid">' + movesHtml + '</div></div>' +
        machinesHtml() +
        recommendedSetHtml(pokemon) +
        '<div class="pokemon-details">' +
        '<div class="detail-item"><h4>Height</h4><p>' + escapeHtml(pokemon.height) + '</p></div>' +
        '<div class="detail-item"><h4>Weight</h4><p>' + escapeHtml(pokemon.weight) + '</p></div>' +
        '<div class="detail-item"><h4>Evolution</h4>' + evolutionHtml + '</div></div></div>';
};
