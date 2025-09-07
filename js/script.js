// Pakistan Independence Day Website JavaScript

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        offset: 100,
        once: true,
        easing: 'ease-out-cubic'
    });
});

// National Anthem Player
function playAnthem() {
    const audio = document.getElementById('nationalAnthem');
    const button = event.target;
    
    if (audio.paused) {
        audio.play();
        button.innerHTML = '<i class="fas fa-pause me-2"></i>Pause National Anthem';
        button.classList.remove('btn-light');
        button.classList.add('btn-success');
    } else {
        audio.pause();
        button.innerHTML = '<i class="fas fa-play me-2"></i>Play National Anthem';
        button.classList.remove('btn-success');
        button.classList.add('btn-light');
    }
}

// Audio event listeners
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('nationalAnthem');
    if (audio) {
        audio.addEventListener('ended', function() {
            const button = document.querySelector('[onclick="playAnthem()"]');
            if (button) {
                button.innerHTML = '<i class="fas fa-play me-2"></i>Play National Anthem';
                button.classList.remove('btn-success');
                button.classList.add('btn-light');
            }
        });
    }
});

// Smooth scroll for navigation links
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

// Contact Form Validation and Submission
function validateContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Clear previous errors
    clearErrors();
    
    let isValid = true;
    
    // Name validation
    if (name.length < 2) {
        showError('name', 'Name must be at least 2 characters long');
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Message validation
    if (message.length < 10) {
        showError('message', 'Message must be at least 10 characters long');
        isValid = false;
    }
    
    if (isValid) {
        submitForm(name, email, message);
    }
    
    return false; // Prevent form submission
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-danger mt-1 field-error';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
    field.classList.add('is-invalid');
}

function clearErrors() {
    document.querySelectorAll('.field-error').forEach(error => error.remove());
    document.querySelectorAll('.is-invalid').forEach(field => field.classList.remove('is-invalid'));
}

function submitForm(name, email, message) {
    const submitButton = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<span class="loading"></span> Sending...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Show success message
        showSuccessMessage('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        document.getElementById('contactForm').reset();
    }, 2000);
}

function showSuccessMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const form = document.getElementById('contactForm');
    if (form) {
        form.parentNode.insertBefore(alertDiv, form.nextSibling);
    }
}

// Scroll to top functionality
document.addEventListener('DOMContentLoaded', function() {
    // Create scroll to top button
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollBtn);

    // Show/hide scroll button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    // Scroll to top on click
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    counters.forEach(counter => {
        const animate = () => {
            const value = +counter.getAttribute('data-target') || +counter.innerText.replace(/\D/g, '');
            const data = +counter.innerText.replace(/\D/g, '') || 0;
            const time = value / speed;
            
            if (data < value) {
                counter.innerText = Math.ceil(data + time);
                setTimeout(animate, 1);
            } else {
                counter.innerText = counter.getAttribute('data-original') || counter.innerText;
            }
        };
        
        // Set original text for restoration
        if (!counter.getAttribute('data-original')) {
            counter.setAttribute('data-original', counter.innerText);
        }
        
        animate();
    });
}

// Trigger counter animation when in viewport
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    const statsSection = document.querySelector('.bg-success');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }
});

// Add loading animation for buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn') && !e.target.disabled) {
        const originalContent = e.target.innerHTML;
        e.target.style.minWidth = e.target.offsetWidth + 'px';
        
        // Don't add loading to certain buttons
        if (!e.target.hasAttribute('data-no-loading')) {
            e.target.innerHTML = '<span class="loading"></span>';
            
            setTimeout(() => {
                e.target.innerHTML = originalContent;
                e.target.style.minWidth = '';
            }, 1000);
        }
    }
});