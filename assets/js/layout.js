/* =========================================================
   Cieli Limpidi - layout.js
   Shared header/footer, mobile menu, active-link tracking.
   ========================================================= */

const siteConfig = {
    name: "Cieli Limpidi",
    root: "/",
};

function getPathPrefix() {
    const path = window.location.pathname.replace(/\\/g, '/');
    return path.includes('/pages/') ? '../' : '';
}

function renderHeader() {
    const prefix = getPathPrefix();
    const existingNavbar = document.querySelector('.navbar');

    if (existingNavbar) {
        // Update links in place after SPA navigation
        const logo = existingNavbar.querySelector('.logo');
        if (logo) logo.setAttribute('href', `${prefix}index.html`);

        const navLinks = existingNavbar.querySelectorAll('.nav-links a');
        const linksData = [
            'index.html',
            'pages/storia.html',
            'pages/gallery.html'
            // 'pages/software.html' e 'pages/tutorials.html' rimossi dalla navigazione su richiesta
        ];

        navLinks.forEach((link, index) => {
            if (linksData[index]) {
                link.setAttribute('href', `${prefix}${linksData[index]}`);
            }
        });
        return;
    }

    // Initial render
    const headerHTML = `
    <a href="#main-content" class="skip-link">Salta al contenuto principale</a>
    <nav class="navbar" aria-label="Navigazione principale">
        <div class="container nav-container">
            <a href="${prefix}index.html" class="logo">Cieli Limpidi</a>

            <button class="hamburger" aria-label="Apri menu di navigazione" aria-expanded="false" aria-controls="nav-links">
                <span class="hamburger-inner" aria-hidden="true"></span>
            </button>

            <ul class="nav-links" id="nav-links">
                <li><a href="${prefix}index.html">Home</a></li>
                <li><a href="${prefix}pages/storia.html">La nostra storia</a></li>
                <li><a href="${prefix}pages/gallery.html">Galleria</a></li>
                <!-- Voci "Software" e "Tutorial" nascoste su richiesta:
                <li><a href="${prefix}pages/software.html">Software</a></li>
                <li><a href="${prefix}pages/tutorials.html">Tutorial</a></li>
                -->
            </ul>
        </div>
    </nav>
    <div class="mobile-nav-overlay" aria-hidden="true"></div>
    `;

    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    // ----- Mobile menu (single source of truth for open state) -----
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const overlay = document.querySelector('.mobile-nav-overlay');

    function setMenuOpen(open) {
        const isOpen = typeof open === 'boolean'
            ? open
            : !navLinks.classList.contains('active');

        hamburger.classList.toggle('active', isOpen);
        navLinks.classList.toggle('active', isOpen);
        overlay.classList.toggle('active', isOpen);
        document.body.classList.toggle('no-scroll', isOpen);

        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.setAttribute('aria-label', isOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione');
        overlay.setAttribute('aria-hidden', String(!isOpen));

        // Pause smooth scrolling while the menu is open
        if (window.lenis) {
            if (isOpen) window.lenis.stop();
            else window.lenis.start();
        }
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => setMenuOpen());

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false));
        });
    }

    if (overlay) {
        overlay.addEventListener('click', () => setMenuOpen(false));
    }

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' &&
            navLinks &&
            navLinks.classList.contains('active')) {
            setMenuOpen(false);
        }
    });
}

function renderFooter() {
    const old = document.querySelector('footer');
    if (old) old.remove();

    const prefix = getPathPrefix();

    const footerHTML = `
    <footer aria-label="Piè di pagina">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <h3>Cieli Limpidi</h3>
                    <p>Gruppo di astrofili abruzzesi. Passione per l'astronomia e l'astrofotografia dal cuore dell'Abruzzo.</p>
                </div>

                <div class="footer-links">
                    <h4>Navigazione</h4>
                    <ul>
                        <li><a href="${prefix}index.html">Home</a></li>
                        <li><a href="${prefix}pages/storia.html">La nostra storia</a></li>
                        <li><a href="${prefix}pages/gallery.html">Galleria</a></li>
                        <!-- Voci "Software TStar" e "Tutorial" nascoste su richiesta:
                        <li><a href="${prefix}pages/software.html">Software TStar</a></li>
                        <li><a href="${prefix}pages/tutorials.html">Tutorial</a></li>
                        -->
                    </ul>
                </div>


            </div>

            <div class="footer-bottom">
                <p>&copy; 2026 Cieli Limpidi. Tutti i diritti riservati.</p>
                <p style="margin-top: 10px; font-size: 0.8rem; opacity: 0.7;">
                    Sito realizzato da <a href="https://ft2801.github.io/Portfolio/" target="_blank" rel="noopener">Fabio Tempera</a>
                </p>
            </div>
        </div>
    </footer>
    `;

    document.body.insertAdjacentHTML('beforeend', footerHTML);
}

function updateActiveLink() {
    const currentPath = window.location.pathname.replace(/\\/g, '/');
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        const filename = href.split('/').pop();

        link.classList.remove('active');

        if (filename === 'index.html') {
            if (currentPath.endsWith('index.html') ||
                currentPath.endsWith('/') ||
                !currentPath.endsWith('.html')) {
                if (!currentPath.includes('/pages/')) {
                    link.classList.add('active');
                    return;
                }
            }
        }

        if (currentPath.includes(filename) && filename !== '') {
            link.classList.add('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    updateActiveLink();
});
