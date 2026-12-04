// Gym team cards and detail modal.
(function () {
    'use strict';

    function initTeams() {
        const modal = document.getElementById('team-modal');
        const modalBody = document.getElementById('team-modal-body');
        const closeButton = document.querySelector('.close-team-modal');
        if (!modal || !modalBody || !closeButton || !Array.isArray(window.TEAMS_DATA)) return;

        const leaders = window.TEAMS_DATA;
        const leadersById = new Map(leaders.map(function (leader) {
            return [leader.id, leader];
        }));
        let currentLeader = null;
        let currentMode = 'casual';
        let previousFocus = null;
        let previousOverflow = '';
        let isOpen = false;

        function escapeHtml(value) {
            return String(value ?? '').replace(/[&<>"']/g, function (character) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
            });
        }

        function renderTrainerSprites(leader) {
            return leader.trainerSprites.map(function (sprite, index) {
                return '<img src="' + escapeHtml(sprite) + '" alt="' + escapeHtml(leader.name) +
                    ' trainer sprite ' + (index + 1) + '" class="team-trainer-sprite" width="64" height="64">';
            }).join('');
        }

        function renderHeldItem(member) {
            if (!member.item) {
                return '<div class="team-held-item team-held-item-none">No held item</div>';
            }
            return '<div class="team-held-item"><img src="' + escapeHtml(member.itemSprite) +
                '" alt="" width="32" height="32"><span>' + escapeHtml(member.item) + '</span></div>';
        }

        function renderMember(member) {
            const moves = member.moves.map(function (move) {
                return '<li>' + escapeHtml(move) + '</li>';
            }).join('');
            const level = member.level === null ? '—' : member.level;
            const types = (member.types || []).map(function (type) {
                return '<span class="team-member-type type-' + escapeHtml(type.toLowerCase()) + '">' +
                    escapeHtml(type) + '</span>';
            }).join('');
            return '<article class="team-member-card">' +
                '<div class="team-member-heading"><img src="' + escapeHtml(member.sprite) +
                '" alt="' + escapeHtml(member.name) + '" class="team-member-sprite" width="64" height="64">' +
                '<div><div class="team-member-name-row"><h3>' + escapeHtml(member.name) + '</h3>' +
                '<div class="team-member-types">' + types + '</div></div><p>Level ' + escapeHtml(level) + '</p></div></div>' +
                '<div class="team-member-details">' +
                '<div><h4>Ability</h4><p>' + escapeHtml(member.ability || '—') + '</p></div>' +
                '<div><h4>Held item</h4>' + renderHeldItem(member) + '</div>' +
                '</div>' +
                '<div class="team-moves"><h4>Moves</h4><ul>' + moves + '</ul></div>' +
                '</article>';
        }

        function renderMembers(members) {
            const grouped = new Map();
            members.forEach(function (member) {
                const groupName = member.trainer || '';
                if (!grouped.has(groupName)) grouped.set(groupName, []);
                grouped.get(groupName).push(member);
            });
            if (grouped.size <= 1) {
                return '<div class="team-members-grid">' + members.map(renderMember).join('') + '</div>';
            }
            return '<div class="team-opponent-groups">' + Array.from(grouped.entries()).map(function (group) {
                return '<section class="team-opponent-group"><h3>' + escapeHtml(group[0]) +
                    "'s team</h3><div class=\"team-members-grid\">" + group[1].map(renderMember).join('') +
                    '</div></section>';
            }).join('') + '</div>';
        }

        function renderTeam(leader) {
            const members = leader[currentMode] || [];
            const modeLabel = currentMode === 'casual' ? 'Casual' : 'Hard';
            const modeButtons = ['casual', 'hard'].map(function (mode) {
                const label = mode === 'casual' ? 'Casual' : 'Hard';
                const selected = mode === currentMode;
                return '<button type="button" class="team-mode-button' + (selected ? ' active' : '') +
                    '" data-team-mode="' + mode + '" aria-pressed="' + selected + '">' + label + '</button>';
            }).join('');
            return '<div class="team-modal-header">' +
                '<div class="team-trainer-portrait">' + renderTrainerSprites(leader) + '</div>' +
                '<div class="team-modal-title"><p class="team-kicker">' + escapeHtml(leader.gym) +
                '</p><h2 id="team-modal-title">' + escapeHtml(leader.name) + '</h2>' +
                '<p class="team-badge"><img src="' + escapeHtml(leader.badgeSprite) + '" alt="" class="team-badge-sprite" width="16" height="16">' +
                escapeHtml(leader.badge) + ' · ' + escapeHtml(leader.type) +
                (leader.type.indexOf('&') !== -1 ? ' specialists' : ' specialist') + '</p></div>' +
                '</div>' +
                '<div class="team-modal-controls"><div class="team-mode-switch" role="group" aria-label="Battle difficulty">' + modeButtons + '</div>' +
                '<p class="team-mode-label">' + modeLabel + ' team</p></div>' +
                renderMembers(members);
        }

        function openTeam(id, card) {
            const leader = leadersById.get(String(id));
            if (!leader) return;
            if (!isOpen) {
                previousFocus = card || document.activeElement;
                previousOverflow = document.body.style.overflow;
            }
            currentLeader = leader;
            currentMode = 'casual';
            modalBody.innerHTML = renderTeam(leader);
            modal.style.display = 'flex';
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            isOpen = true;
            modal.querySelector('.modal-content').scrollTop = 0;
            closeButton.focus();
        }

        function closeModal() {
            if (!isOpen) return;
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = previousOverflow;
            modalBody.innerHTML = '';
            isOpen = false;
            if (previousFocus) previousFocus.focus();
        }

        document.querySelectorAll('.leader-team-card[data-leader-id]').forEach(function (card) {
            card.addEventListener('click', function () {
                openTeam(card.dataset.leaderId, card);
            });
        });

        modalBody.addEventListener('click', function (event) {
            const modeButton = event.target.closest('[data-team-mode]');
            if (!modeButton || !currentLeader) return;
            currentMode = modeButton.dataset.teamMode;
            modalBody.innerHTML = renderTeam(currentLeader);
            modal.querySelector('.modal-content').scrollTop = 0;
            modalBody.querySelector('[data-team-mode="' + currentMode + '"]').focus();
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
        document.addEventListener('DOMContentLoaded', initTeams, { once: true });
    } else {
        initTeams();
    }
})();
