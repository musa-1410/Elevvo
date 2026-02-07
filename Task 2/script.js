// Select form and elements
const form = document.getElementById('contactForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const subject = document.getElementById('subject');
const message = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

// Event Listener for Form Submission
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent the form from actually submitting
    
    // Check validation
    if (validateInputs()) {
        // If everything is valid:
        showSuccess();
    }
});

// Main Validation Function
function validateInputs() {
    let isValid = true;

    // 1. Validate Name
    if (fullName.value.trim() === '') {
        setError(fullName, 'Full Name is required');
        isValid = false;
    } else {
        setSuccess(fullName);
    }

    // 2. Validate Email
    if (email.value.trim() === '') {
        setError(email, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
        setError(email, 'Please provide a valid email address');
        isValid = false;
    } else {
        setSuccess(email);
    }

    // 3. Validate Subject
    if (subject.value.trim() === '') {
        setError(subject, 'Subject is required');
        isValid = false;
    } else {
        setSuccess(subject);
    }

    // 4. Validate Message
    if (message.value.trim() === '') {
        setError(message, 'Message cannot be empty');
        isValid = false;
    } else {
        setSuccess(message);
    }

    return isValid;
}

// Helper: Set Error Styling
function setError(element, message) {
    const inputGroup = element.parentElement;
    const errorDisplay = inputGroup.querySelector('.error-msg');

    errorDisplay.innerText = message;
    inputGroup.classList.add('error'); // Adds CSS class for red border
    inputGroup.classList.remove('success');
}

// Helper: Set Success Styling (removes errors)
function setSuccess(element) {
    const inputGroup = element.parentElement;
    inputGroup.classList.remove('error');
    inputGroup.classList.add('success');
}

// Helper: Email Regex Check
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// Helper: Simulate Success Action
function showSuccess() {
    // Hide form fields (optional, or just clear them)
    // form.reset(); 
    
    // Show success message
    successMessage.style.display = 'block';
    
    // Remove success message after 3 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
        form.reset(); // Clear form
        
        // Remove success classes
        [fullName, email, subject, message].forEach(el => {
            el.parentElement.classList.remove('success');
        });
    }, 4000);
}