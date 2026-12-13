// Pokémon: Hoenn's Last Wish — site interactions
// V3: split navigation + stable screenshot slideshow

document.addEventListener('DOMContentLoaded', function () {
    /* =====================================================
       MOBILE NAVIGATION
       ===================================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-links');

    function closeNavigation() {
        if (!navMenu || !hamburger) return;

        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open navigation menu');

        const icon = hamburger.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            const isOpen = navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(isOpen));
            hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');

            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !isOpen);
                icon.classList.toggle('fa-times', isOpen);
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                closeNavigation();
                hamburger.focus();
            }
        });

        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.innerWidth <= 900) {
                    closeNavigation();
                }
            });
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 900) {
                closeNavigation();
            }
        });
    }

    // Keep native fragment navigation so links can be shared and revisited.
    function updateSection() {
        const guide = document.getElementById('installation-guide');
        if (guide && location.hash === '#installation-guide') guide.open = true;
        if (document.getElementById('home')) {
            const current = ['#screenshots', '#applypatch'].includes(location.hash) ? location.hash
                : ['#download', '#installation-guide'].includes(location.hash) ? '#applypatch' : '#home';
            document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
                const active = link.hash === current;
                link.classList.toggle('active', active);
                if (active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        }
        if (!document.getElementById('faq')) return;
        const question = document.getElementById(location.hash.slice(1));
        if (question?.matches('#faq details')) question.open = true;
        const current = location.hash.startsWith('#faq') ? 'quality-of-life.html#faq' : 'quality-of-life.html';
        document.querySelectorAll('.nav-menu a[href^="quality-of-life"]').forEach(link => {
            const active = link.getAttribute('href') === current;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    updateSection();
    window.addEventListener('hashchange', updateSection);
    document.getElementById('how-to-apply-btn')?.addEventListener('click', () => {
        document.getElementById('installation-guide').open = true;
    });

    /* =====================================================
       JIRACHI + CELEBI HEADER HOVER IMAGE
       ===================================================== */
    const animatedHeaderImage = document.querySelector('.animated-header-img');

    if (animatedHeaderImage) {
        const normalImage = animatedHeaderImage.dataset.normal;
        const hoverImage = animatedHeaderImage.dataset.hover;

        if (normalImage && hoverImage) {
            animatedHeaderImage.addEventListener('mouseenter', function () {
                animatedHeaderImage.src = hoverImage;
            });

            animatedHeaderImage.addEventListener('mouseleave', function () {
                animatedHeaderImage.src = normalImage;
            });
        }
    }

    /* =====================================================
       LIGHT / DARK MODE
       ===================================================== */
    const themeToggle = document.getElementById('themeToggle');
    let savedTheme;
    try { savedTheme = localStorage.getItem('hlw-theme'); } catch { /* Storage disabled. */ }

    function updateThemeButton() {
        if (!themeToggle) return;

        const lightMode = document.body.classList.contains('light-mode');
        const label = lightMode ? 'Switch to dark mode' : 'Switch to light mode';
        themeToggle.setAttribute('aria-label', label);
        themeToggle.title = label;
        themeToggle.querySelector('i').className = lightMode ? 'fas fa-moon' : 'fas fa-sun';
    }

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const lightMode = document.body.classList.toggle('light-mode');
            try { localStorage.setItem('hlw-theme', lightMode ? 'light' : 'dark'); } catch { /* Session only. */ }
            updateThemeButton();
        });
    }

    /* =====================================================
       TEAM CATEGORY CARD NAVIGATION
       ===================================================== */
    document.querySelectorAll('.team-category-card[data-category-href]').forEach(function (card) {
        function openCategory() {
            window.location.href = card.dataset.categoryHref;
        }

        card.addEventListener('click', function (event) {
            if (event.target.closest('a')) return;
            openCategory();
        });

        card.addEventListener('keydown', function (event) {
            if (event.target.closest('a')) return;
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            openCategory();
        });
    });

    /* =====================================================
       SCREENSHOT SLIDESHOW
       =====================================================

       Only ONE autoplay timeout exists at a time.
       Manual navigation cancels/resets it, so rapid clicks
       cannot create a stack of timers that later fires quickly.
       ===================================================== */
    const slideshowImage = document.getElementById('slideshow-image');
    const previousButton = document.getElementById('prev-slide');
    const nextButton = document.getElementById('next-slide');
    const slideshowContainer = document.querySelector('.slideshow-container');

    if (slideshowImage && previousButton && nextButton) {
        const screenshots = [0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
            .map(number => 'images/screenshots/Pokemon_HLW-' + number + '.png');
        const AUTOPLAY_DELAY = 6500;
        const CLICK_GUARD_MS = 160;

        // One cache token per page load:
        // forces a fresh screenshot set after a new deploy,
        // but still lets the browser cache images during this visit.
        const cacheToken = Date.now().toString(36);

        let currentSlide = 0;
        let autoplayTimer = null;
        let lastManualNavigation = 0;
        let transitionId = 0;
        let slideshowHovered = false;

        function urlFor(path) {
            return path + '?v=' + cacheToken;
        }

        function normalizeIndex(index) {
            return (index + screenshots.length) % screenshots.length;
        }

        function preload(index) {
            const preloadImage = new Image();
            preloadImage.src = urlFor(screenshots[normalizeIndex(index)]);
        }

        function renderSlide(index) {
            currentSlide = normalizeIndex(index);
            const thisTransition = ++transitionId;
            const nextSrc = urlFor(screenshots[currentSlide]);

            slideshowImage.classList.add('is-switching');

            // Preload before swapping to avoid a blank flash.
            const loader = new Image();

            loader.onload = function () {
                if (thisTransition !== transitionId) return;

                slideshowImage.src = nextSrc;
                slideshowImage.alt =
                    'In-Game Screenshot ' +
                    (currentSlide + 1) +
                    ' of ' +
                    screenshots.length;

                requestAnimationFrame(function () {
                    slideshowImage.classList.remove('is-switching');
                });

                preload(currentSlide + 1);
                preload(currentSlide - 1);
            };

            loader.onerror = function () {
                if (thisTransition !== transitionId) return;

                slideshowImage.classList.remove('is-switching');
                console.error(
                    'Screenshot not found:',
                    screenshots[currentSlide],
                    'Check filename capitalization on GitHub Pages.'
                );
            };

            loader.src = nextSrc;
        }

        function stopAutoplay() {
            if (autoplayTimer !== null) {
                clearTimeout(autoplayTimer);
                autoplayTimer = null;
            }
        }

        function scheduleAutoplay() {
            stopAutoplay();

            if (document.hidden || slideshowHovered || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            autoplayTimer = window.setTimeout(function () {
                renderSlide(currentSlide + 1);
                scheduleAutoplay();
            }, AUTOPLAY_DELAY);
        }

        function manualMove(direction) {
            const now = Date.now();

            // Prevent click-spam from creating visual/event queues.
            if (now - lastManualNavigation < CLICK_GUARD_MS) {
                return;
            }

            lastManualNavigation = now;
            stopAutoplay();
            renderSlide(currentSlide + direction);
            scheduleAutoplay();
        }

        previousButton.addEventListener('click', function () {
            manualMove(-1);
        });

        nextButton.addEventListener('click', function () {
            manualMove(1);
        });

        if (slideshowContainer) {
            slideshowContainer.addEventListener('mouseenter', function () {
                slideshowHovered = true;
                stopAutoplay();
            });

            slideshowContainer.addEventListener('mouseleave', function () {
                slideshowHovered = false;
                scheduleAutoplay();
            });
        }

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stopAutoplay();
            } else {
                scheduleAutoplay();
            }
        });

        // Start from screenshot 0 and ensure the current deployment is used.
        renderSlide(0);
        scheduleAutoplay();
    }

    /* =====================================================
       DOWNLOAD COUNTER
       ===================================================== */
    const downloadCount = document.getElementById('download-counter-value');

    if (downloadCount) {
        // HackDex reports its own download total separately from this site's counter.
        const hackdexDownloads = 4400;
        const localSiteCountKey = 'hlw-site-download-count';
        const counterUrl =
            'https://counterapi.com/api/hoenns-last-wish/download/total';

        function getRememberedSiteCount() {
            try {
                const value = Number(window.localStorage.getItem(localSiteCountKey));
                return Number.isFinite(value) && value >= 0 ? value : 0;
            } catch (error) {
                return 0;
            }
        }

        function rememberSiteCount(value) {
            try {
                window.localStorage.setItem(localSiteCountKey, String(value));
            } catch (error) {
                // Continue normally when storage is unavailable or blocked.
            }
        }

        function displayDownloadCount(value) {
            const serverSiteCount = Number(value);

            if (Number.isFinite(serverSiteCount) && serverSiteCount >= 0) {
                const siteCount = Math.max(serverSiteCount, getRememberedSiteCount());
                rememberSiteCount(siteCount);
                const totalCount = siteCount + hackdexDownloads;
                downloadCount.textContent = totalCount.toLocaleString('en-US');
                downloadCount.removeAttribute('title');
            }
        }

        function refreshDownloadCount() {
            return fetch(counterUrl + '?readOnly=true&_=' + Date.now(), {
                cache: 'no-store',
                credentials: 'omit'
            })
                .then(function (response) {
                    if (!response.ok) throw new Error('Counter request failed.');
                    return response.json();
                })
                .then(function (data) {
                    displayDownloadCount(data.value);
                })
                .catch(function () {
                    if (downloadCount.textContent === 'Loading…') {
                        const rememberedSiteCount = getRememberedSiteCount();
                        downloadCount.textContent = rememberedSiteCount > 0
                            ? (hackdexDownloads + rememberedSiteCount).toLocaleString('en-US')
                            : hackdexDownloads.toLocaleString('en-US') + '+';
                        downloadCount.title = 'The site counter could not be loaded; HackDex downloads are included.';
                    }
                });
        }

        refreshDownloadCount();
        window.setInterval(refreshDownloadCount, 30000);
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) refreshDownloadCount();
        });

        function trackDownload() {
            fetch(counterUrl, {
                method: 'GET',
                mode: 'cors',
                cache: 'no-store',
                credentials: 'omit',
                keepalive: true
            })
                .then(function (response) {
                    if (!response.ok) throw new Error('Counter update failed.');
                    return response.json();
                })
                .then(function (data) {
                    displayDownloadCount(data.value);
                })
                .catch(function () {
                    // Keep the page usable if the external counter is unavailable.
                });
        }

        window.HLWDownloadCounter = { track: trackDownload };

        document.addEventListener('click', function (event) {
            const link = event.target instanceof Element
                ? event.target.closest('a[href]')
                : null;

            if (!link) return;

            const href = link.href;
            const isTrackedDownload =
                href.startsWith('https://drive.google.com/drive/folders/') ||
                href.startsWith('https://www.hackdex.app/hack/hoenns-last-wish');

            if (isTrackedDownload) {
                trackDownload();
            }
        }, true);
    }
});
