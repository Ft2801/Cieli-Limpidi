/* =========================================================
   Cieli Limpidi - main.js
   - Lenis 1.3.x smooth scroll (skill-recommended config)
   - Preloader (1s minimum)
   - Hero carousel
   - Scroll-triggered reveals (IntersectionObserver)
   - Gallery filters
   - SPA navigation with graceful fallback
   ========================================================= */

// ----- Lenis init (skill 5.12 recommended config) --------
let lenis = null;

function initLenis() {
    if (typeof Lenis === 'undefined') return null;

    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Exposed so layout.js can pause/resume scrolling with the mobile menu
    window.lenis = lenis;
    return lenis;
}

// ----- Preloader (skill 5.10) ----------------------------
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    if (!preloader) return;

    const start = performance.now();
    const MIN_VISIBLE = 500;  // 0.5s fully visible
    const MIN_FADE    = 500;  // 0.5s fade
    const MIN_TOTAL   = MIN_VISIBLE + MIN_FADE; // 1s floor

    const hide = () => {
        const elapsed = performance.now() - start;
        const wait = Math.max(0, MIN_TOTAL - elapsed);

        setTimeout(() => {
            preloader.classList.add('is-hidden');
            // Remove from DOM after the fade
            setTimeout(() => {
                if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
            }, MIN_FADE);
        }, wait);
    };

    // Wait for window load (images, fonts, layout) but enforce the 1s floor
    if (document.readyState === 'complete') {
        hide();
    } else {
        window.addEventListener('load', hide, { once: true });
        // Safety net in case the load event never fires
        setTimeout(hide, 3000);
    }
}

// ----- Hero carousel -------------------------------------
class HeroCarousel {
    constructor() {
        this.carousel = document.querySelector('.hero-carousel-slides');
        this.currentIndex = 0;
        this.autoPlayInterval = 5500;

        if (typeof GALLERY_IMAGES === 'undefined' || !this.carousel) return;

        this.images = this.shuffleArray([...GALLERY_IMAGES]);
        this.init();
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    generateSlides() {
        if (!this.carousel) return;

        this.carousel.innerHTML = '';

        // Cap to 8 slides for performance
        const slides = this.images.slice(0, 8);

        slides.forEach((imagePath, index) => {
            const slide = document.createElement('div');
            slide.className = 'hero-carousel-slide' + (index === 0 ? ' active' : '');

            const img = document.createElement('img');
            img.src = imagePath;
            img.alt = 'Immagine della galleria Cieli Limpidi';
            img.loading = index === 0 ? 'eager' : 'lazy';

            slide.appendChild(img);
            this.carousel.appendChild(slide);
        });

        this.slides = document.querySelectorAll('.hero-carousel-slide');
    }

    init() {
        this.generateSlides();
        if (this.slides && this.slides.length > 0) {
            this.startAutoPlay();
        }
    }

    next() {
        if (!this.slides || this.slides.length === 0) return;
        this.slides[this.currentIndex].classList.remove('active');
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.slides[this.currentIndex].classList.add('active');
    }

    startAutoPlay() {
        setInterval(() => this.next(), this.autoPlayInterval);
    }
}

// ----- Page entrance animation (only on freshly mounted
//       blocks that don't already have fade-in-up) -------
function initPageAnimations() {
    const sections = document.querySelectorAll('.section, .hero, .container > *');
    sections.forEach((el, index) => {
        // Navbar children manage their own visibility (mobile menu);
        // entrance animations must not override their opacity/transform.
        if (el.closest('.navbar') || el.classList.contains('mobile-nav-overlay')) return;

        if (!el.classList.contains('float-in') &&
            !el.classList.contains('fade-in-up') &&
            !el.classList.contains('preloader')) {
            el.style.animationDelay = `${Math.min(index * 0.08, 0.4)}s`;
            el.classList.add('float-in');
        }
    });
}

// ----- Scroll-triggered reveal ---------------------------
function initScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in-up');

    if (!('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
    });

    elements.forEach(el => observer.observe(el));
}

// ----- Gallery filter logic ------------------------------
function initGalleryFilters() {
    const buttons = document.querySelectorAll('.btn-filter');
    const sections = document.querySelectorAll('.category-section');

    if (!buttons.length || !sections.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            sections.forEach(section => {
                if (filterValue === 'all' || section.getAttribute('data-category') === filterValue) {
                    section.style.display = 'block';
                    section.classList.add('visible');
                } else {
                    section.style.display = 'none';
                }
            });
        });
    });
}

// ----- Navbar scroll effect ------------------------------
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const update = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
}

// ----- DOM ready -----------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initLenis();
    new HeroCarousel();
    initPageAnimations();
    initScrollAnimations();
    initGalleryFilters();
    initNavbarScroll();
    initHashLinkSmoothScroll();
});

// ----- Hash link smooth scroll via Lenis -----------------
function initHashLinkSmoothScroll() {
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#') || href === '#') return;

        const targetId = href.substring(1);
        const target = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();

        const navbar = document.querySelector('.navbar');
        const offset = navbar ? navbar.offsetHeight + 16 : 80;

        if (lenis) {
            lenis.scrollTo(target, { offset: -offset, duration: 1.2 });
        } else {
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
}

// ----- SPA-style navigation ------------------------------
let lastPathname = window.location.pathname;

document.addEventListener('click', async (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href ||
        href.startsWith('mailto') ||
        href.startsWith('#') ||
        link.hasAttribute('download') ||
        link.target === '_blank') return;

    // Allow hash-only links to be handled by initHashLinkSmoothScroll
    if (href.startsWith('#')) return;

    const linkUrl = new URL(link.href, window.location.origin);
    const currentUrl = new URL(window.location.href);

    // Same-page hash navigation - let the hash handler take over
    if (linkUrl.pathname === currentUrl.pathname &&
        linkUrl.search === currentUrl.search &&
        linkUrl.hash) return;

    if (linkUrl.origin !== currentUrl.origin) return;
    if (href.match(/\.(png|jpg|jpeg|gif|webp|pdf)$/i)) return;
    if (window.location.protocol === 'file:') return;

    e.preventDefault();
    await navigateTo(href);
});

window.addEventListener('popstate', () => {
    const currentPathname = window.location.pathname;
    if (currentPathname === lastPathname) return;
    lastPathname = currentPathname;
    navigateTo(currentPathname, false);
});

async function navigateTo(url, pushState = true) {
    const mainContent = document.querySelector('#main-content');

    if (!mainContent) {
        window.location.href = url;
        return;
    }

    mainContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    mainContent.style.opacity = '0';
    mainContent.style.transform = 'translateY(20px)';

    await new Promise(r => setTimeout(r, 300));

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        const text = await response.text();

        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'text/html');
        const newContent = doc.querySelector('#main-content');

        if (!newContent) throw new Error('No #main-content in target page');

        if (pushState) {
            window.history.pushState({}, '', url);
            lastPathname = window.location.pathname;
        }

        document.title = doc.title;
        mainContent.innerHTML = newContent.innerHTML;

        // Scroll to top via Lenis if available
        if (lenis) {
            lenis.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo(0, 0);
        }

        if (window.renderHeader) window.renderHeader();
        if (window.renderFooter) window.renderFooter();
        if (window.updateActiveLink) window.updateActiveLink();

        requestAnimationFrame(() => {
            mainContent.style.transition = 'none';
            mainContent.style.opacity = '0';
            mainContent.style.transform = 'translateY(20px)';

            requestAnimationFrame(() => {
                mainContent.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                mainContent.style.opacity = '1';
                mainContent.style.transform = 'translateY(0)';
                initPageAnimations();
                initScrollAnimations();
                initGalleryFilters();
            });
        });

    } catch (err) {
        console.warn('SPA navigation failed, falling back to reload:', err);
        window.location.href = url;
    }
}
