// DOM Elements
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.getElementById('navMenu');
const currentYear = document.getElementById('currentYear');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    setCurrentYear();
    initSmoothScroll();
    updateActiveLink();
    initThemeToggle();
    initBackToTop();
});

// ================================
// Mobile Menu
// ================================
function initMobileMenu() {
    if (!mobileMenuToggle || !navMenu) return;

    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');
        mobileMenuToggle.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// ================================
// Current Year
// ================================
function setCurrentYear() {
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
}

// ================================
// Smooth Scroll
// ================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Move keyboard focus too (e.g. the skip link to <main>)
                if (target.hasAttribute('tabindex')) {
                    target.focus({ preventScroll: true });
                }
            }
        });
    });
}

// ================================
// Active Navigation Link
// ================================
function updateActiveLink() {
    let current = '';
    
    sections.forEach(section => {
        if (pageYOffset >= (section.offsetTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', () => {
    requestAnimationFrame(updateActiveLink);
}, { passive: true });

// ================================
// Theme Toggle (Dark/Light)
// ================================
function initThemeToggle() {
    if (!themeToggle) return;

    // The inline script in <head> already applied the saved or system theme
    setTheme(document.documentElement.getAttribute('data-theme') || 'light');

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        try {
            localStorage.setItem('theme', newTheme);
        } catch (e) {
            // Storage unavailable (private mode); theme still applies for this visit
        }
    });
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme === 'dark' ? '#1a1a1a' : '#0066cc');
    }
}

// ================================
// Back to Top Button
// ================================
function initBackToTop() {
    if (!backToTop) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }, { passive: true });

    // Scroll to top on click
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
// Load the OpenStreetMap iframe only after the visitor asks for it (privacy)
(function initMapOnClick() {
    const box = document.querySelector('.map-placeholder');
    if (!box) return;
    const btn = box.querySelector('.btn-map');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const iframe = document.createElement('iframe');
        iframe.src = box.dataset.mapSrc;
        iframe.title = 'Χάρτης: Frigoplus, Μάνδρα';
        iframe.width = '100%';
        iframe.height = '350';
        iframe.style.border = '0';
        iframe.referrerPolicy = 'no-referrer';
        box.replaceWith(iframe);
        iframe.focus();
    });
})();
