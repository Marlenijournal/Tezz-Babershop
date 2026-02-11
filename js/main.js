// ===== main.js — Entry Point =====
import { initLang, getLang, setLang } from './i18n.js';
import { initHero } from './hero.js';
import { initAbout } from './about.js';
import { initServices } from './services.js';
import { initPricing } from './pricing.js';
import { initTestimonials } from './testimonials.js';
import { initGallery } from './gallery.js';
import { initContact } from './contact.js';

// ===== INIT APP =====
document.addEventListener('DOMContentLoaded', () => {
    initLang();
    initAllSections();
    initNavbar();
    initSmoothScroll();
    initScrollReveal();
    initLangToggle();
});

// ===== INIT ALL SECTIONS =====
function initAllSections() {
    initHero();
    initAbout();
    initServices();
    initPricing();
    initTestimonials();
    initGallery();
    initContact();
}

// ===== NAVBAR =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu?.querySelectorAll('a[href^="#"]');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNav();
    });

    // Hamburger toggle
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobileLinks?.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

// ===== ACTIVE NAV HIGHLIGHT =====
function updateActiveNav() {
    const sectionIds = ['hero', 'about', 'services', 'pricing', 'testimonials', 'gallery', 'contact'];
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = id;
            }
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===== SCROLL REVEAL (Intersection Observer) =====
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all reveal elements
    function observeElements() {
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
            observer.observe(el);
        });
    }

    // Initial observe
    observeElements();

    // Re-observe after language change (since sections re-render)
    window.addEventListener('langChange', () => {
        setTimeout(observeElements, 100);
    });
}

// ===== LANGUAGE TOGGLE =====
function initLangToggle() {
    updateLangButtons();

    window.addEventListener('langChange', () => {
        updateLangButtons();
        // Re-init smooth scroll for new elements
        setTimeout(() => {
            initSmoothScroll();
        }, 100);
    });
}

function updateLangButtons() {
    const lang = getLang();
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// Expose setLang globally for inline onclick
window.switchLang = (lang) => {
    setLang(lang);
};
