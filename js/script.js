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
const html = document.documentElement;
const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
const contactForm = document.getElementById('contactForm');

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
