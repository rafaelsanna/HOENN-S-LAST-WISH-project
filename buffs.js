// Each category keeps its own search and filter when switching tabs.
(function () {
    'use strict';

    const data = window.HLW_BUFFS;
    const grid = document.querySelector('.buff-grid');
    const empty = document.querySelector('.buff-empty');
    const search = document.getElementById('buff-search');
    const sort = document.getElementById('pokemon-sort');
    const filters = document.querySelector('.buff-filters');
    const results = document.querySelector('.buff-results');
    const links = document.querySelectorAll('.guide-tabs a');
    const labels = {
        all: 'All', stats: 'Stats', moves: 'Moves', ability: 'Ability', type: 'Type',
        rework: 'Reworks', power: 'Power', accuracy: 'Accuracy', pp: 'PP', buff: 'Buffs', nerf: 'Nerfs'
    };
    const categories = {
        'pokemon-buffs': {
            items: data.pokemon,
            placeholder: 'Pokémon, move or Ability',
            filters: ['all', 'type', 'stats', 'ability', 'moves']
        },
        'move-buffs': {
            items: [...data.featured, ...data.tuning],
            placeholder: 'Move, type or effect',
            filters: ['all', 'rework', 'power', 'accuracy', 'type', 'pp']
        },
        'ability-buffs': {
            items: data.abilities,
            placeholder: 'Ability or effect',
            filters: ['all', 'buff', 'rework', 'nerf']
        }
    };
    let category;

    function normalized(text) {
        return text.normalize('NFD').replace(/[\u0300-\u036f’'\s-]/g, '').toLowerCase();
    }

    function escape(text) {
        return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
    }

    function title(text) {
        return text[0].toUpperCase() + text.slice(1);
    }

    function typeName(type, withIcon = false) {
        const name = type.toLowerCase();
        const file = name === 'fighting' ? 'fight' : name;
        const icon = withIcon ? `<img src="images/move-types/${escape(file)}.png" alt="" width="32" height="16">` : '';
        return `<span class="type-name" data-type="${escape(name)}">${icon}${escape(title(type))}</span>`;
    }

    function prose(text) {
        return escape(text).replace(/\b([A-Z][a-z]+)(?=-type\b|- |-,| types?\b)/g, word => typeName(word));
    }

    function arrow() {
        return '<span class="change-arrow" aria-hidden="true"></span><span class="sr-only"> to </span>';
    }

    function typeChange(item) {
        if (!item.typesBefore) return '';
        const group = types => `<div>${types.map(type => typeName(type, true)).join('')}</div>`;
        return `<div class="type-change"><span class="sr-only">Type changed from </span>
            ${group(item.typesBefore)}${arrow()}${group(item.typesAfter)}</div>`;
    }

    function changesHtml(changes) {
        if (!changes?.length) return '';
        return '<dl class="change-list">' + changes.map(([label, first, second]) => {
            const value = label === 'Type' ? typeName : escape;
            const before = second ? `<span class="previous">${value(first)}</span>${arrow()}` : '';
            return `<div><dt>${escape(label)}</dt><dd>${before}<strong>${value(second || first)}</strong></dd></div>`;
        }).join('') + '</dl>';
    }

    function learnset(moves) {
        if (!moves) return '';
        return '<ul class="learnset" aria-label="New and updated moves">' + moves.map(([level, move]) =>
            `<li><span>${escape(move)}</span><small>${level ? 'Lv. ' + level : 'On evolution'}</small></li>`
        ).join('') + '</ul>';
    }

    function heading(item) {
        if (item.sprite) {
            return `<img src="${escape(item.sprite)}" alt="" width="64" height="64" loading="lazy">
                <h2>${escape(item.name)}</h2>`;
        }
        if (item.kind) {
            const pokemon = item.affected ? `<small>${escape(item.affected)}</small>` : '';
            return `<div><h2>${escape(item.name)}</h2>${pokemon}</div>
                <span class="ability-kind ${escape(item.kind)}">${escape(title(item.kind))}</span>`;
        }
        const type = item.type && !item.tags.includes('type') ? typeName(item.type, true) : '';
        const categoryIcon = name => `<span class="move-icon ${name}" aria-hidden="true"></span>`;
        const meta = item.category ? categoryIcon(item.category) + title(item.category)
            : categoryIcon('physical') + 'Physical or ' + categoryIcon('special') + 'Special';
        return `<h2>${escape(item.move)}</h2><div class="move-meta">${type}<span>${meta}</span></div>`;
    }

    function card(item) {
        const summary = item.summary ? `<p>${prose(item.summary)}</p>` : '';
        const details = item.details ? `<details><summary>${escape(item.details[0])}</summary>
            ${item.details.slice(1).map(line => `<p>${prose(line)}</p>`).join('')}</details>` : '';
        const kind = item.sprite ? 'species' : item.move ? 'move' : 'ability';
        return `<article class="buff-card ${kind}-card">
            <div class="buff-heading">${heading(item)}</div>
            ${typeChange(item)}${changesHtml(item.changes)}${summary}${learnset(item.moves)}${details}
        </article>`;
    }

    function pokemonTags(item) {
        const tags = new Set();
        if (item.typesAfter) tags.add('type');
        if (item.moves) tags.add('moves');
        for (const [label] of item.changes) tags.add(label.includes('Ability') ? 'ability' : 'stats');
        return [...tags];
    }

    function changeCount(item) {
        return item.changes.length + (item.moves?.length || 0) + Number(!!item.typesAfter);
    }

    function relevance(item) {
        const weights = { moves: 6, type: 5, ability: 4, stats: 3 };
        return item.tags.reduce((total, tag) => total + weights[tag], 2 * changeCount(item));
    }

    function comparePokemon(a, b) {
        if (sort.value === 'name') return a.name.localeCompare(b.name);
        if (sort.value === 'relevance') return relevance(b) - relevance(a) || a.order - b.order;
        if (sort.value === 'changes') return changeCount(b) - changeCount(a) || a.order - b.order;
        return a.order - b.order;
    }

    function render() {
        const query = normalized(search.value);
        const items = category.items.filter(item =>
            (category.filter === 'all' || item.tags.includes(category.filter)) &&
            (!query || item.search.includes(query))
        );
        if (!sort.hidden) items.sort(comparePokemon);
        for (const button of filters.children) {
            button.setAttribute('aria-pressed', button.value === category.filter);
        }
        grid.innerHTML = items.map(card).join('');
        empty.hidden = items.length > 0;
        const count = items.length + ' of ' + category.items.length;
        results.textContent = query || category.filter !== 'all' ? count + ' shown' : '';
    }

    function selectCategory() {
        const key = Object.hasOwn(categories, location.hash.slice(1)) ? location.hash.slice(1) : 'pokemon-buffs';
        category = categories[key];
        for (const link of links) {
            if (link.hash.slice(1) === key) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
        sort.hidden = key !== 'pokemon-buffs';
        search.placeholder = category.placeholder;
        search.setAttribute('aria-label', 'Search by ' + category.placeholder);
        search.value = category.query;
        filters.innerHTML = category.filters.map(tag =>
            `<button type="button" value="${tag}">${labels[tag]}</button>`
        ).join('');
        render();
    }

    for (const link of links) {
        const section = categories[link.hash.slice(1)];
        section.query = '';
        section.filter = 'all';
        link.querySelector('span').textContent = section.items.length;
        for (const item of section.items) {
            item.tags ||= item.kind ? [item.kind] : pokemonTags(item);
            item.search = normalized([item.name, item.move, item.type, item.category, item.affected,
                item.summary, item.details, item.typesBefore, item.typesAfter, item.changes, item.moves]
                .flat(2).join(' '));
        }
    }
    filters.addEventListener('click', event => {
        if (!event.target.matches('button')) return;
        category.filter = event.target.value;
        render();
    });
    search.addEventListener('input', () => {
        category.query = search.value;
        render();
    });
    sort.addEventListener('change', render);
    empty.querySelector('button').addEventListener('click', () => {
        category.query = search.value = '';
        category.filter = 'all';
        render();
        search.focus();
    });
    categories['pokemon-buffs'].query = new URLSearchParams(location.search).get('pokemon') || '';
    window.addEventListener('hashchange', selectCategory);
    selectCategory();
}());
