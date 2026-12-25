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
       BOX ART HEADER CAROUSEL
       ===================================================== */
    const headerBoxArt = document.querySelector('.animated-header-img');

    if (headerBoxArt) {
        const boxArts = [
            'images/boxart/Pokemon_boxart_template_01.png',
            'images/boxart/Pokemon_boxart_template_02.png',
            'images/boxart/Pokemon_boxart_template_03.png'
        ];
        let currentBoxArt = 0;

        boxArts.forEach(source => {
            const preload = new Image();
            preload.src = source;
        });

        headerBoxArt.src = boxArts[currentBoxArt];
        headerBoxArt.alt = `Pokémon: Hoenn's Last Wish box art ${currentBoxArt + 1} of ${boxArts.length}`;

        window.setInterval(() => {
            currentBoxArt = (currentBoxArt + 1) % boxArts.length;
            headerBoxArt.src = boxArts[currentBoxArt];
            headerBoxArt.alt = `Pokémon: Hoenn's Last Wish box art ${currentBoxArt + 1} of ${boxArts.length}`;
        }, 4000);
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
    const slideshowImages = Array.from(document.querySelectorAll('.slideshow-image'));
    const previousButton = document.getElementById('prev-slide');
    const nextButton = document.getElementById('next-slide');
    const slideshowTrack = document.querySelector('.simple-slideshow');

    if (slideshowImages.length === 3 && slideshowTrack && previousButton && nextButton) {
        const screenshots = Array.from({ length: 21 }, (_, index) =>
            'images/screenshots/gif0' + (index + 1) + '.gif');
        const IDLE_DELAY = 60000;
        const CLICK_GUARD_MS = 160;

        // One cache token per page load: fresh media after a deploy, cached during this visit.
        const cacheToken = Date.now().toString(36);

        let currentSlide = 0;
        let idleTimer = null;
        let lastManualNavigation = 0;
        let transitionId = 0;

        function urlFor(path) {
            return path + '?v=' + cacheToken;
        }

        function normalizeIndex(index) {
            return (index + screenshots.length) % screenshots.length;
        }

        function getVisibleSlideCount() {
            const count = slideshowImages.filter(image =>
                window.getComputedStyle(image).display !== 'none').length;
            return count || 1;
        }

        function preload(index) {
            const preloadImage = new Image();
            preloadImage.src = urlFor(screenshots[normalizeIndex(index)]);
        }

        function renderSlide(index) {
            currentSlide = normalizeIndex(index);
            const thisTransition = ++transitionId;
            const visibleSlides = slideshowImages.map((image, offset) => {
                const slideIndex = normalizeIndex(currentSlide + offset);
                return {
                    image,
                    slideIndex,
                    src: urlFor(screenshots[slideIndex])
                };
            });

            slideshowImages.forEach(image => image.classList.add('is-switching'));

            // Load the complete three-image group before swapping, avoiding a blank frame.
            Promise.all(visibleSlides.map(slide => new Promise((resolve, reject) => {
                const loader = new Image();
                loader.onload = resolve;
                loader.onerror = () => reject(slide);
                loader.src = slide.src;
            }))).then(() => {
                if (thisTransition !== transitionId) return;

                visibleSlides.forEach(({ image, slideIndex, src }) => {
                    image.src = src;
                    image.alt = 'In-Game Screenshot ' + (slideIndex + 1) + ' of ' + screenshots.length;
                });

                requestAnimationFrame(() => {
                    slideshowImages.forEach(image => image.classList.remove('is-switching'));
                });

                preload(currentSlide + slideshowImages.length);
                preload(currentSlide - 1);
            }).catch(slide => {
                if (thisTransition !== transitionId) return;

                slideshowImages.forEach(image => image.classList.remove('is-switching'));
                console.error('GIF not found:', screenshots[slide.slideIndex],
                    'Check filename capitalization on the site.');
            });
        }

        function stopIdleTimer() {
            if (idleTimer !== null) {
                clearTimeout(idleTimer);
                idleTimer = null;
            }
        }

        function scheduleIdleAdvance() {
            stopIdleTimer();

            if (document.hidden || !document.hasFocus() || activePointerId !== null ||
                window.matchMedia('(prefers-reduced-motion: reduce)').matches)
                return;

            idleTimer = window.setTimeout(function () {
                renderSlide(currentSlide + getVisibleSlideCount());
                scheduleIdleAdvance();
            }, IDLE_DELAY);
        }

        function manualMove(direction) {
            const now = Date.now();
            if (now - lastManualNavigation < CLICK_GUARD_MS) return;

            lastManualNavigation = now;
            stopIdleTimer();
            renderSlide(currentSlide + direction);
            scheduleIdleAdvance();
        }

        previousButton.addEventListener('click', () => manualMove(-1));
        nextButton.addEventListener('click', () => manualMove(1));

        slideshowImages.forEach(image => { image.draggable = false; });
        let activePointerId = null;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragDeltaX = 0;
        let isHorizontalDrag = false;

        function finishDrag(event, allowSlideChange) {
            if (activePointerId !== event.pointerId) return;

            if (allowSlideChange)
                dragDeltaX = event.clientX - dragStartX;
            const threshold = Math.max(18, slideshowTrack.clientWidth * 0.015);
            const shouldChangeSlide = allowSlideChange && isHorizontalDrag && Math.abs(dragDeltaX) >= threshold;

            slideshowTrack.classList.remove('is-dragging');
            slideshowTrack.style.transform = '';
            activePointerId = null;
            isHorizontalDrag = false;

            if (shouldChangeSlide) {
                const direction = dragDeltaX < 0 ? 1 : -1;
                manualMove(direction * getVisibleSlideCount());
            }
            scheduleIdleAdvance();
        }

        slideshowTrack.addEventListener('pointerdown', function (event) {
            if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;

            activePointerId = event.pointerId;
            dragStartX = event.clientX;
            dragStartY = event.clientY;
            dragDeltaX = 0;
            isHorizontalDrag = false;
            stopIdleTimer();
            slideshowTrack.setPointerCapture(event.pointerId);
        });

        slideshowTrack.addEventListener('pointermove', function (event) {
            if (activePointerId !== event.pointerId) return;

            dragDeltaX = event.clientX - dragStartX;
            const deltaY = event.clientY - dragStartY;

            if (!isHorizontalDrag) {
                if (Math.max(Math.abs(dragDeltaX), Math.abs(deltaY)) < 8) return;
                if (Math.abs(deltaY) >= Math.abs(dragDeltaX)) {
                    finishDrag(event, false);
                    return;
                }

                isHorizontalDrag = true;
                slideshowTrack.classList.add('is-dragging');
            }

            slideshowTrack.style.transform = 'translate3d(' + dragDeltaX + 'px, 0, 0)';
        });

        window.addEventListener('pointerup', event => finishDrag(event, true));
        window.addEventListener('pointercancel', event => finishDrag(event, false));

        ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach(eventName => {
            document.addEventListener(eventName, scheduleIdleAdvance, { passive: true });
        });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stopIdleTimer();
            else scheduleIdleAdvance();
        });
        window.addEventListener('blur', stopIdleTimer);
        window.addEventListener('focus', scheduleIdleAdvance);

        renderSlide(0);
        scheduleIdleAdvance();
    }

    /* =====================================================
       DOWNLOAD COUNTER
       ===================================================== */
    const downloadCount = document.getElementById('download-counter-value');

    if (downloadCount) {
        // HackDex reports its own download total separately from this site's counter.
        const hackdexDownloads = 5300;
        const localSiteCountKey = 'hlw-d1-download-count';
        const counterUrl =
            '/api/downloads';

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
            const serverSiteCount = Number(value.site);

            if (Number.isFinite(serverSiteCount) && serverSiteCount >= 0) {
                const siteCount = Math.max(serverSiteCount, getRememberedSiteCount());
                rememberSiteCount(siteCount);
                const totalCount = siteCount + Number(value.hackdex);
                downloadCount.textContent = totalCount.toLocaleString('en-US');
                downloadCount.removeAttribute('title');
            }
        }

        function refreshDownloadCount() {
            return fetch(counterUrl, {
                cache: 'no-store',
                credentials: 'omit'
            })
                .then(function (response) {
                    if (!response.ok) throw new Error('Counter request failed.');
                    return response.json();
                })
                .then(function (data) {
                    displayDownloadCount(data);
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
        window.setInterval(refreshDownloadCount, 120000);
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) refreshDownloadCount();
        });

        function trackDownload() {
            fetch(counterUrl, {
                method: 'POST',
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
                    displayDownloadCount(data);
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
                href.startsWith('https://drive.google.com/drive/folders/');

            if (isTrackedDownload) {
                trackDownload();
            }
        }, true);
    }
});
