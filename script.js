// ================================
// MOBILE MENU TOGGLE
// ================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ================================
// NAVBAR SCROLL EFFECT
// ================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('active');
    } else {
        navbar.classList.remove('active');
    }
});

// ================================
// SCROLL ANIMATION
// ================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('.about-text, .timeline-item, .skill-category, .project-card').forEach(el => {
    el.classList.add('scroll-animate');
    observer.observe(el);
});

// ================================
// CONTACT FORM HANDLING
// ================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Create mailto link
        const mailtoLink = `mailto:vaibhavlad@email.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

        // Open mail client or show confirmation
        window.location.href = mailtoLink;

        // Show success message
        showFormFeedback('Thank you for your message! Your email client will open shortly.', 'success');

        // Reset form
        contactForm.reset();
    });
}

// Form feedback function
function showFormFeedback(message, type) {
    const feedback = document.createElement('div');
    feedback.className = `form-feedback ${type}`;
    feedback.textContent = message;
    feedback.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#00d4ff' : '#ff6b6b'};
        color: ${type === 'success' ? '#0f1419' : 'white'};
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        z-index: 2000;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(feedback);

    setTimeout(() => {
        feedback.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => feedback.remove(), 300);
    }, 3000);
}

// ================================
// SMOOTH SCROLL ANCHOR LINKS
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// SKILL BARS ANIMATION ON SCROLL
// ================================
const skillBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fillBar 1.5s ease-out forwards';
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// ================================
// ADD ANIMATION STYLE FOR FADE OUT
// ================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// ================================
// ACTIVE NAV LINK HIGHLIGHT
// ================================
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active link styling in CSS (optional enhancement)
const navLinkStyle = document.createElement('style');
navLinkStyle.textContent = `
    .nav-link.active {
        color: var(--accent-color);
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navLinkStyle);

// ================================
// PAGE LOAD ANIMATION
// ================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ================================
// TOOLTIP FOR SOCIAL ICONS
// ================================
const socialIcons = document.querySelectorAll('.social-icon, .social-icon-large');

socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', (e) => {
        const title = e.target.closest('a').getAttribute('title');
        if (title) {
            const tooltip = document.createElement('div');
            tooltip.textContent = title;
            tooltip.style.cssText = `
                position: absolute;
                background: var(--accent-color);
                color: var(--primary-bg);
                padding: 0.5rem 0.75rem;
                border-radius: 5px;
                font-size: 0.8rem;
                font-weight: 600;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
                animation: fadeInUp 0.3s ease-out;
            `;
            document.body.appendChild(tooltip);

            // Position tooltip
            const rect = icon.getBoundingClientRect();
            tooltip.style.top = (rect.top - 40) + 'px';
            tooltip.style.left = (rect.left + rect.width / 2 - tooltip.clientWidth / 2) + 'px';

            icon.addEventListener('mouseleave', () => {
                tooltip.remove();
            }, { once: true });
        }
    });
});

// ================================
// KEYBOARD NAVIGATION
// ================================
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ================================
// PERFORMANCE: Lazy load images if needed
// ================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ================================
// CONSOLE GREETING
// ================================
console.log('%cWelcome to Vaibhav Lad\'s Portfolio! 👋', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
console.log('%cCheck out the projects and feel free to reach out!', 'color: #a0a0a0; font-size: 14px;');
