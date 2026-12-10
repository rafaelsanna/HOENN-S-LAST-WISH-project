// Interactions for the Buffed Moves page.
(function () {
    'use strict';

    const data = window.HLW_BUFFS;
    if (!data) return;

    const featuredGrid = document.getElementById('buff-featured-grid');
    const tuningGrid = document.getElementById('buff-tuning-grid');
    const ppGrid = document.getElementById('buff-pp-grid');
    const emptyState = document.getElementById('buffs-empty');
    const searchInput = document.getElementById('buff-search');
    const resultCount = document.getElementById('buff-result-count');
    const totalStat = document.getElementById('buff-stat-total');
    const featuredStat = document.getElementById('buff-stat-featured');
    const ppStat = document.getElementById('buff-stat-pp');
    const filterButtons = Array.from(document.querySelectorAll('[data-buff-filter]'));
    if (!featuredGrid || !tuningGrid || !ppGrid || !emptyState || !searchInput || !resultCount) return;

    const tagLabels = {
        rework: 'Rework',
        power: 'Power',
        accuracy: 'Accuracy',
        type: 'Type',
        pp: 'PP'
    };
    let activeFilter = 'all';

    if (totalStat && featuredStat && ppStat) {
        const allMoveNames = new Set(data.featured.concat(data.tuning).map(function (item) {
            return item.move;
        }).concat(data.ppNames.map(prettyMoveName)));
        totalStat.textContent = allMoveNames.size.toLocaleString();
        featuredStat.textContent = data.featured.length.toLocaleString();
        ppStat.textContent = data.ppNames.length.toLocaleString();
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

    function renderCard(item, featured) {
        const eyebrow = item.eyebrow || 'Move rebalance';
        return '<article class="buff-card' + (featured ? ' buff-card-featured' : '') + '">' +
            '<div class="buff-card-heading">' +
                '<div><p class="buff-card-eyebrow">' + escapeHtml(eyebrow) + '</p>' +
                '<h3>' + escapeHtml(item.move) + '</h3></div>' +
                '<span class="buff-card-mark" aria-hidden="true">✦</span>' +
            '</div>' +
            '<div class="buff-tags">' + tagsHtml(item.tags) + '</div>' +
            (item.summary ? '<p class="buff-card-summary">' + escapeHtml(item.summary) + '</p>' : '') +
            changesHtml(item.changes) +
            '</article>';
    }

    function renderPpItem(move) {
        const name = prettyMoveName(move);
        return '<li class="buff-pp-item" data-buff-name="' + escapeHtml(normalized(name)) + '">' +
            '<span class="buff-pp-icon" aria-hidden="true">PP</span>' +
            '<span>' + escapeHtml(name) + '</span>' +
            '<span class="buff-pp-arrow" aria-hidden="true">↑</span>' +
            '</li>';
    }

    function render() {
        const query = normalized(searchInput.value.trim());
        const featuredItems = data.featured.filter(function (item) {
            return matches(item, activeFilter, query);
        });
        const tuningItems = data.tuning.filter(function (item) {
            return matches(item, activeFilter, query);
        });
        const ppItems = activeFilter !== 'all' && activeFilter !== 'pp'
            ? []
            : data.ppNames.filter(function (move) {
                return !query || normalized(prettyMoveName(move)).indexOf(query) !== -1;
            });

        featuredGrid.innerHTML = featuredItems.map(function (item) {
            return renderCard(item, true);
        }).join('');
        tuningGrid.innerHTML = tuningItems.map(function (item) {
            return renderCard(item, false);
        }).join('');
        ppGrid.innerHTML = ppItems.map(renderPpItem).join('');

        featuredGrid.parentElement.hidden = featuredItems.length === 0;
        tuningGrid.parentElement.hidden = tuningItems.length === 0;
        ppGrid.parentElement.hidden = ppItems.length === 0;

        const visibleCount = featuredItems.length + tuningItems.length + ppItems.length;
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

    searchInput.addEventListener('input', render);
    render();
}());
