/*
 * MAHSUA India - Script File
 *
 * This file contains all the JavaScript functionality for the website,
 * including the theme toggle, mobile menu toggle, and the WhatsApp
 * form submission handler.
 *
 */

// Get references to all the elements we need to work with
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const themeToggleBtn = document.getElementById('theme-toggle');
const html = document.documentElement;
const lightIcon = document.getElementById('theme-toggle-light-icon');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
const contactForm = document.getElementById('contactForm');

// Check for user's preferred theme from localStorage or system
const userTheme = localStorage.getItem('theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

// Apply the initial theme based on the user's preference or system settings
if (userTheme === 'dark' || (userTheme === null && systemTheme === 'dark')) {
    html.classList.add('dark');
    darkIcon.classList.remove('hidden');
    lightIcon.classList.add('hidden');
} else {
    html.classList.add('light');
    lightIcon.classList.remove('hidden');
    darkIcon.classList.add('hidden');
}

// Event listener for theme toggle button
themeToggleBtn.addEventListener('click', () => {
    // Check if the HTML element has the 'dark' class
    if (html.classList.contains('dark')) {
        // If it's dark, switch to light mode
        html.classList.remove('dark');
        html.classList.add('light');
        localStorage.setItem('theme', 'light');
        // Toggle the visibility of the icons
        lightIcon.classList.remove('hidden');
        darkIcon.classList.add('hidden');
    } else {
        // If it's light, switch to dark mode
        html.classList.remove('light');
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        // Toggle the visibility of the icons
        darkIcon.classList.remove('hidden');
        lightIcon.classList.add('hidden');
    }
});

// Event listener for the mobile menu button
mobileMenuButton.addEventListener('click', () => {
    // Toggle the 'hidden' class to show/hide the mobile menu
    mobileMenu.classList.toggle('hidden');
});

// Add an event listener to the WhatsApp button
sendWhatsappBtn.addEventListener('click', () => {
    // Check if the form is valid using the browser's built-in validation
    if (contactForm.checkValidity()) {
        // Get the values from the form inputs
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        const name = nameInput.value;
        const phone = phoneInput.value;
        const subject = subjectInput.value;
        const message = messageInput.value;
        const whatsappNumber = '919752107808'; // Hardcoded WhatsApp number

        // Construct the message to send via WhatsApp
        const whatsappMessage = `Hello MAHSUA India,
My name is ${name}.
My phone number is ${phone}.
Subject: ${subject}
Message: ${message}`;
        
        // Encode the message for a URL
        const encodedMessage = encodeURIComponent(whatsappMessage);
        
        // Create the full WhatsApp API URL
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        // Open the URL in a new window/tab
        window.open(whatsappUrl, '_blank');
    } else {
        // If the form is not valid, the browser will display the default validation messages.
        // The reportValidity() method can be used to explicitly trigger this.
        contactForm.reportValidity();
    }
});
