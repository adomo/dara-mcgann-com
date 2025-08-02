// Professional Portfolio JavaScript
// Sidebar Navigation
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarClose = document.getElementById('sidebarClose');
const mainContent = document.getElementById('mainContent');

// Open sidebar
menuToggle.addEventListener('click', () => {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
    mainContent.classList.add('sidebar-open');
    menuToggle.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scroll when sidebar is open
});

// Close sidebar
function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    mainContent.classList.remove('sidebar-open');
    menuToggle.classList.remove('active');
    document.body.style.overflow = 'auto';
}

sidebarClose.addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

// Close sidebar when clicking on navigation links
document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', (e) => {
        closeSidebar();
        
        // Smooth scroll to section
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            setTimeout(() => {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 300); // Wait for sidebar to close
        }
    });
});

// Animated Role Rotation
const roles = [
    'Senior Engineering Manager',
    'Platform Engineer',
    'SRE Lead',
    'AI Enthusiast',
    'Technology Leader',
    'Problem Solver'
];

const rotatingRoleElement = document.getElementById('rotatingRole');
let currentRoleIndex = 0;

function typeWriter(text, element, callback) {
    element.textContent = '';
    element.classList.add('typing');
    
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            element.classList.remove('typing');
            if (callback) callback();
        }
    }, 100);
}

function eraseText(element, callback) {
    const text = element.textContent;
    let i = text.length;
    
    const timer = setInterval(() => {
        if (i > 0) {
            element.textContent = text.substring(0, i - 1);
            i--;
        } else {
            clearInterval(timer);
            if (callback) callback();
        }
    }, 50);
}

function rotateRole() {
    const currentRole = roles[currentRoleIndex];
    
    eraseText(rotatingRoleElement, () => {
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        setTimeout(() => {
            typeWriter(roles[currentRoleIndex], rotatingRoleElement, () => {
                setTimeout(rotateRole, 3000); // Wait 3 seconds before next rotation
            });
        }, 500);
    });
}

// Start role rotation after initial load
window.addEventListener('load', () => {
    setTimeout(() => {
        rotateRole();
    }, 2000); // Start after 2 seconds
});

// Smooth Scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
const header = document.querySelector('.header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // Add/remove background based on scroll position
    if (currentScrollY > 100) {
        header.style.backgroundColor = 'rgba(250, 248, 240, 0.98)';
        header.style.backdropFilter = 'blur(15px)';
        header.style.boxShadow = '0 2px 20px rgba(54, 69, 79, 0.1)';
    } else {
        header.style.backgroundColor = 'rgba(250, 248, 240, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
        header.style.boxShadow = 'none';
    }
    
    lastScrollY = currentScrollY;
});

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Apply fade-in animation to sections and cards
window.addEventListener('load', () => {
    const elementsToAnimate = document.querySelectorAll(`
        .about-content,
        .experience-item,
        .project-card,
        .topic-item,
        .contact-methods
    `);
    
    elementsToAnimate.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index * 0.1}s`; // Stagger animations
        observer.observe(el);
    });
});

// Enhanced Project Card Interactions
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
        this.style.boxShadow = '0 20px 40px rgba(54, 69, 79, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(-4px)';
        this.style.boxShadow = '0 10px 15px -3px rgba(54, 69, 79, 0.1)';
    });
});

// Skills hover effect
document.querySelectorAll('.skill-item').forEach(skill => {
    skill.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.02)';
        this.style.boxShadow = '0 8px 25px rgba(160, 210, 219, 0.3)';
    });
    
    skill.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(-1px) scale(1)';
        this.style.boxShadow = 'none';
    });
});

// Topic items hover effect
document.querySelectorAll('.topic-item').forEach(topic => {
    topic.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px)';
        this.style.boxShadow = '0 15px 30px rgba(167, 199, 161, 0.2)';
    });
    
    topic.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = 'none';
    });
});

// Contact methods enhanced hover
document.querySelectorAll('.contact-method').forEach(method => {
    method.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px) scale(1.05)';
        this.style.boxShadow = '0 10px 25px rgba(160, 210, 219, 0.3)';
    });
    
    method.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(-2px) scale(1)';
        this.style.boxShadow = 'none';
    });
});

// Page Transition Effect (subtle page-turn inspired)
function createPageTransition() {
    const transitionOverlay = document.createElement('div');
    transitionOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, transparent 0%, rgba(250, 248, 240, 0.8) 50%, transparent 100%);
        z-index: 9999;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(transitionOverlay);
    
    // Trigger animation
    requestAnimationFrame(() => {
        transitionOverlay.style.opacity = '1';
        setTimeout(() => {
            transitionOverlay.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(transitionOverlay);
            }, 300);
        }, 150);
    });
}

// Trigger page transition on navigation
document.querySelectorAll('.sidebar-link, .cta-button').forEach(link => {
    link.addEventListener('click', () => {
        if (link.getAttribute('href')?.startsWith('#')) {
            createPageTransition();
        }
    });
});

// Keyboard Navigation Support
document.addEventListener('keydown', (e) => {
    // ESC to close sidebar
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        closeSidebar();
    }
    
    // Tab trap in sidebar when open
    if (sidebar.classList.contains('active') && e.key === 'Tab') {
        const focusableElements = sidebar.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll handler
const debouncedScrollHandler = debounce(() => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        header.style.backgroundColor = 'rgba(250, 248, 240, 0.98)';
        header.style.backdropFilter = 'blur(15px)';
        header.style.boxShadow = '0 2px 20px rgba(54, 69, 79, 0.1)';
    } else {
        header.style.backgroundColor = 'rgba(250, 248, 240, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
        header.style.boxShadow = 'none';
    }
}, 16); // ~60fps

window.addEventListener('scroll', debouncedScrollHandler);

// Preload critical content
window.addEventListener('load', () => {
    // Preload any fonts that might be needed
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'font';
    link.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap';
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
});

// Error handling for intersection observer
try {
    // Re-initialize observer if needed
    if ('IntersectionObserver' in window) {
        // Observer code is already above
    } else {
        // Fallback for older browsers
        document.querySelectorAll('.fade-in').forEach(el => {
            el.classList.add('visible');
        });
    }
} catch (error) {
    console.log('Animation observer not available, falling back to static display');
    document.querySelectorAll('.fade-in').forEach(el => {
        el.classList.add('visible');
    });
}

// Analytics placeholder (if you add analytics later)
function trackEvent(action, category, label) {
    // Placeholder for analytics tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
        });
    }
}

// Track navigation clicks
document.querySelectorAll('.sidebar-link, .contact-method').forEach(link => {
    link.addEventListener('click', () => {
        const section = link.getAttribute('href') || link.textContent;
        trackEvent('click', 'navigation', section);
    });
});