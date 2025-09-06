/*
 * MAHSUA India - Script File
 * Centralized JS for the website
 * Handles: mobile menu, contact form (WhatsApp), scroll animations
 */

// Elements
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const contactForm = document.getElementById('contactForm');

// --- Mobile menu toggle ---
if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// --- Contact Form -> WhatsApp ---
if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        if (fullName && email && phone && subject && message) {
            const whatsappMessage = `Hello MAHSUA Team,\n\nI am ${fullName} (${email}), my phone number is ${phone}. My query is regarding: ${subject}.\n\nMessage: ${message}`;

            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappUrl = `https://wa.me/919752107808?text=${encodedMessage}`;

            window.open(whatsappUrl, '_blank');
        } else {
            contactForm.reportValidity();
        }
    });
}

// --- Scroll Animations ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(element => {
    observer.observe(element);
});
