/**
 * Nexus Landing Page JavaScript
 * Interactive features and animations
 */

// ==================== DOM LOADED ====================
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initCounterAnimation();
    initScrollAnimations();
    initSmoothScroll();
});

// ==================== NAVBAR SCROLL EFFECT ====================
function initNavbar() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
}

// ==================== COUNTER ANIMATION ====================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Animation speed
    let hasAnimated = false;

    const animateCounters = () => {
        if (hasAnimated) return;

        const statsSection = document.querySelector('.stats-section');
        const statsSectionTop = statsSection.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight * 0.8;

        if (statsSectionTop < triggerPoint) {
            hasAnimated = true;

            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                const increment = target / speed;
                let current = 0;

                const updateCounter = () => {
                    current += increment;

                    if (current < target) {
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
            });
        }
    };

    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Check on load
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        observer.observe(card);
    });

    // Observe tech cards
    const techCards = document.querySelectorAll('.tech-card');
    techCards.forEach(card => {
        observer.observe(card);
    });
}

// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const offsetTop = target.offsetTop - 80; // Account for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Update URL without triggering scroll
                history.pushState(null, null, href);
            }
        });
    });
}

// ==================== DEMO TAB SWITCHING ====================
const demoTabs = document.querySelectorAll('#demoTabs button');
demoTabs.forEach(tab => {
    tab.addEventListener('shown.bs.tab', function(e) {
        // Add entrance animation to tab content
        const targetPane = document.querySelector(e.target.getAttribute('data-bs-target'));
        if (targetPane) {
            targetPane.classList.add('fade-in-up');
        }
    });
});

// ==================== PARALLAX EFFECT ====================
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');

    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ==================== FLOATING CARDS ANIMATION ====================
const floatingCards = document.querySelectorAll('.floating-card');
floatingCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.5}s`;
});

// ==================== INTERSECTION OBSERVER FOR SECTIONS ====================
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// ==================== MOBILE MENU CLOSE ON SCROLL ====================
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const navbarCollapse = document.querySelector('.navbar-collapse');

    if (scrollTop > lastScrollTop && window.innerWidth < 992) {
        // Scrolling down - close mobile menu if open
        if (navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }
    }

    lastScrollTop = scrollTop;
});

// ==================== FEATURE CARD HOVER EFFECTS ====================
const featureCardsHover = document.querySelectorAll('.feature-card');
featureCardsHover.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== TECH CARD STAGGER ANIMATION ====================
const techCardsAnim = document.querySelectorAll('.tech-card');
const techObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            techObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

techCardsAnim.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    techObserver.observe(card);
});

// ==================== CTA BUTTON PULSE EFFECT ====================
const ctaButton = document.querySelector('.cta-box .btn');
if (ctaButton) {
    setInterval(() => {
        ctaButton.style.transform = 'scale(1.05)';
        setTimeout(() => {
            ctaButton.style.transform = 'scale(1)';
        }, 200);
    }, 3000);
}

// ==================== STATS SECTION APPEAR ON SCROLL ====================
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const statsCards = statsSection.querySelectorAll('.stat-card');

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });

    statsCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.9)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        statsObserver.observe(card);
    });
}

// ==================== DEMO TAB FADE IN ====================
const tabPanes = document.querySelectorAll('.tab-pane');
tabPanes.forEach(pane => {
    pane.style.transition = 'opacity 0.3s ease';
});

// ==================== BROWSER MOCKUP ANIMATION ====================
const browserMockups = document.querySelectorAll('.browser-mockup');
const mockupObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
            mockupObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

browserMockups.forEach(mockup => {
    mockup.style.opacity = '0';
    mockup.style.transform = 'translateY(50px) scale(0.95)';
    mockup.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    mockupObserver.observe(mockup);
});

// ==================== CONSOLE MESSAGE ====================
console.log('%c🚀 Nexus Admin Dashboard', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cBuilt with Bootstrap 5 & Modern Web Technologies', 'font-size: 12px; color: #6b7280;');
console.log('%cExplore the features at: ' + window.location.href, 'font-size: 12px; color: #10b981;');

// ==================== PERFORMANCE MONITORING ====================
window.addEventListener('load', function() {
    // Log page load time
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log(`%c⚡ Page loaded in ${loadTime}ms`, 'color: #f59e0b; font-weight: bold;');
});

// ==================== EASTER EGG ====================
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1, konamiCode.length - konamiPattern.length);

    if (konamiCode.join('') === konamiPattern.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s linear infinite';

    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
        document.body.style.animation = '';
        style.remove();
    }, 5000);

    console.log('%c🎉 You found the easter egg!', 'font-size: 20px; color: #ec4899;');
}
