// ==========================================
// MOBILE MENU TOGGLE
// ==========================================

document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Set active nav link based on current page
    setActiveNavLink();
});

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ==========================================
// CONTACT FORM VALIDATION
// ==========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Clear previous messages
        clearMessages();
        
        // Get form values
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validate form
        const errors = validateForm(firstName, lastName, email, phone, message);

        if (errors.length > 0) {
            displayErrors(errors);
            return;
        }

        // If validation passes, show success message
        displaySuccessMessage();
        
        // Reset form
        contactForm.reset();
        
        // Scroll to success message
        document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth' });
    });

    // Reset button functionality
    const resetBtn = contactForm.querySelector('button[type="reset"]');
    resetBtn.addEventListener('click', function () {
        clearMessages();
        clearErrorStates();
    });
}

// ==========================================
// VALIDATION FUNCTIONS
// ==========================================

function validateForm(firstName, lastName, email, phone, message) {
    const errors = [];

    // First Name validation
    if (!firstName) {
        errors.push('First name is required.');
        addErrorClass('firstName');
    } else if (firstName.length < 2) {
        errors.push('First name must be at least 2 characters long.');
        addErrorClass('firstName');
    } else {
        removeErrorClass('firstName');
    }

    // Last Name validation
    if (!lastName) {
        errors.push('Last name is required.');
        addErrorClass('lastName');
    } else if (lastName.length < 2) {
        errors.push('Last name must be at least 2 characters long.');
        addErrorClass('lastName');
    } else {
        removeErrorClass('lastName');
    }

    // Email validation
    if (!email) {
        errors.push('Email is required.');
        addErrorClass('email');
    } else if (!isValidEmail(email)) {
        errors.push('Please enter a valid email address.');
        addErrorClass('email');
    } else {
        removeErrorClass('email');
    }

    // Phone validation
    if (!phone) {
        errors.push('Phone number is required.');
        addErrorClass('phone');
    } else if (!isValidPhone(phone)) {
        errors.push('Please enter a valid phone number (10+ digits).');
        addErrorClass('phone');
    } else {
        removeErrorClass('phone');
    }

    // Message validation
    if (!message) {
        errors.push('Message is required.');
        addErrorClass('message');
    } else if (message.length < 10) {
        errors.push('Message must be at least 10 characters long.');
        addErrorClass('message');
    } else {
        removeErrorClass('message');
    }

    return errors;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Remove common phone formatting characters
    const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
    // Check if it contains at least 10 digits
    const digitCount = cleanPhone.replace(/\D/g, '').length;
    return digitCount >= 10;
}

// ==========================================
// ERROR HANDLING FUNCTIONS
// ==========================================

function displayErrors(errors) {
    const errorContainer = document.getElementById('errorContainer');
    
    if (errors.length > 0) {
        let errorHTML = '<ul class="error-list">';
        errors.forEach(error => {
            errorHTML += `<li>${error}</li>`;
        });
        errorHTML += '</ul>';
        
        errorContainer.innerHTML = errorHTML;
        errorContainer.classList.add('show');
    }
}

function displaySuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';
    successMessage.classList.add('show');
    
    // Auto-hide success message after 5 seconds
    setTimeout(function () {
        successMessage.classList.remove('show');
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 300);
    }, 5000);
}

function clearMessages() {
    const errorContainer = document.getElementById('errorContainer');
    const successMessage = document.getElementById('successMessage');
    
    errorContainer.innerHTML = '';
    errorContainer.classList.remove('show');
    successMessage.classList.remove('show');
    successMessage.style.display = 'none';
}

function clearErrorStates() {
    const formFields = ['firstName', 'lastName', 'email', 'phone', 'message'];
    formFields.forEach(fieldId => {
        removeErrorClass(fieldId);
        const errorSpan = document.getElementById(fieldId + 'Error');
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    });
}

function addErrorClass(fieldId) {
    const field = document.getElementById(fieldId);
    if (field && !field.classList.contains('error')) {
        field.classList.add('error');
    }
}

function removeErrorClass(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.remove('error');
    }
}

// ==========================================
// REAL-TIME VALIDATION
// ==========================================

const formFields = ['firstName', 'lastName', 'email', 'phone', 'message'];

formFields.forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
        field.addEventListener('blur', function () {
            validateField(fieldId, this.value.trim());
        });

        field.addEventListener('focus', function () {
            removeErrorClass(fieldId);
        });
    }
});

function validateField(fieldId, value) {
    const errorSpan = document.getElementById(fieldId + 'Error');
    let errorMessage = '';

    switch (fieldId) {
        case 'firstName':
        case 'lastName':
            if (!value) {
                errorMessage = `${fieldId === 'firstName' ? 'First' : 'Last'} name is required.`;
            } else if (value.length < 2) {
                errorMessage = `${fieldId === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters.`;
            }
            break;

        case 'email':
            if (!value) {
                errorMessage = 'Email is required.';
            } else if (!isValidEmail(value)) {
                errorMessage = 'Please enter a valid email address.';
            }
            break;

        case 'phone':
            if (!value) {
                errorMessage = 'Phone number is required.';
            } else if (!isValidPhone(value)) {
                errorMessage = 'Please enter a valid phone number (10+ digits).';
            }
            break;

        case 'message':
            if (!value) {
                errorMessage = 'Message is required.';
            } else if (value.length < 10) {
                errorMessage = 'Message must be at least 10 characters.';
            }
            break;
    }

    if (errorMessage) {
        addErrorClass(fieldId);
        if (errorSpan) {
            errorSpan.textContent = errorMessage;
        }
    } else {
        removeErrorClass(fieldId);
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    }
}

// ==========================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ==========================================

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