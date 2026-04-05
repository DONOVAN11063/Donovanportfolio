// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active Navigation Link
window.addEventListener('scroll', () => {
    updateActiveLink();
});

function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    let current = '';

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
}

// EmailJS Configuration
(function() {
    emailjs.init("gNEpaq69rCapZo5NU");
    console.log('EmailJS initialized');
})();

// Test EmailJS connection
window.testEmailJS = function() {
    console.log('Testing EmailJS connection...');
    emailjs.send('service_taostoe', 'template_c63067m', {
        user_name: 'Test User',
        user_email: 'test@example.com',
        user_subject: 'Test Subject',
        user_message: 'This is a test message'
    })
    .then(function(response) {
        console.log('EmailJS Test Success:', response);
        alert('EmailJS test successful! Check your email.');
    }, function(error) {
        console.error('EmailJS Test Error:', error);
        alert('EmailJS test failed. Check console for details.');
    });
};

// Form Submission with EmailJS
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data with error checking
        const nameInput = this.querySelector('input[name="name"]');
        const emailInput = this.querySelector('input[name="email"]');
        const subjectInput = this.querySelector('input[name="subject"]');
        const messageInput = this.querySelector('textarea[name="message"]');

        if (!nameInput || !emailInput || !messageInput) {
            alert('Form elements not found. Please refresh the page and try again.');
            console.error('Form elements missing:', { nameInput, emailInput, messageInput });
            return;
        }

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput ? subjectInput.value.trim() : '';
        const message = messageInput.value.trim();

        // Validate required fields
        if (!name || !email || !message) {
            alert('Please fill in all required fields (Name, Email, Message).');
            return;
        }

        // EmailJS parameters
        const templateParams = {
            user_name: name,
            user_email: email,
            user_subject: subject || 'Portfolio Contact',
            user_message: message
        };

        console.log('Sending email with params:', templateParams);

        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.textContent : 'Send Message';
        if (submitBtn) {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
        }

        // Send email using EmailJS
        emailjs.send('service_taostoe', 'template_c63067m', templateParams)
            .then(function(response) {
                console.log('EmailJS Success:', response);
                alert(`Thank you ${name}! Your message has been sent successfully. I'll get back to you soon!`);
                contactForm.reset();
                if (submitBtn) {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            }, function(error) {
                console.error('EmailJS Error:', error);
                alert('Sorry, there was an error sending your message. Please check the console for details and try again.');
                if (submitBtn) {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            });
    });
}

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUpFade 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards
document.querySelectorAll('.project-card, .service-card, .skill-category').forEach(card => {
    observer.observe(card);
});

// Smooth Scrolling Enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Add active state to nav link
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        if (this.classList.contains('nav-link')) {
            this.classList.add('active');
        }
    });
});

// Parallax effect on hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
});

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// Typewriter effect for hero title (optional enhancement)
const heroTitle = document.querySelector('.hero-title');
const originalText = heroTitle.textContent;
heroTitle.textContent = '';
let index = 0;
const speed = 50;

function typeWriter() {
    if (index < originalText.length) {
        heroTitle.textContent += originalText.charAt(index);
        index++;
        setTimeout(typeWriter, speed);
    }
}

// Start typewriter effect when page loads
window.addEventListener('load', () => {
    setTimeout(typeWriter, 300);
});

// Counter animation for highlights
function animateCounters() {
    const highlights = document.querySelectorAll('.highlight-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.textContent);
                let currentValue = 0;
                const increment = finalValue / 20;
                
                const counter = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= finalValue) {
                        target.textContent = finalValue + '+';
                        clearInterval(counter);
                    } else {
                        target.textContent = Math.floor(currentValue);
                    }
                }, 50);
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    highlights.forEach(highlight => observer.observe(highlight));
}

window.addEventListener('scroll', animateCounters, { once: true });

// Theme toggle (light/dark mode) - Optional Enhancement
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

initTheme();

// Log initialization
console.log('Portfolio website initialized successfully!');
console.log('Lucky Donovan Ngobeni - Software Engineer & ICT Developer');
