(() => {
    'use strict';

    const search = document.querySelector('#dex-search');
    const type = document.querySelector('#dex-type');
    const reset = document.querySelector('#dex-reset');
    const grid = document.querySelector('.dex-grid');
    const template = document.querySelector('#dex-card');
    const links = document.querySelectorAll('.guide-tabs a');
    const dialog = document.querySelector('#pokemon-modal');
    const profile = dialog.querySelector('#modal-body');
    const previous = dialog.querySelector('.modal-nav-previous');
    const next = dialog.querySelector('.modal-nav-next');
    const close = dialog.querySelector('.close-modal');

    const wishes = new Map(window.WISHDEX_DATA.map(p => [p.hidden ? p.id : p.name, p]));
    const buffs = new Map(window.HLW_BUFFS.pokemon.map(p => [p.name, p]));
    // All views filter the same regional sequence. Never use a Wish sprite ID as a Dex number.
    const pokedex = window.HLW_POKEDEX.map((row, index) => {
        if (row.hiddenId) return wishes.get(row.hiddenId);
        const wish = wishes.get(row.name);
        const buff = buffs.get(row.name);
        const stats = wish
            ? [wish.hp, wish.attack, wish.defense, wish.spAttack, wish.spDefense, wish.speed]
            : row.stats;
        return {
            ...row, ...wish, wish, buff, stats, number: index + 1,
            total: stats.reduce((sum, value) => sum + value, 0),
            moveset: wish?.moveset ?? row.moveset.map(([level, move]) => ({ level, move })),
            sprite: wish?.sprite ?? buff?.sprite ?? row.sprite
        };
    });
    const visible = pokedex.filter(p => !p.hidden);
    const byName = new Map(visible.map(p => [p.name, p]));
    const categories = {
        wish: {
            intro: 'Discover Wish Forms and new evolutions. Silhouettes mark Pokémon yet to be revealed.',
            entries: pokedex.filter(p => p.wish || p.hidden)
        },
        buffed: {
            intro: 'See which Pokémon gained new moves, stronger stats or different Abilities.',
            entries: pokedex.filter(p => p.buff)
        },
        pokedex: {
            intro: 'All Pokémon in Hoenn’s Last Wish, including Wish Forms and buffed Pokémon.',
            entries: pokedex
        }
    };
    let active, results, sequence, current;
    for (const name of [...new Set(visible.flatMap(p => p.types))].sort()) {
        type.add(new Option(name, name));
    }
    for (const link of links) {
        link.querySelector('span').textContent = categories[link.hash.slice(1)].entries.length;
    }

    function normalize(value) {
        return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.\s'’\-]/g, '')
            .replace('♀', 'f').replace('♂', 'm');
    }

    function matches(p, query, exact) {
        if (p.hidden) return !type.value && !query;
        if (type.value && !p.types.includes(type.value)) return false;
        if (exact) return p === exact;
        if (/^#?\d+$/.test(query)) return p.number === Number(query.replace('#', ''));
        return !query || [p.name, ...p.abilities].some(value => normalize(value).includes(query));
    }

    function sprite(url, tile, className = '') {
        if (url) {
            const image = new Image(64, 64);
            image.alt = '';
            image.loading = 'lazy';
            image.className = className;
            image.src = url;
            return image;
        }
        const node = document.createElement('span');
        node.className = 'dex-tile ' + className;
        node.style.backgroundPosition = (-64 * (tile % 16)) + 'px ' + (-64 * Math.floor(tile / 16)) + 'px';
        return node;
    }

    function makeCard(p) {
        const card = template.content.firstElementChild.cloneNode(true);
        const tag = p.hidden ? 'Unrevealed' : p.wish ? 'Wish' : p.buff ? 'Buffed' : '';
        card.dataset.kind = tag;
        card.querySelector('.dex-tag').textContent = tag;
        card.querySelector('.dex-number').textContent = p.hidden ? '#???' : '#' + String(p.number).padStart(3, '0');
        const art = card.querySelector('.dex-art');
        art.append(sprite(p.sprite, p.tile));
        card.querySelector('strong').textContent = p.hidden ? '???' : p.name;
        if (p.hidden) {
            card.disabled = true;
            return card;
        }
        if (p.frameSprite || p.frameTile != null) {
            const frame = sprite(p.frameSprite, p.frameTile, 'dex-frame');
            if (p.frameSprite) frame.addEventListener('error', () => frame.remove(), { once: true });
            art.append(frame);
        }
        for (const name of p.types) {
            const badge = document.createElement('span');
            badge.className = 'type type-' + name.toLowerCase();
            badge.textContent = name;
            card.querySelector('.dex-types').append(badge);
        }
        card.addEventListener('click', () => showDetails(p));
        return card;
    }

    function updateLink(p) {
        const url = new URL(location.href);
        if (p) url.searchParams.set('pokemon', p.name);
        else url.searchParams.delete('pokemon');
        url.hash = active;
        // File previews may only change the fragment via the History API.
        if (location.protocol !== 'file:') history.replaceState(null, '', url);
    }

    function showDetails(p) {
        if (!p || p.hidden) return;
        // Evolution links can leave the filtered list. Keep the original grid intact.
        sequence = results.includes(p) ? results : visible;
        current = sequence.indexOf(p);
        previous.disabled = current === 0;
        next.disabled = current === sequence.length - 1;
        profile.innerHTML = window.renderDexProfile(p, byName);
        const art = profile.querySelector('.pokemon-sprite-large');
        const toggle = art.querySelector('.shiny-toggle');
        art.prepend(sprite(p.sprite, p.tile));
        toggle?.addEventListener('click', () => {
            const shiny = toggle.getAttribute('aria-pressed') !== 'true';
            art.firstElementChild.replaceWith(shiny
                ? sprite(p.shinySprite, p.shinyTile, 'dex-shiny')
                : sprite(p.sprite, p.tile));
            toggle.classList.toggle('active', shiny);
            toggle.setAttribute('aria-pressed', String(shiny));
            toggle.title = shiny ? 'Show normal form' : 'Show shiny form';
            toggle.setAttribute('aria-label', toggle.title);
        });
        if (!dialog.open) dialog.showModal();
        dialog.querySelector('.modal-content').scrollTop = 0;
        close.focus({ preventScroll: true });
        updateLink(p);
    }

    function render() {
        const query = normalize(search.value.trim());
        const roster = categories[active].entries;
        const exact = query && roster.find(p => !p.hidden && normalize(p.name) === query);
        const entries = roster.filter(p => matches(p, query, exact));
        results = entries.filter(p => !p.hidden);
        reset.hidden = !search.value && !type.value;
        document.querySelector('.dex-status p').textContent = entries.length
            ? entries.length + ' Pokémon' : 'No matches. Try another name or type.';
        grid.replaceChildren(...entries.map(makeCard));
    }

    function selectDex() {
        const hash = location.hash.slice(1);
        active = hash === 'national' ? 'pokedex' : Object.hasOwn(categories, hash) ? hash : 'wish';
        const selected = byName.get(new URLSearchParams(location.search).get('pokemon'));
        if (selected && !categories[active].entries.includes(selected)) active = 'pokedex';
        for (const link of links) {
            if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
        document.querySelector('#dex-intro').textContent = categories[active].intro;
        render();
        if (selected) showDetails(selected);
        else {
            if (dialog.open) dialog.close();
            if (hash === 'national') updateLink();
        }
    }

    reset.addEventListener('click', () => {
        search.value = type.value = '';
        render();
        search.focus();
    });
    previous.addEventListener('click', () => showDetails(sequence[current - 1]));
    next.addEventListener('click', () => showDetails(sequence[current + 1]));
    profile.addEventListener('click', event => {
        const link = event.target.closest('.evolution-link');
        if (link) showDetails(byName.get(link.dataset.pokemon));
    });
    dialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') previous.click();
        if (event.key === 'ArrowRight') next.click();
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
        if (dialog.open) return;
        profile.replaceChildren();
        updateLink();
    });
    search.addEventListener('input', render);
    type.addEventListener('change', render);
    window.addEventListener('hashchange', selectDex);
    selectDex();
})();
