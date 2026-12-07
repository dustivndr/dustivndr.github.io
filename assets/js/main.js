document.addEventListener('DOMContentLoaded', () => {
    // Helper for non-blocking Y2K system notifications
    const toastEl = document.getElementById('y2kToast');
    let toastTimer;
    function showSystemToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
    }

    // 1. Live Status.gadget Responsive Accordion (Open > 880px, Closed <= 880px by default)
    const liveStatusHeader = document.getElementById('liveStatusHeader');
    const liveStatusToggle = document.getElementById('liveStatusToggle');
    const liveStatusBody = document.getElementById('liveStatusBody');

    function setAccordionState(isOpen) {
        if (!liveStatusBody || !liveStatusToggle) return;
        liveStatusBody.classList.toggle('collapsed', !isOpen);
        liveStatusToggle.setAttribute('aria-expanded', String(isOpen));
        liveStatusToggle.textContent = isOpen ? '▲' : '▼';
    }

    // Set initial state based on screen width on page load
    setAccordionState(window.innerWidth > 880);

    if (liveStatusHeader && liveStatusToggle) {
        liveStatusHeader.addEventListener('click', (e) => {
            e.stopPropagation();
            const currentlyOpen = liveStatusToggle.getAttribute('aria-expanded') === 'true';
            setAccordionState(!currentlyOpen);
        });
    }

    // 2. Responsive Hamburger Menu Drawer & Section Smooth Scroll
    const topNavbar = document.getElementById('topNavbar');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');
    const navTabs = document.querySelectorAll('.nav-tab');
    const mobileNavBtns = document.querySelectorAll('.mobile-nav-item[data-target]');

    function closeMobileDrawer() {
        if (!mobileNavDrawer || !hamburgerBtn) return;
        mobileNavDrawer.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
    }

    if (hamburgerBtn && mobileNavDrawer) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mobileNavDrawer.classList.toggle('open');
            hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (e) => {
            if (topNavbar && !topNavbar.contains(e.target)) {
                closeMobileDrawer();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 880) {
                closeMobileDrawer();
            }
        });
    }

    function navigateToSection(targetId) {
        navTabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-target') === targetId));
        mobileNavBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-target') === targetId));

        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            const yOffset = -76;
            const y = targetEl.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });

            targetEl.classList.remove('window-highlight');
            void targetEl.offsetWidth;
            targetEl.classList.add('window-highlight');
        }
        closeMobileDrawer();
    }

    navTabs.forEach(tab => {
        tab.addEventListener('click', () => navigateToSection(tab.getAttribute('data-target')));
    });

    mobileNavBtns.forEach(btn => {
        btn.addEventListener('click', () => navigateToSection(btn.getAttribute('data-target')));
    });

    // Discover links feedback & mobile drawer close
    document.querySelectorAll('[data-discover]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = link.getAttribute('data-discover');
            closeMobileDrawer();
            showSystemToast(`NAV // "${pageName}" page slot ready for your Jekyll URL`);
        });
    });

    // 3. Personal Things Corner — Interactive Category Filter
    const filterPills = document.querySelectorAll('.filter-pill');
    const shelfCards = document.querySelectorAll('.shelf-card');

    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            const category = pill.getAttribute('data-filter');
            shelfCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 3. Photo Dump Lightbox Viewer
    const lightbox = document.getElementById('lightbox');
    const lbTitle = document.getElementById('lbTitle');
    const lbExif = document.getElementById('lbExif');
    const lbStory = document.getElementById('lbStory');
    const lbArt = document.getElementById('lbArt');
    const lbClose = document.getElementById('lbClose');

    document.querySelectorAll('.photo-tile').forEach(tile => {
        const openPhoto = () => {
            lbTitle.textContent = tile.getAttribute('data-title');
            lbExif.textContent = tile.getAttribute('data-exif');
            lbStory.textContent = tile.getAttribute('data-story');
            lbArt.style.background = tile.getAttribute('data-bg');
            lightbox.classList.add('open');
        };
        tile.addEventListener('click', openPhoto);
        tile.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openPhoto();
            }
        });
    });

    lbClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') lightbox.classList.remove('open');
    });

    // Avatar Status Popup Mood Bubble Toggle
    const avatarWrapper = document.getElementById('avatarWrapper');
    const avatarStatusBtn = document.getElementById('avatarStatusBtn');
    if (avatarWrapper && avatarStatusBtn) {
        avatarStatusBtn.addEventListener('click', e => {
            e.stopPropagation();
            const isOpen = avatarWrapper.classList.toggle('mood-open');
            avatarStatusBtn.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', e => {
            if (!avatarWrapper.contains(e.target)) {
                avatarWrapper.classList.remove('mood-open');
                avatarStatusBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Back to Top & CV Print Action
    document.getElementById('backToTopBtn')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // document.getElementById('downloadCvBtn')?.addEventListener('click', () => {
    //     showSystemToast('SYS // Preparing printable CV snapshot...');
    //     setTimeout(() => window.print(), 350);
    // });
});