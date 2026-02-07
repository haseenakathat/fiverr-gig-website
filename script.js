// ========================================
// EMAILJS CONFIGURATION
// ========================================
// IMPORTANT: Replace these values after setting up EmailJS account
// Visit: https://www.emailjs.com/

const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'YOUR_PUBLIC_KEY_HERE',      // Replace with your Public Key
    SERVICE_ID: 'YOUR_SERVICE_ID_HERE',      // Replace with your Service ID (e.g., 'service_xxxxxxx')
    TEMPLATE_ID: 'YOUR_TEMPLATE_ID_HERE'     // Replace with your Template ID (e.g., 'template_xxxxxxx')
};

// Initialize EmailJS
(function() {
    if (EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY_HERE') {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        console.log('✅ EmailJS initialized successfully!');
    } else {
        console.warn('⚠️ Please configure EmailJS keys in script.js');
    }
})();

// ========================================
// SMOOTH SCROLLING
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// CONTACT FORM HANDLING WITH EMAILJS
// ========================================
const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
const submitBtn = document.getElementById('submit-btn');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        if (!name || !email || !message) {
            showFeedback('⚠️ Please fill all fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFeedback('⚠️ Please enter a valid email address.', 'error');
            return;
        }
        
        // Check if EmailJS is configured
        if (EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE') {
            // Fallback: Show success message (no actual email sent)
            showFeedback('✅ Message received! Please email me directly at hsnikathat@gmail.com', 'success');
            form.reset();
            return;
        }
        
        // Send email via EmailJS
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            {
                from_name: name,
                from_email: email,
                message: message,
                to_email: 'hsnikathat@gmail.com' // Your email
            }
        )
        .then(function(response) {
            console.log('✅ Email sent successfully!', response);
            showFeedback('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
        })
        .catch(function(error) {
            console.error('❌ Email send failed:', error);
            showFeedback('❌ Failed to send message. Please email me directly at hsnikathat@gmail.com', 'error');
        })
        .finally(function() {
            submitBtn.textContent = 'Send Inquiry';
            submitBtn.disabled = false;
        });
    });
}

// Helper function to show feedback messages
function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.style.color = type === 'success' ? '#1dbf73' : '#e74c3c';
    feedback.style.fontWeight = '600';
    feedback.style.padding = '1rem';
    feedback.style.background = type === 'success' ? '#f0f8f5' : '#fef2f2';
    feedback.style.borderRadius = '5px';
    feedback.style.marginTop = '1rem';
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transition = 'opacity 0.5s';
        setTimeout(() => {
            feedback.textContent = '';
            feedback.style.opacity = '1';
            feedback.style.background = 'transparent';
        }, 500);
    }, 8000);
}

// ========================================
// NAVIGATION ACTIVE STATE
// ========================================
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 100)) {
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

// ========================================
// SCROLL-TO-TOP BUTTON
// ========================================
const createScrollUpButton = () => {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.setAttribute('id', 'scroll-up-btn');
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #1dbf73;
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        transition: all 0.3s;
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    // Scroll to top
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.background = '#17a2b8';
        scrollBtn.style.transform = 'scale(1.1)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.background = '#1dbf73';
        scrollBtn.style.transform = 'scale(1)';
    });
};

// Initialize scroll button
createScrollUpButton();

// ========================================
// CONSOLE MESSAGE
// ========================================
console.log('🚀 Fiverr Portfolio Website Loaded!');
console.log('📧 Contact: hsnikathat@gmail.com');
console.log('🔗 Fiverr: https://www.fiverr.com/s/1q6X2Y5');
console.log('💼 Portfolio: https://haseenakathat.github.io/Portfolio/');

if (EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE') {
    console.warn('⚠️ EmailJS not configured. Please update EMAILJS_CONFIG in script.js');
    console.log('📖 Setup guide: https://www.emailjs.com/docs/');
}