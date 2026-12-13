(function () {
    'use strict';

    const board = document.querySelector('.tier-board');
    const tabs = document.querySelectorAll('.tier-tools .guide-tabs a');
    const search = document.getElementById('tier-search');
    const feedback = document.querySelector('.tier-feedback');
    const dialog = document.getElementById('tier-details');
    const save = document.querySelector('.save-list');
    const edit = document.querySelector('.edit-list');
    const undo = document.querySelector('.undo-edit');
    const status = document.querySelector('.draft-status');
    const drafts = {};
    let group;
    let editing = false;
    let dragging;

    function currentList() {
        return editing ? drafts[group].list : window.HLW_TIERS[group];
    }

    // Only the order of the names is stored. Look up sprites and types in the current roster.
    function loadDraft() {
        const original = window.HLW_TIERS[group];
        const roster = new Map(Object.values(original).flat().map(p => [p.name, p]));
        const list = {};
        try {
            const order = JSON.parse(localStorage.getItem('hlw.tiers.' + group));
            if (!order) return original;
            for (const rank of Object.keys(original)) {
                list[rank] = [];
                for (const name of order[rank]) {
                    const pick = roster.get(name);
                    if (!pick) continue; // Keep the rest of a saved list when a Pokémon leaves the roster.
                    list[rank].push(pick);
                    roster.delete(name);
                }
            }
        } catch {
            return original;
        }
        return roster.size ? original : list;
    }

    function updateDraft(next, remember = true) {
        const draft = drafts[group];
        if (remember) draft.history.push(draft.list);
        draft.list = next;
        const names = Object.entries(next).map(([rank, picks]) => [rank, picks.map(p => p.name)]);
        try {
            localStorage.setItem('hlw.tiers.' + group, JSON.stringify(Object.fromEntries(names)));
            status.textContent = 'Saved in this browser.';
        } catch {
            status.textContent = 'Storage is unavailable. Save a PNG before leaving.';
        }
        render();
    }

    // Replacing the affected rows keeps both the team list and undo history intact.
    function movePick(pick, source, destination, target) {
        if (!editing || target === pick.name) return;
        const list = currentList();
        const next = { ...list, [source]: list[source].filter(p => p !== pick) };
        const line = [...next[destination]];
        const position = target ? list[destination].findIndex(p => p.name === target) : line.length;
        line.splice(position, 0, pick);
        next[destination] = line;
        updateDraft(next);
        const moved = Array.from(board.querySelectorAll('button')).find(b => b.dataset.name === pick.name);
        if (moved) moved.focus({ preventScroll: true });
    }

    function typeLabel(type) {
        const label = document.createElement('span');
        label.className = 'type-name';
        label.dataset.type = type.toLowerCase();
        label.textContent = type;
        return label;
    }

    function showNote(note) {
        const body = dialog.querySelector('#pick-note');
        body.replaceChildren();
        // Keep move and Ability names intact, e.g. Ice Punch and Water Bubble.
        const types = /(?<!Stealth )\b(Normal|Fire|Water|Grass|Electric|Ice|Fighting|Poison|Ground|Flying|Psychic|Bug|Rock|Ghost|Dragon|Dark|Steel|Fairy)\b(?! [A-Z])/g;
        let start = 0;
        for (const match of note.matchAll(types)) {
            body.append(note.slice(start, match.index), typeLabel(match[0]));
            start = match.index + match[0].length;
        }
        body.append(note.slice(start));
    }

    function showPick(pick, rank) {
        dialog.dataset.rank = rank;
        dialog.querySelector('img').src = pick.sprite;
        dialog.querySelector('.pick-rank').textContent = rank + ' tier';
        dialog.querySelector('#pick-name').textContent = pick.name;
        const types = dialog.querySelector('.pick-types');
        types.replaceChildren();
        for (const type of pick.types || []) {
            if (types.childElementCount) types.append(' / ');
            types.append(typeLabel(type));
        }
        const link = dialog.querySelector('.pick-link');
        const choices = dialog.querySelector('.tier-choices');
        link.hidden = editing;
        choices.hidden = !editing;
        choices.replaceChildren();
        if (editing) {
            link.removeAttribute('href');
            showNote('Choose a tier.');
            for (const grade of Object.keys(currentList())) {
                const option = document.createElement('button');
                option.type = 'button';
                option.dataset.rank = grade;
                option.textContent = grade;
                option.disabled = grade === rank;
                option.addEventListener('click', () => {
                    dialog.close();
                    movePick(pick, rank, grade);
                });
                choices.append(option);
            }
        } else {
            showNote(pick.note);
            const query = '?pokemon=' + encodeURIComponent(pick.name);
            const wish = group === 'wish-forms';
            link.href = wish ? 'wishdex.html' + query : 'buffs.html' + query + '#pokemon-buffs';
            link.textContent = wish ? 'View in WishDex' : 'View buffs';
        }
        dialog.showModal();
    }

    function renderPick(pick, rank) {
        const interactive = editing || !pick.hidden;
        const entry = document.createElement(interactive ? 'button' : 'div');
        entry.className = 'tier-pick';
        const image = new Image(64, 64);
        image.src = pick.sprite;
        image.draggable = false;
        image.alt = pick.hidden ? 'Undiscovered Wish Form' : '';
        entry.append(image, pick.name);
        if (pick.hidden) entry.classList.add('tier-secret');
        if (interactive) {
            entry.type = 'button';
            entry.setAttribute('aria-haspopup', 'dialog');
            entry.addEventListener('click', () => showPick(pick, rank));
        }
        if (editing) {
            entry.draggable = true;
            entry.dataset.name = pick.name;
            entry.addEventListener('dragstart', event => {
                dragging = { pick, rank };
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', pick.name);
                entry.classList.add('dragging');
            });
            entry.addEventListener('dragend', () => {
                dragging = null;
                entry.classList.remove('dragging');
                board.querySelector('.drag-over')?.classList.remove('drag-over');
            });
        }
        return entry;
    }

    function normalize(text) {
        return text.toLowerCase().trim().replace(/['’]/g, '');
    }

    // Spread long tiers across even rows instead of leaving a single sprite on its own.
    function columnsFor(total, limit) {
        return total <= limit ? limit : Math.ceil(total / Math.ceil(total / limit));
    }

    function balanceRows() {
        const lists = board.querySelectorAll('.tier-row:not([hidden]) .tier-picks');
        if (!lists.length) return;
        const style = getComputedStyle(lists[0]);
        const available = lists[0].clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        const limit = Math.max(1, Math.floor(available / parseFloat(style.getPropertyValue('--slot'))));
        for (const list of lists) {
            const count = list.childElementCount;
            const columns = columnsFor(count, limit);
            list.style.setProperty('--columns', columns);
            list.classList.toggle('last-pair', columns >= 3 && count > columns && count % columns === 1);
        }
    }

    function render() {
        const query = normalize(search.value);
        undo.disabled = !editing || !drafts[group].history.length;
        board.replaceChildren();
        let count = 0;
        for (const [rank, picks] of Object.entries(currentList())) {
            const matches = query ? picks.filter(p => !p.hidden && (
                normalize(p.name).includes(query) || p.types.some(type => normalize(type).includes(query))
            )) : picks;
            count += matches.length;
            const row = document.createElement('section');
            row.className = 'tier-row';
            row.hidden = !editing && !matches.length;
            row.dataset.rank = rank;
            row.setAttribute('aria-label', rank + ' tier');
            const grade = document.createElement('h2');
            grade.className = 'tier-grade';
            grade.textContent = rank;
            const list = document.createElement('div');
            list.className = 'tier-picks';
            for (const pick of matches) list.append(renderPick(pick, rank));
            row.append(grade, list);
            board.append(row);
        }
        balanceRows();
        feedback.textContent = !query ? '' : count ? count + ' Pokémon found' : 'No matches in this list. Try another name or type.';
        document.querySelector('.tier-footnote').hidden = editing || !!query;
    }

    function selectList() {
        if (dialog.open) dialog.close();
        group = location.hash === '#buffed' ? 'buffed' : 'wish-forms';
        for (const tab of tabs) {
            if (tab.hash === '#' + group) tab.setAttribute('aria-current', 'location');
            else tab.removeAttribute('aria-current');
        }
        const wish = group === 'wish-forms';
        if (editing && !drafts[group]) drafts[group] = { list: loadDraft(), history: [] };
        document.querySelector('.page-heading h1').textContent = editing ? 'My Tier List' : 'Tier List';
        document.querySelector('.team-intro').hidden = editing;
        document.querySelector('.wish-note').hidden = !wish || editing;
        document.querySelector('.edit-intro').hidden = !editing;
        document.querySelector('.tier-hint').hidden = editing;
        document.querySelector('.edit-options').hidden = !editing;
        edit.querySelector('span').textContent = editing ? 'Team list' : 'Make your own';
        edit.querySelector('i').className = editing ? 'fas fa-arrow-left' : 'fas fa-pen';
        document.querySelector('.tier-footnote').textContent = (wish
            ? 'We left out Legendary Pokémon and pre-evolutions, except for Golbat with Eviolite. '
            : 'See Buffs for each Pokémon’s changes. ') + 'There’s no ranking within a tier.';
        search.value = '';
        render();
    }

    edit.addEventListener('click', () => {
        editing = !editing;
        selectList();
    });
    undo.addEventListener('click', () => updateDraft(drafts[group].history.pop(), false));
    document.querySelector('.reset-list').addEventListener('click', () => {
        search.value = '';
        updateDraft(window.HLW_TIERS[group]);
    });

    board.addEventListener('dragover', event => {
        if (!dragging) return;
        const row = event.target.closest('.tier-row');
        if (!row) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        const previous = board.querySelector('.drag-over');
        if (previous !== row) {
            previous?.classList.remove('drag-over');
            row.classList.add('drag-over');
        }
    });
    board.addEventListener('drop', event => {
        const row = event.target.closest('.tier-row');
        if (!dragging || !row) return;
        event.preventDefault();
        row.classList.remove('drag-over');
        const target = event.target.closest('.tier-pick');
        movePick(dragging.pick, dragging.rank, row.dataset.rank, target?.dataset.name);
        dragging = null;
    });

    // Always export the complete list, even when the search box filters the board.
    async function makePoster(key, personal) {
        const ranks = Object.entries(currentList());
        const sprites = new Map();
        for (const pick of ranks.flatMap(([, picks]) => picks)) {
            const sprite = new Image();
            sprite.src = pick.sprite;
            sprites.set(pick.name, sprite);
        }
        await Promise.all([document.fonts.ready, ...Array.from(sprites.values(), image => image.decode())]);

        const capacity = 11;
        const lineHeight = 96;
        const canvas = document.createElement('canvas');
        const width = 1200;
        const lines = picks => Math.max(1, Math.ceil(picks.length / capacity));
        const height = 120 + ranks.reduce((h, [, picks]) => h + lines(picks) * lineHeight + 20, 0) + 50;
        canvas.width = width * 2;
        canvas.height = height * 2;
        const ctx = canvas.getContext('2d');
        ctx.scale(2, 2);
        ctx.imageSmoothingEnabled = false;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#242424';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#d3a7e2';
        ctx.font = '25px Tiny5, sans-serif';
        ctx.fillText('Pokémon: Hoenn’s Last Wish', width / 2, 33);
        ctx.fillStyle = '#ffffff';
        ctx.font = '42px Tiny5, sans-serif';
        const heading = key === 'wish-forms' ? 'Wish Forms' : 'Buffed Pokémon';
        ctx.fillText(heading + (personal ? '  ·  My Hard Mode Tier List' : '  ·  Hard Mode Tier List'), width / 2, 78);
        let y = 120;
        for (const [rank, picks] of ranks) {
            const columns = columnsFor(picks.length, capacity);
            const rowHeight = lines(picks) * lineHeight + 12;
            const color = getComputedStyle(board.querySelector('[data-rank="' + rank + '"]')).getPropertyValue('--rank');
            ctx.fillStyle = '#303030';
            ctx.fillRect(20, y, 1160, rowHeight);
            ctx.fillStyle = color;
            ctx.fillRect(20, y, 104, rowHeight);
            ctx.font = '52px Tiny5, sans-serif';
            ctx.fillStyle = '#282631';
            ctx.fillText(rank, 72, y + rowHeight / 2);
            ctx.fillStyle = '#ffffff';
            ctx.font = '500 15px Roboto, sans-serif';
            for (let i = 0; i < picks.length; i += columns) {
                const line = picks.slice(i, i + columns);
                const top = y + 9 + (i / columns) * lineHeight;
                line.forEach((pick, j) => {
                    const center = 652 + (j - (line.length - 1) / 2) * 96;
                    ctx.drawImage(sprites.get(pick.name), center - 32, top, 64, 64);
                    ctx.fillText(pick.name, center, top + 79, 93);
                });
            }
            y += rowHeight + 8;
        }
        ctx.fillStyle = '#d3cbd7';
        ctx.font = '18px Roboto, sans-serif';
        ctx.fillText(personal ? 'Player ranking  ·  Share yours in #tier-list on Discord  ·  discord.gg/QQCzYaaBpk'
            : key === 'wish-forms'
            ? 'Hard Mode viability only. Every Wish Form can win comfortably in Casual Mode.'
            : 'Hard Mode viability in singles and doubles. Pokémon within each tier are unranked.', width / 2, height - 28);
        return canvas;
    }

    save.addEventListener('click', async () => {
        const key = group;
        const personal = editing;
        save.disabled = true;
        try {
            const canvas = await makePoster(key, personal);
            const file = await new Promise(resolve => canvas.toBlob(resolve));
            const link = document.createElement('a');
            link.href = URL.createObjectURL(file);
            link.download = (personal ? 'hlw-my-' : 'hlw-') + key + '-hard-mode.png';
            link.click();
            setTimeout(() => URL.revokeObjectURL(link.href), 30000);
        } catch {
            feedback.textContent = 'Couldn’t save the image. Check your connection and try again.';
        } finally {
            save.disabled = false;
        }
    });
    dialog.querySelector('.close-pick').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    new ResizeObserver(balanceRows).observe(board);
    search.addEventListener('input', render);
    window.addEventListener('hashchange', selectList);
    selectList();
}());
