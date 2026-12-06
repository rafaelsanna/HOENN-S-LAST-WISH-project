// Team cards and detail modal shared by Gym Leader and Elite Four pages.
(function () {
    'use strict';

    function initTeams() {
        const modal = document.getElementById('team-modal');
        const modalBody = document.getElementById('team-modal-body');
        const closeButton = document.querySelector('.close-team-modal');
        const spoilerModal = document.getElementById('spoiler-modal');
        const spoilerNo = document.getElementById('spoiler-no');
        const spoilerYes = document.getElementById('spoiler-yes');
        const tipsModal = document.getElementById('tips-modal');
        const tipsBody = document.getElementById('tips-modal-body');
        const closeTipsButton = document.querySelector('.close-tips-modal');
        if (!modal || !modalBody || !closeButton || !Array.isArray(window.TEAMS_DATA)) return;

        const entries = window.TEAMS_DATA;
        const entriesById = new Map(entries.map(function (entry) {
            return [entry.id, entry];
        }));
        const teamCards = Array.from(document.querySelectorAll(
            '.leader-team-card-main[data-leader-id], .leader-team-card[data-leader-id]'
        ));
        const teamEntryIds = teamCards.map(function (card) {
            return card.dataset.leaderId;
        }).filter(function (id) {
            return entriesById.has(id);
        });
        let previousTeamButton = null;
        let nextTeamButton = null;
        if (teamEntryIds.length > 1) {
            const teamNavigation = document.createElement('div');
            teamNavigation.className = 'modal-navigation team-modal-navigation';
            teamNavigation.setAttribute('aria-label', 'Trainer team navigation');
            teamNavigation.innerHTML = '<button type="button" class="modal-nav-button modal-nav-previous" aria-label="Previous trainer team"><span aria-hidden="true"></span></button>' +
                '<button type="button" class="modal-nav-button modal-nav-next" aria-label="Next trainer team"><span aria-hidden="true"></span></button>';
            modal.appendChild(teamNavigation);
            previousTeamButton = teamNavigation.querySelector('.modal-nav-previous');
            nextTeamButton = teamNavigation.querySelector('.modal-nav-next');
        }
        let currentLeader = null;
        let currentMode = 'casual';
        let currentEncounter = 'regular';
        let currentProgression = null;
        let currentStarter = null;
        let previousFocus = null;
        let previousOverflow = '';
        let spoilerPreviousFocus = null;
        let spoilerPreviousOverflow = '';
        let isOpen = false;
        let tipsOpen = false;
        let tipsPreviousFocus = null;
        let tipsPreviousOverflow = '';
        let spoilerDecision = null;

        function escapeHtml(value) {
            return String(value ?? '').replace(/[&<>"']/g, function (character) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
            });
        }

        function updateTeamNavigation() {
            if (!previousTeamButton || !nextTeamButton || !currentLeader) return;
            const index = teamEntryIds.indexOf(currentLeader.id);
            previousTeamButton.disabled = index <= 0;
            nextTeamButton.disabled = index === -1 || index >= teamEntryIds.length - 1;
        }

        function renderTrainerSprites(leader) {
            return leader.trainerSprites.map(function (sprite, index) {
                return '<img src="' + escapeHtml(sprite) + '" alt="' + escapeHtml(leader.name) +
                    ' trainer sprite ' + (index + 1) + '" class="team-trainer-sprite" width="64" height="64">';
            }).join('');
        }

        function renderTips(entry) {
            const tips = (entry.tips || []).map(function (tipEntry) {
                const note = tipEntry.note
                    ? '<p class="leader-tip-note">(' + escapeHtml(tipEntry.note) + ')</p>'
                    : '';
                return '<article class="leader-tip-card"><img src="' + escapeHtml(tipEntry.sprite) +
                    '" alt="' + escapeHtml(tipEntry.name) + '" class="leader-tip-sprite" width="96" height="96">' +
                    '<h3>' + escapeHtml(tipEntry.displayName || tipEntry.name) + '</h3>' + note + '</article>';
            }).join('');
            const leagueGuidance = entry.role === 'Elite Four' || entry.role === 'Champion'
                ? '<p class="tips-modal-description">For the League, Hard battles are not fully predictable: each Elite Four battle has a 50/50 chance of being Singles or Doubles, while the Champion has three prepared Hard variants.</p>'
                : '';
            return '<div class="tips-modal-header"><p class="team-kicker">Battle preparation</p>' +
                '<h2 id="tips-modal-title">How to prepare for ' + escapeHtml(entry.name) + '</h2>' +
                '<p class="tips-modal-description">Viable Pokémon options for this battle. These are individual suggestions, not a complete team to copy, but flexible choices to consider alongside your own team.</p>' +
                '<p class="tips-modal-description">Casual teams are more forgiving; Hard teams expect preparation and a clear strategy.</p>' +
                leagueGuidance +
                (entry.tipsDescription ? '<p class="tips-modal-description tips-modal-leader-note">' + escapeHtml(entry.tipsDescription) + '</p>' : '') +
                '</div>' +
                '<div class="leader-tips-grid">' + tips + '</div>';
        }

        function renderHeldItem(member) {
            if (!member.item) {
                return '<div class="team-held-item team-held-item-none">No held item</div>';
            }
            return '<div class="team-held-item"><img src="' + escapeHtml(member.itemSprite) +
                '" alt="" width="32" height="32"><span>' + escapeHtml(member.item) + '</span></div>';
        }

        function renderMember(member) {
            const displayName = member.displayName || member.name;
            const moves = member.moves.map(function (move) {
                return '<li>' + escapeHtml(move) + '</li>';
            }).join('');
            const moveList = moves || '<li class="team-moves-unlisted">Not listed for this battle</li>';
            const level = member.level === null ? '—' : member.level;
            const types = (member.types || []).map(function (type) {
                return '<span class="team-member-type type-' + escapeHtml(type.toLowerCase()) + '">' +
                    escapeHtml(type) + '</span>';
            }).join('');
            return '<article class="team-member-card">' +
                '<div class="team-member-heading"><img src="' + escapeHtml(member.sprite) +
                '" alt="' + escapeHtml(displayName) + '" class="team-member-sprite" width="64" height="64">' +
                '<div><div class="team-member-name-row"><h3>' + escapeHtml(displayName) + '</h3>' +
                '<div class="team-member-types">' + types + '</div></div><p>Level ' + escapeHtml(level) + '</p></div></div>' +
                '<div class="team-member-details">' +
                '<div><h4>Ability</h4><p>' + escapeHtml(member.ability || '—') + '</p></div>' +
                '<div><h4>Held item</h4>' + renderHeldItem(member) + '</div>' +
                '</div>' +
                '<div class="team-moves"><h4>Moves</h4><ul>' + moveList + '</ul></div>' +
                '</article>';
        }

        function renderMemberGroups(members) {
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

        function activeProgression(entry) {
            if (!Array.isArray(entry.progressions) || !entry.progressions.length) return null;
            return entry.progressions.find(function (stage) {
                return stage.id === currentProgression;
            }) || entry.progressions[0];
        }

        function modeOptions(entry, mode) {
            const progression = activeProgression(entry);
            const value = (progression ? progression[mode] : entry[mode]) || [];
            if (!Array.isArray(value) && value.members) return [value];
            if (value.length && value[0].members) {
                if (entry.starterOptions && currentStarter) {
                    const selected = value.find(function (option) {
                        return option.label === currentStarter;
                    });
                    return selected ? [selected] : value.slice(0, 1);
                }
                return value;
            }
            return [{
                label: mode === 'casual' ? 'Casual team' : 'Hard team',
                battleType: progression
                    ? (value.battleType || 'Singles')
                    : (entry[mode + 'BattleType'] || 'Singles'),
                members: value
            }];
        }

        function renderModeOptions(entry, options, mode) {
            if (options.length === 1) {
                const option = options[0];
                return '<div class="team-single-mode-heading"><span class="team-battle-type">' +
                    escapeHtml(option.battleType) + '</span></div>' + renderMemberGroups(option.members);
            }
            const note = mode === 'hard'
                ? '<p class="team-variant-note">' + escapeHtml(entry.hardNote || 'Hard battles use a 50/50 roll between Singles and Doubles. Both possible teams are shown because the format cannot be predicted before the battle.') + '</p>'
                : '';
            return note + options.map(function (option) {
                return '<section class="team-variant-section"><h3 class="team-variant-heading"><span>' +
                    escapeHtml(option.label) + '</span><span class="team-battle-type">' +
                    escapeHtml(option.battleType) + '</span></h3>' + renderMemberGroups(option.members) + '</section>';
            }).join('');
        }

        function renderTeam(entry) {
            const encounter = currentEncounter === 'rematch' && entry.rematch ? entry.rematch : entry;
            const options = modeOptions(encounter, currentMode);
            const progression = activeProgression(encounter);
            const modeLabel = currentMode === 'casual' ? 'Casual' : 'Hard';
            const modeButtons = ['casual', 'hard'].map(function (mode) {
                const label = mode === 'casual' ? 'Casual' : 'Hard';
                const selected = mode === currentMode;
                return '<button type="button" class="team-mode-button' + (selected ? ' active' : '') +
                    '" data-team-mode="' + mode + '" aria-pressed="' + selected + '">' + label + '</button>';
            }).join('');
            const badge = currentEncounter === 'rematch'
                ? '<span>Special Rematch</span>'
                : entry.badge ? '<img src="' + escapeHtml(entry.badgeSprite) +
                '" alt="" class="team-badge-sprite" width="16" height="16">' + escapeHtml(entry.badge) :
                '<span>' + escapeHtml(entry.role || 'Battle team') + '</span>';
            const typeLabel = entry.type ? ' · ' + escapeHtml(entry.type) + ' ' +
                escapeHtml(entry.typeLabel || (entry.type.indexOf('&') !== -1 ? 'specialists' : 'specialist')) : '';
            const battleSummary = options.length === 1
                ? ' · ' + escapeHtml(options[0].battleType)
                : ' · ' + escapeHtml(entry.hardSummary || 'Singles / Doubles 50/50');
            const encounterButton = entry.rematch
                ? (currentEncounter === 'rematch'
                    ? '<button type="button" class="team-encounter-button" data-team-encounter="regular">Regular Team</button>'
                    : '<button type="button" class="team-encounter-button team-rematch-button" data-team-encounter="rematch">Rematch · Spoiler</button>')
                : '';
            const tipsButton = entry.tips
                ? '<button type="button" class="team-encounter-button team-tips-button" data-team-tips="true">Tips</button>'
                : '';
            const progressionButtons = Array.isArray(entry.progressions) && entry.progressions.length
                ? '<div class="team-selection-block"><span class="team-selection-label">Battle stage</span><div class="team-selection-switch" role="group" aria-label="Battle stage">' +
                    entry.progressions.map(function (stage) {
                        const selected = progression && stage.id === progression.id;
                        return '<button type="button" class="team-selection-button' + (selected ? ' active' : '') +
                            '" data-team-progression="' + escapeHtml(stage.id) + '" aria-pressed="' + selected + '">' +
                            escapeHtml(stage.label) + '</button>';
                    }).join('') + '</div></div>' : '';
            const starterButtons = Array.isArray(entry.starterOptions) && entry.starterOptions.length
                ? '<div class="team-selection-block"><span class="team-selection-label">Starter path</span><div class="team-selection-switch" role="group" aria-label="Starter path">' +
                    entry.starterOptions.map(function (starter) {
                        const selected = starter === currentStarter;
                        return '<button type="button" class="team-selection-button' + (selected ? ' active' : '') +
                            '" data-team-starter="' + escapeHtml(starter) + '" aria-pressed="' + selected + '">' +
                            escapeHtml(starter) + '</button>';
                    }).join('') + '</div></div>' : '';
            const selectionControls = progressionButtons || starterButtons
                ? '<div class="team-selection-controls">' + progressionButtons + starterButtons + '</div>' : '';
            const activeStageLabel = progression ? ' · ' + escapeHtml(progression.label) : '';
            return '<div class="team-modal-header">' +
                '<div class="team-trainer-portrait">' + renderTrainerSprites(encounter) + '</div>' +
                '<div class="team-modal-title"><p class="team-kicker">' + escapeHtml(entry.gym || entry.location || '') +
                (currentEncounter === 'rematch' ? ' · Special Rematch' : '') +
                '</p><h2 id="team-modal-title">' + escapeHtml(entry.name) + '</h2>' +
                '<p class="team-badge">' + badge + typeLabel + battleSummary + activeStageLabel + '</p></div>' +
                '</div>' +
                selectionControls +
                '<div class="team-modal-controls"><div class="team-mode-switch" role="group" aria-label="Battle difficulty">' + modeButtons + '</div>' +
                '<div class="team-modal-control-actions"><p class="team-mode-label">' + modeLabel + (options.length === 1 ? ' · ' + escapeHtml(options[0].battleType) : ' · ' + escapeHtml(entry.hardSummary || '50/50 Singles / Doubles')) + '</p>' + tipsButton + encounterButton + '</div></div>' +
                renderModeOptions(encounter, options, currentMode);
        }

        function finishSpoilerDecision(allow) {
            if (!spoilerModal || !spoilerDecision) return;
            const decision = spoilerDecision;
            spoilerDecision = null;
            spoilerModal.style.display = 'none';
            spoilerModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = spoilerPreviousOverflow;
            if (!allow && window.location.hash === '#stella') {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
            if (spoilerPreviousFocus) spoilerPreviousFocus.focus();
            decision(allow);
        }

        function requestSpoilerConfirmation(id, card, encounter) {
            if (!spoilerModal || !spoilerNo || !spoilerYes) {
                const message = encounter === 'rematch'
                    ? 'SPOILER: this is a special Gym Leader rematch. Do you want to continue?'
                    : 'SPOILER: this is the Champion battle. Do you want to continue?';
                if (window.confirm(message)) {
                    openTeam(id, card, encounter, true);
                }
                return;
            }
            const spoilerTitle = document.getElementById('spoiler-modal-title');
            const spoilerQuestion = document.querySelector('.spoiler-question');
            if (spoilerTitle) spoilerTitle.textContent = encounter === 'rematch' ? 'Special Rematch' : 'Champion Battle';
            if (spoilerQuestion) {
                spoilerQuestion.textContent = encounter === 'rematch'
                    ? 'This is a special Gym Leader rematch. Do you want to continue?'
                    : 'This is the Champion battle. Do you want to continue?';
            }
            spoilerPreviousFocus = document.activeElement;
            spoilerPreviousOverflow = document.body.style.overflow;
            spoilerDecision = function (allow) {
                if (allow) openTeam(id, card, encounter, true);
            };
            spoilerModal.style.display = 'flex';
            spoilerModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            spoilerYes.focus();
        }

        function openTeam(id, card, encounter, skipSpoiler) {
            const entry = entriesById.get(String(id));
            if (!entry) return;
            if ((entry.role === 'Champion' || encounter === 'rematch') && !skipSpoiler) {
                requestSpoilerConfirmation(id, card, encounter);
                return;
            }
            if (!isOpen) {
                previousFocus = card || document.activeElement;
                previousOverflow = document.body.style.overflow;
            }
            currentLeader = entry;
            currentMode = 'casual';
            currentEncounter = encounter;
            currentProgression = entry.progressions && entry.progressions.length ? entry.progressions[0].id : null;
            currentStarter = entry.starterOptions && entry.starterOptions.length ? entry.starterOptions[0] : null;
            modalBody.innerHTML = renderTeam(entry);
            modal.style.display = 'flex';
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            isOpen = true;
            updateTeamNavigation();
            modal.querySelector('.modal-content').scrollTop = 0;
            closeButton.focus();
        }

        function navigateTeam(direction) {
            if (!isOpen || tipsOpen || !currentLeader) return;
            const index = teamEntryIds.indexOf(currentLeader.id);
            const nextIndex = index + direction;
            if (index === -1 || nextIndex < 0 || nextIndex >= teamEntryIds.length) return;
            const nextId = teamEntryIds[nextIndex];
            const nextCard = teamCards.find(function (card) {
                return card.dataset.leaderId === nextId;
            });
            openTeam(nextId, nextCard, 'regular', false);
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

        function openTips(id, button) {
            const entry = entriesById.get(String(id));
            if (!tipsModal || !tipsBody || !entry || !entry.tips) return;
            tipsPreviousFocus = button || document.activeElement;
            tipsPreviousOverflow = document.body.style.overflow;
            tipsBody.innerHTML = renderTips(entry);
            tipsModal.style.display = 'flex';
            tipsModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            tipsOpen = true;
            closeTipsButton.focus();
        }

        function closeTips() {
            if (!tipsOpen || !tipsModal || !tipsBody) return;
            tipsModal.style.display = 'none';
            tipsModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = tipsPreviousOverflow;
            tipsBody.innerHTML = '';
            tipsOpen = false;
            if (tipsPreviousFocus) tipsPreviousFocus.focus();
        }

        teamCards.forEach(function (card) {
            card.addEventListener('click', function () {
                openTeam(card.dataset.leaderId, card, 'regular', false);
            });
        });

        if (previousTeamButton && nextTeamButton) {
            previousTeamButton.addEventListener('click', function () { navigateTeam(-1); });
            nextTeamButton.addEventListener('click', function () { navigateTeam(1); });
        }

        if (spoilerNo && spoilerYes) {
            spoilerNo.addEventListener('click', function () { finishSpoilerDecision(false); });
            spoilerYes.addEventListener('click', function () { finishSpoilerDecision(true); });
            spoilerModal.addEventListener('click', function (event) {
                if (event.target === spoilerModal) finishSpoilerDecision(false);
            });
        }

        const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ''));
        if (hashId && entriesById.has(hashId)) {
            const hashCard = teamCards
                .find(function (card) { return card.dataset.leaderId === hashId; });
            openTeam(hashId, hashCard, 'regular', false);
        }

        modalBody.addEventListener('click', function (event) {
            const tipsButton = event.target.closest('[data-team-tips]');
            const modeButton = event.target.closest('[data-team-mode]');
            const encounterButton = event.target.closest('[data-team-encounter]');
            const progressionButton = event.target.closest('[data-team-progression]');
            const starterButton = event.target.closest('[data-team-starter]');
            if (tipsButton && currentLeader) {
                openTips(currentLeader.id, tipsButton);
                return;
            }
            if (encounterButton && currentLeader) {
                const encounter = encounterButton.dataset.teamEncounter;
                if (encounter === 'rematch') {
                    requestSpoilerConfirmation(currentLeader.id, encounterButton, 'rematch');
                } else {
                    currentEncounter = 'regular';
                    modalBody.innerHTML = renderTeam(currentLeader);
                    modal.querySelector('.modal-content').scrollTop = 0;
                    modalBody.querySelector('[data-team-encounter="regular"]').focus();
                }
                return;
            }
            if (progressionButton && currentLeader) {
                currentProgression = progressionButton.dataset.teamProgression;
                modalBody.innerHTML = renderTeam(currentLeader);
                modal.querySelector('.modal-content').scrollTop = 0;
                modalBody.querySelector('[data-team-progression="' + currentProgression + '"]').focus();
                return;
            }
            if (starterButton && currentLeader) {
                currentStarter = starterButton.dataset.teamStarter;
                modalBody.innerHTML = renderTeam(currentLeader);
                modal.querySelector('.modal-content').scrollTop = 0;
                modalBody.querySelector('[data-team-starter="' + currentStarter + '"]').focus();
                return;
            }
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
        if (closeTipsButton && tipsModal) {
            closeTipsButton.addEventListener('click', closeTips);
            tipsModal.addEventListener('click', function (event) {
                if (event.target === tipsModal) closeTips();
            });
        }
        document.addEventListener('keydown', function (event) {
            if (spoilerDecision) {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    finishSpoilerDecision(false);
                }
                return;
            }
            if (!isOpen && !tipsOpen) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                if (tipsOpen) closeTips();
                else closeModal();
            } else if (isOpen && !tipsOpen && event.key === 'ArrowLeft') {
                event.preventDefault();
                navigateTeam(-1);
            } else if (isOpen && !tipsOpen && event.key === 'ArrowRight') {
                event.preventDefault();
                navigateTeam(1);
            } else if (event.key === 'Tab') {
                const activeModal = tipsOpen ? tipsModal : modal;
                const focusable = Array.from(activeModal.querySelectorAll('button, [href], [tabindex="0"]'))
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
