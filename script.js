document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuBtn && mobileMenu) {
        const setOpen = (open) => {
            mobileMenu.classList.toggle('open', open);
            menuBtn.setAttribute('aria-expanded', String(open));
            menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        };

        menuBtn.addEventListener('click', () => {
            setOpen(!mobileMenu.classList.contains('open'));
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setOpen(false);
        });
    }

    // Menu reading demo: three short scenes with tabs, a pause button, and autoplay while on screen
    document.querySelectorAll('[data-player]').forEach((player) => {
        const tabs = [...player.querySelectorAll('.player-tab')];
        const scenes = [...player.querySelectorAll('.scene')];
        const toggle = player.querySelector('.player-toggle');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let current = 0;

        if (reduced) player.classList.add('reduced', 'paused');

        const show = (index) => {
            current = index;
            tabs.forEach((tab) => tab.setAttribute('aria-selected', 'false'));
            scenes.forEach((scene) => scene.classList.remove('is-on'));
            void player.offsetWidth; // restart the scene's animations and the tab's progress
            tabs[index].setAttribute('aria-selected', 'true');
            scenes[index].classList.add('is-on');
        };

        tabs.forEach((tab, i) => {
            tab.addEventListener('click', () => show(i));
            // The active tab fills up over the scene, then the next scene starts
            tab.querySelector('i').addEventListener('animationend', () => {
                if (i === current) show((current + 1) % scenes.length);
            });
        });

        const setPaused = (paused) => {
            player.classList.toggle('paused', paused);
            toggle.setAttribute('aria-pressed', String(paused));
            toggle.setAttribute('aria-label', paused ? 'Play the demo' : 'Pause the demo');
        };
        toggle.addEventListener('click', () => setPaused(!player.classList.contains('paused')));
        if (reduced) setPaused(true);

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(([entry]) => {
                player.classList.toggle('offscreen', !entry.isIntersecting);
            }, { threshold: 0.25 }).observe(player);
        }
    });

    // Arriving from another page at a section (e.g. /#guests): land on it once fonts and images have loaded,
    // then turn on smooth scrolling for links within the page
    window.addEventListener('load', () => {
        const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView({ block: 'start' });
        requestAnimationFrame(() => document.documentElement.classList.add('smooth'));
    }, { once: true });

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
});
