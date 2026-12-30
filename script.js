// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.setAttribute('aria-expanded', navLinks.classList.toggle('active'));
    // Change icon between bars and times
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Custom Cursor ---
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

window.addEventListener('mousemove', function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Add a slight delay for the outline using animate for a smoother trailing effect
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// --- ScrollReveal Animations ---
ScrollReveal({
    reset: false,
    distance: '60px',
    duration: 1500,
    delay: 200
});

ScrollReveal().reveal('.hero-content .greeting, .section-header', { delay: 100, origin: 'left' });
ScrollReveal().reveal('.hero-content .name, .hero-content .title', { delay: 200, origin: 'bottom' });
ScrollReveal().reveal('.hero-content .cta-buttons', { delay: 300, origin: 'bottom' });
ScrollReveal().reveal('.hero-image', { delay: 400, origin: 'right' });

ScrollReveal().reveal('.about-content p, .contact-content', { delay: 200, origin: 'bottom' });
ScrollReveal().reveal('.skill-card, .project-card, .timeline-item', { delay: 200, origin: 'bottom', interval: 200 });
ScrollReveal().reveal('.contact-form-container', { delay: 300, origin: 'right' });

// --- Project Modal Logic ---
const modal = document.getElementById('project-modal');
const closeBtn = document.querySelector('.close-modal');
const modalTitle = document.getElementById('modal-title');
const modalImg = document.getElementById('modal-img');
const modalDesc = document.getElementById('modal-desc');
const projectBtns = document.querySelectorAll('.project-btn');

projectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get data from button
        const title = btn.getAttribute('data-title');
        const image = btn.getAttribute('data-image');
        const desc = btn.getAttribute('data-description');
        
        // Populate modal
        modalTitle.textContent = title;
        modalImg.src = image;
        modalImg.alt = title;
        modalDesc.innerHTML = desc;
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
});

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal with the close button or the Escape key
closeBtn.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Close modal when clicking outside content
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// --- Contact Form ---
// There is no server behind this page, so the visitor's own email app sends the message.
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const field = (id) => document.getElementById(id).value.trim();
    const mailto = document.querySelector('.contact-info a[href^="mailto:"]').href;
    const subject = encodeURIComponent(`Message from ${field('name')}`);
    const body = encodeURIComponent(`${field('message')}\n\n${field('name')}\n${field('email')}`);

    window.location.href = `${mailto}?subject=${subject}&body=${body}`;
    contactForm.querySelector('.form-note').textContent =
        `Nothing opened? Write to ${mailto.replace('mailto:', '')}.`;
});

// --- Typed.js Initialization ---
if (document.getElementById('typed-text')) {
    new Typed('#typed-text', {
        strings: ['Tech Enthusiast', 'Software Developer', 'Continuous Learner', 'Problem Solver'],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
    });
}

// --- Vanilla Tilt Initialization ---
if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll(".skill-card, .project-card, .timeline-content"), {
        max: 8,
        speed: 400,
        glare: true,
        "max-glare": 0.15,
    });
}
