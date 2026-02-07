// ==========================================
// SNOW WHITE LAUNDRY SERVICE - JAVASCRIPT
// ==========================================

// ==========================================
// Mobile Menu Toggle
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    const navLinkItems = document.querySelectorAll('.nav-link');
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            // Update active state
            navLinkItems.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// ==========================================
// Smooth Scroll to Section
// ==========================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==========================================
// WhatsApp Integration
// ==========================================

function openWhatsApp() {
    const phoneNumber = '2348024955953';
    const message = encodeURIComponent('Hi Snow White Laundry! I\'d like to book a pickup service.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// ==========================================
// Scroll Animations (Intersection Observer)
// ==========================================

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.querySelectorAll('.animate-on-scroll').forEach(element => {
    observer.observe(element);
});

// ==========================================
// Booking Form Submission
// ==========================================

const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value,
            services: document.getElementById('services').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            message: document.getElementById('message').value
        };

        // Validate form data
        if (!formData.name || !formData.phone || !formData.address || !formData.services || !formData.date || !formData.time) {
            alert('Please fill in all required fields');
            return;
        }

        // Format message for WhatsApp
        const whatsappMessage = formatBookingMessage(formData);

        // Send to WhatsApp
        sendToWhatsApp(whatsappMessage);

        // Reset form
        bookingForm.reset();
        
        // Show success message
        alert('Booking request sent! We\'ll confirm via WhatsApp shortly.');
    });
}

// Format booking message for WhatsApp
function formatBookingMessage(data) {
    return `
*Snow White Laundry - Booking Request*

*Name:* ${data.name}
*Phone:* ${data.phone}
*Email:* ${data.email || 'Not provided'}
*Address:* ${data.address}
*Service:* ${data.services}
*Preferred Date:* ${data.date}
*Preferred Time:* ${data.time}
*Additional Notes:* ${data.message || 'None'}

Please confirm this booking.
    `.trim();
}

// Send message to WhatsApp
function sendToWhatsApp(message) {
    const phoneNumber = '2348024955953';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// ==========================================
// Set Minimum Date to Today
// ==========================================

const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ==========================================
// Scroll Spy - Update Active Navigation Link
// ==========================================

window.addEventListener('scroll', function() {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==========================================
// Form Input Validation
// ==========================================

// Phone number validation (Nigerian format)
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('change', function() {
        // Remove non-numeric characters
        let phone = this.value.replace(/\D/g, '');
        
        // Validate Nigerian phone numbers (11 digits starting with 07, 08, 09)
        if (phone.length === 11) {
            if (phone.startsWith('07') || phone.startsWith('08') || phone.startsWith('09')) {
                // Valid Nigerian number
                if (!phone.startsWith('234')) {
                    this.value = phone;
                }
            } else {
                alert('Please enter a valid Nigerian phone number (07..., 08..., or 09...)');
                this.value = '';
            }
        } else if (phone.length > 0) {
            alert('Phone number should be 11 digits');
            this.focus();
        }
    });
}

// Email validation
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        if (this.value && !isValidEmail(this.value)) {
            // Optional: You can add a warning or keep it simple
            console.log('Invalid email format');
        }
    });
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ==========================================
// Prevent Default Form Submission for Demo
// ==========================================

// Add some nice form feedback
const formInputs = document.querySelectorAll('input, textarea, select');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = 'var(--primary-color)';
    });

    input.addEventListener('blur', function() {
        this.style.borderColor = 'var(--border-light)';
    });
});

// ==========================================
// Lazy Loading Images (if added in future)
// ==========================================

if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img.lazy').forEach(img => {
        imgObserver.observe(img);
    });
}

// ==========================================
// Smooth Fade-in for Page Load
// ==========================================

window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// ==========================================
// Add Animation State Classes
// ==========================================

const animatedElements = document.querySelectorAll('.animate-on-scroll');
animatedElements.forEach((element, index) => {
    element.style.animationDelay = `${index * 100}ms`;
});

// ==========================================
// Analytics Placeholder (for future implementation)
// ==========================================

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Log analytics event
        const buttonText = this.innerText.trim();
        console.log(`Button clicked: ${buttonText}`);
    });
});

// ==========================================
// Service Worker Registration (PWA Support)
// ==========================================

if ('serviceWorker' in navigator) {
    // Uncomment the line below when service-worker.js is created
    // navigator.serviceWorker.register('/sw.js').catch(error => {
    //     console.log('ServiceWorker registration failed:', error);
    // });
}

// ==========================================
// Utility Functions
// ==========================================

// Format phone number for display
function formatPhoneNumber(phone) {
    // Remove non-numeric characters
    let cleaned = phone.replace(/\D/g, '');
    
    // Format as XXX XXX XXXX
    let match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
}

// Get current time and disable past times
const timeInput = document.getElementById('time');
if (timeInput) {
    const dateInput = document.getElementById('date');
    
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate.getTime() === today.getTime()) {
                // If selected date is today, set minimum time to current time
                const now = new Date();
                const hours = String(now.getHours()).padStart(2, '0');
                const minutes = String(now.getMinutes()).padStart(2, '0');
                timeInput.setAttribute('min', `${hours}:${minutes}`);
            } else {
                // If selected date is in future, no time restriction
                timeInput.removeAttribute('min');
            }
        });
    }
}

// ==========================================
// Page Performance - Defer Non-Critical JS
// ==========================================

// Initialize non-critical features after page load
document.addEventListener('DOMContentLoaded', function() {
    // Add animation delay to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 100}ms`;
    });

    // Add animation delay to step cards
    const stepCards = document.querySelectorAll('.step-card');
    stepCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 100}ms`;
    });
});

console.log('Snow White Laundry Service - Website loaded successfully!');
