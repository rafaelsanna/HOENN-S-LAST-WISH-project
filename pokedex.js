(() => {
    'use strict';

    const search = document.querySelector('#dex-search');
    const type = document.querySelector('#dex-type');
    const sort = document.querySelector('#dex-sort');
    const reset = document.querySelector('#dex-reset');
    const grid = document.querySelector('.dex-grid');
    const template = document.querySelector('#dex-card');
    const dialog = document.querySelector('dialog');
    const profile = dialog.querySelector('.dex-profile');
    const links = document.querySelectorAll('.guide-tabs a');
    const statLabels = ['HP', 'Attack', 'Defense', 'Sp. Atk', 'Sp. Def', 'Speed'];
    const wishes = new Map(window.WISHDEX_DATA.filter(p => !p.hidden).map(p => [p.name, p]));
    const buffs = new Map(window.HLW_BUFFS.pokemon.map(p => [p.name, p]));

    // A single entry can appear in several lists. Never infer a hidden species from its position.
    const national = window.HLW_POKEDEX.map(row => {
        const wish = wishes.get(row.name);
        const buff = buffs.get(row.name);
        const stats = wish
            ? [wish.hp, wish.attack, wish.defense, wish.spAttack, wish.spDefense, wish.speed]
            : row.stats;
        return {
            ...row, wish, buff, stats,
            total: stats.reduce((sum, value) => sum + value, 0),
            types: wish?.types ?? row.types,
            abilities: wish?.abilities ?? row.abilities,
            sprite: wish?.sprite ?? buff?.sprite ?? row.sprite
        };
    });
    const byName = new Map(national.map(p => [p.name, p]));
    const hidden = window.WISHDEX_DATA.filter(p => p.hidden);
    const categories = {
        wish: {
            intro: 'Discover Wish Forms and new evolutions. Silhouettes mark Pokémon yet to be revealed.',
            entries: window.WISHDEX_DATA.map(p => p.hidden ? p : byName.get(p.name))
        },
        buffed: {
            intro: 'See which Pokémon gained new moves, stronger stats or different Abilities.',
            entries: national.filter(p => p.buff)
        },
        national: {
            intro: 'All Pokémon in Hoenn’s Last Wish, including Wish Forms and buffed Pokémon.',
            entries: [...national, ...hidden]
        }
    };
    let active;
    for (const name of [...new Set(national.flatMap(p => p.types))].sort()) {
        type.add(new Option(name, name));
    }
    for (const link of links) {
        link.querySelector('span').textContent = categories[link.hash.slice(1)].entries.length;
    }

    function normalize(value) {
        return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.\s'’\-]/g, '')
            .replace('♀', 'f').replace('♂', 'm');
    }

    function number(p) {
        return active === 'wish' ? p.wish.id : p.number;
    }

    function matches(p, query, exact) {
        if (p.hidden) return !type.value && !query;
        if (type.value && !p.types.includes(type.value)) return false;
        if (exact) return p === exact;
        if (/^#?\d+$/.test(query)) return number(p) === Number(query.replace('#', ''));
        return !query || [p.name, ...p.abilities].some(value => normalize(value).includes(query));
    }

    function element(tag, className, text) {
        const node = document.createElement(tag);
        node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function drawSprite(box, p) {
        if (p.sprite) {
            const image = new Image(64, 64);
            image.alt = '';
            image.loading = 'lazy';
            image.src = p.sprite;
            box.append(image);
        } else {
            const tile = element('span', 'dex-tile');
            tile.style.backgroundPosition = (-64 * (p.tile % 16)) + 'px ' + (-64 * Math.floor(p.tile / 16)) + 'px';
            box.append(tile);
        }
    }

    function makeCard(p) {
        const card = template.content.firstElementChild.cloneNode(true);
        const tag = p.hidden ? 'Unrevealed' : p.wish ? 'Wish' : p.buff ? 'Buffed' : '';
        card.dataset.kind = tag;
        card.querySelector('.dex-tag').textContent = tag;
        card.querySelector('.dex-number').textContent = p.hidden ? '#???' : '#' + String(number(p)).padStart(3, '0');
        drawSprite(card.querySelector('.dex-art'), p);
        card.querySelector('strong').textContent = p.hidden ? '???' : p.name;
        if (p.hidden) {
            card.disabled = true;
            return card;
        }
        for (const name of p.types) {
            card.querySelector('.dex-types').append(element('span', 'type type-' + name.toLowerCase(), name));
        }
        card.addEventListener('click', () => showDetails(p, card));
        return card;
    }

    function showDetails(p, card) {
        const title = element('h2', '', p.name);
        title.id = 'dex-name';
        const total = element('div', 'dex-total');
        total.append(element('strong', '', 'Base stats'), element('span', '', 'Total ' + p.total));
        const stats = element('dl', 'dex-stats');
        p.stats.forEach((value, index) => {
            const bar = element('dd', '');
            const track = element('span', 'dex-track');
            const fill = element('span', '');
            fill.style.width = Math.min(value / 180 * 100, 100) + '%';
            track.append(fill);
            bar.append(String(value), track);
            stats.append(element('dt', '', statLabels[index]), bar);
        });
        profile.replaceChildren(card.querySelector('.dex-art').cloneNode(true), title,
            card.querySelector('.dex-types').cloneNode(true),
            element('p', 'dex-abilities', p.abilities.join(' · ')), total, stats);
        if (p.wish || p.buff) {
            const link = element('a', 'dex-more', p.wish ? 'Full Wish Dex entry →' : 'View buffs and moves →');
            link.href = (p.wish ? 'wishdex.html' : 'buffs.html') + '?pokemon=' + encodeURIComponent(p.name);
            profile.append(link);
        }
        dialog.showModal();
    }

    function render() {
        const query = normalize(search.value.trim());
        const roster = categories[active].entries;
        const exact = query && roster.find(p => !p.hidden && normalize(p.name) === query);
        const entries = roster.filter(p => matches(p, query, exact));
        if (sort.value !== 'dex') {
            entries.sort((a, b) => {
                if (a.hidden || b.hidden) return Number(!!a.hidden) - Number(!!b.hidden);
                return sort.value === 'total' ? b.total - a.total : a.name.localeCompare(b.name, 'en');
            });
        }
        reset.hidden = !search.value && !type.value && sort.value === 'dex';
        document.querySelector('.dex-status p').textContent = entries.length
            ? entries.length + ' Pokémon' : 'No matches. Try another name or type.';
        grid.replaceChildren(...entries.map(makeCard));
    }

    function selectDex() {
        const hash = location.hash.slice(1);
        active = Object.hasOwn(categories, hash) ? hash : 'wish';
        for (const link of links) {
            if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
        document.querySelector('#dex-intro').textContent = categories[active].intro;
        render();
    }

    reset.addEventListener('click', () => {
        search.value = type.value = '';
        sort.value = 'dex';
        render();
        search.focus();
    });
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
    search.addEventListener('input', render);
    type.addEventListener('change', render);
    sort.addEventListener('change', render);
    window.addEventListener('hashchange', selectDex);
    selectDex();
})();
