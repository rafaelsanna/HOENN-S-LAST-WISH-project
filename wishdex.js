// WishDex interactions are independent of the shared navigation/slideshow.
(function () {
    'use strict';

    function initWishDex() {
        const modal = document.getElementById('pokemon-modal');
        const modalBody = document.getElementById('modal-body');
        const closeButton = document.querySelector('.close-modal');
        const previousButton = document.querySelector('.modal-nav-previous');
        const nextButton = document.querySelector('.modal-nav-next');
        if (!modal || !modalBody || !closeButton || !previousButton || !nextButton || !Array.isArray(window.WISHDEX_DATA)) return;

        // Hidden records have no profiles and can never open a dialog.
        const visiblePokemon = window.WISHDEX_DATA.filter(function (pokemon) { return !pokemon.hidden; });
        const pokemonById = new Map(visiblePokemon
            .map(function (pokemon) { return [String(pokemon.id), pokemon]; }));
        const pokemonByName = new Map(visiblePokemon.map(function (pokemon) { return [pokemon.name, pokemon]; }));
        let previousFocus = null;
        let previousOverflow = '';
        let isOpen = false;
        let currentPokemonIndex = -1;

        function escapeHtml(value) {
            return String(value).replace(/[&<>"']/g, function (character) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
            });
        }

        function evolutionTargetHtml(target) {
            const targetPokemon = pokemonByName.get(target);
            if (!targetPokemon) return escapeHtml(target);
            return '<button type="button" class="evolution-link" data-pokemon-id="' +
                escapeHtml(targetPokemon.id) + '">' + escapeHtml(target) + '</button>';
        }

        function updateNavigation() {
            const atStart = currentPokemonIndex <= 0;
            const atEnd = currentPokemonIndex === visiblePokemon.length - 1;
            previousButton.disabled = atStart;
            nextButton.disabled = atEnd;
            previousButton.setAttribute('aria-label', atStart ? 'No previous Pokémon' : 'Previous Pokémon');
            nextButton.setAttribute('aria-label', atEnd ? 'No next Pokémon' : 'Next Pokémon');
        }

        function recommendedSetHtml(pokemon) {
            const recommendations = window.WISHDEX_SETS;
            const set = recommendations?.sets[pokemon.name];
            if (!set) return '';

            const moves = set.map(function (move) {
                const [type, sourceHint] = recommendations.moves[move];
                const icon = type === 'fighting' ? 'fight' : type;
                const learned = pokemon.moveset.find(entry => entry.move === move);
                const source = learned ? (learned.level === 0 ? 'On evolution' : 'Lv. ' + learned.level)
                    : sourceHint;
                return '<li class="type-name" data-type="' + escapeHtml(type) + '" title="' + escapeHtml(source) + '">' +
                    '<img src="images/move-types/' + escapeHtml(icon) + '.png" alt="' + escapeHtml(type) +
                    '" width="32" height="16">' + escapeHtml(move) + '</li>';
            }).join('');
            return '<section class="pokemon-moveset"><h3>Recommended Set</h3>' +
                '<ul class="recommended-moves">' + moves + '</ul></section>';
        }

        const baseStats = [
            ['hp', 'HP'], ['attack', 'Attack'], ['defense', 'Defense'],
            ['spAttack', 'Sp. Attack'], ['spDefense', 'Sp. Defense'], ['speed', 'Speed']
        ];

        function renderPokemon(pokemon) {
            const statHtml = baseStats.map(function ([key, label]) {
                const value = pokemon[key];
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
                    '</span><span class="move-name">' + escapeHtml(move.move) + '</span></div>';
            }).join('');
            const typesHtml = pokemon.types.map(function (type) {
                return '<span class="type type-' + escapeHtml(type.toLowerCase()) + '">' + escapeHtml(type) + '</span>';
            }).join('');
            const shinyHtml = pokemon.shinySprite
                ? '<button type="button" class="shiny-toggle" id="shiny-toggle-btn" ' +
                  'aria-label="Show shiny form" aria-pressed="false" title="Show shiny form">' +
                  '<span aria-hidden="true">✦</span></button>'
                : '';
            const artists = Array.isArray(pokemon.spriteArtists) && pokemon.spriteArtists.length
                ? pokemon.spriteArtists.join(' / ')
                : 'Rafael Sanna';
            return '<div class="pokemon-info-card">' +
                '<div class="pokemon-info-header"><div class="pokemon-sprite-column"><div class="pokemon-sprite-large">' +
                '<img id="modal-sprite" src="' + escapeHtml(pokemon.sprite) + '" alt="' +
                escapeHtml(pokemon.name) + '" width="64" height="64">' + shinyHtml +
                '</div><p class="sprite-credit">Sprite by: ' + escapeHtml(artists) + '</p></div>' +
                '<div class="pokemon-title"><h2 id="modal-pokemon-name">' + escapeHtml(pokemon.name) + '</h2>' +
                '<p class="species">' + escapeHtml(pokemon.species) + '</p><div class="types">' + typesHtml + '</div></div></div>' +
                '<div class="pokemon-description"><h3>Description</h3><p>' + escapeHtml(pokemon.description) + '</p></div>' +
                '<div class="pokemon-stats"><h3>Base Stats</h3><div class="stats-grid">' + statHtml + '</div></div>' +
                '<div class="pokemon-moveset"><h3>Level-up Learnset</h3><div class="moveset-grid">' + movesHtml + '</div></div>' +
                recommendedSetHtml(pokemon) +
                '<div class="pokemon-details">' +
                '<div class="detail-item"><h4>Height</h4><p>' + escapeHtml(pokemon.height) + '</p></div>' +
                '<div class="detail-item"><h4>Weight</h4><p>' + escapeHtml(pokemon.weight) + '</p></div>' +
                '<div class="detail-item"><h4>Abilities</h4><p>' + escapeHtml(pokemon.abilities.join(', ')) + '</p></div>' +
                '<div class="detail-item"><h4>Evolution</h4>' + evolutionHtml + '</div></div></div>';
        }

        function openModal(id, card) {
            const pokemon = pokemonById.get(String(id));
            if (!pokemon) return;
            currentPokemonIndex = visiblePokemon.indexOf(pokemon);
            if (!isOpen) {
                previousFocus = card || document.activeElement;
                previousOverflow = document.body.style.overflow;
            }
            modalBody.innerHTML = renderPokemon(pokemon);
            modal.style.display = 'flex';
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            isOpen = true;
            updateNavigation();
            modal.querySelector('.modal-content').scrollTop = 0;
            closeButton.focus();

            const shinyButton = document.getElementById('shiny-toggle-btn');
            const modalSprite = document.getElementById('modal-sprite');
            if (shinyButton && modalSprite) {
                shinyButton.addEventListener('click', function () {
                    const shiny = shinyButton.getAttribute('aria-pressed') !== 'true';
                    modalSprite.src = shiny ? pokemon.shinySprite : pokemon.sprite;
                    modalSprite.alt = (shiny ? 'Shiny ' : '') + pokemon.name;
                    shinyButton.classList.toggle('active', shiny);
                    shinyButton.setAttribute('aria-pressed', String(shiny));
                    const label = shiny ? 'Show normal form' : 'Show shiny form';
                    shinyButton.setAttribute('aria-label', label);
                    shinyButton.title = label;
                });
            }
        }

        function navigate(step) {
            if (!isOpen) return;
            const targetIndex = currentPokemonIndex + step;
            if (targetIndex < 0 || targetIndex >= visiblePokemon.length) return;
            openModal(visiblePokemon[targetIndex].id);
        }

        function closeModal() {
            if (!isOpen) return;
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = previousOverflow;
            isOpen = false;
            // Clear the old profile, including its shiny-button listener.
            modalBody.innerHTML = '';
            if (previousFocus) previousFocus.focus();
        }

        document.querySelectorAll('.pokemon-card[data-pokemon-id]').forEach(function (card) {
            card.addEventListener('click', function () { openModal(card.dataset.pokemonId, card); });
            const sprite = card.querySelector('.pokemon-sprite');
            if (!sprite || !sprite.dataset.normal || !sprite.dataset.frame) return;
            function showFrame() { sprite.src = sprite.dataset.frame; }
            function showNormal() { sprite.src = sprite.dataset.normal; }
            card.addEventListener('mouseenter', showFrame);
            card.addEventListener('mouseleave', showNormal);
            card.addEventListener('focus', showFrame);
            card.addEventListener('blur', showNormal);
        });
        const selected = pokemonByName.get(new URLSearchParams(location.search).get('pokemon'));
        if (selected) {
            const card = document.querySelector('.pokemon-card[data-pokemon-id="' + selected.id + '"]');
            openModal(selected.id, card);
        }
        previousButton.addEventListener('click', function () { navigate(-1); });
        nextButton.addEventListener('click', function () { navigate(1); });
        modalBody.addEventListener('click', function (event) {
            const evolutionLink = event.target.closest('.evolution-link');
            if (!evolutionLink) return;
            openModal(evolutionLink.dataset.pokemonId);
        });
        closeButton.addEventListener('click', closeModal);
        modal.addEventListener('click', function (event) {
            if (event.target === modal) closeModal();
        });
        document.addEventListener('keydown', function (event) {
            if (!isOpen) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                closeModal();
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                navigate(-1);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                navigate(1);
            } else if (event.key === 'Tab') {
                const focusable = Array.from(modal.querySelectorAll('button, [href], [tabindex="0"]'))
                    .filter(function (element) { return !element.disabled; });
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initWishDex, { once: true });
    } else {
        initWishDex();
    }
})();
