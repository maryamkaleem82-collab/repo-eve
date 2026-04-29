// Form and field references
const form = document.getElementById('registrationForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');

// Toggle button references
const passwordToggle = document.getElementById('passwordToggle');
const confirmPasswordToggle = document.getElementById('confirmPasswordToggle');

// Error message elements
const usernameError = document.getElementById('usernameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

// Password hint element
const passwordHint = document.getElementById('passwordHint');
const lengthCheck = document.getElementById('length-check');
const uppercaseCheck = document.getElementById('uppercase-check');
const numberCheck = document.getElementById('number-check');

// Validation rules
const validationRules = {
    username: {
        required: true,
        minLength: 3,
        pattern: /^[a-zA-Z0-9_]{3,}$/,
        errorMessages: {
            required: 'Username is required',
            minLength: 'Username must be at least 3 characters',
            pattern: 'Username can only contain letters, numbers, and underscores'
        }
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        errorMessages: {
            required: 'Email is required',
            pattern: 'Please enter a valid email address'
        }
    },
    password: {
        required: true,
        minLength: 8,
        hasUppercase: true,
        hasNumber: true,
        errorMessages: {
            required: 'Password is required',
            minLength: 'Password must be at least 8 characters',
            hasUppercase: 'Password must contain at least 1 uppercase letter',
            hasNumber: 'Password must contain at least 1 number'
        }
    },
    confirmPassword: {
        required: true,
        matches: 'password',
        errorMessages: {
            required: 'Please confirm your password',
            matches: 'Passwords do not match'
        }
    }
};

// Form Data Storage (for repopulation after validation error)
const formData = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
};

// Validation Functions

/**
 * Validates email format
 */
function validateEmail(email) {
    const rule = validationRules.email;
    if (!email && rule.required) {
        return { valid: false, error: rule.errorMessages.required };
    }
    if (email && !rule.pattern.test(email)) {
        return { valid: false, error: rule.errorMessages.pattern };
    }
    return { valid: true, error: '' };
}

/**
 * Validates password strength
 */
function validatePassword(password) {
    const rule = validationRules.password;

    if (!password && rule.required) {
        return { valid: false, error: rule.errorMessages.required };
    }

    const errors = [];

    if (password.length < rule.minLength) {
        errors.push(rule.errorMessages.minLength);
    }

    if (rule.hasUppercase && !/[A-Z]/.test(password)) {
        errors.push(rule.errorMessages.hasUppercase);
    }

    if (rule.hasNumber && !/[0-9]/.test(password)) {
        errors.push(rule.errorMessages.hasNumber);
    }

    if (errors.length > 0) {
        return { valid: false, error: errors.join('; ') };
    }

    return { valid: true, error: '' };
}

/**
 * Validates username
 */
function validateUsername(username) {
    const rule = validationRules.username;

    if (!username && rule.required) {
        return { valid: false, error: rule.errorMessages.required };
    }

    if (username.length < rule.minLength) {
        return { valid: false, error: rule.errorMessages.minLength };
    }

    if (!rule.pattern.test(username)) {
        return { valid: false, error: rule.errorMessages.pattern };
    }

    return { valid: true, error: '' };
}

/**
 * Validates confirm password
 */
function validateConfirmPassword(confirmPassword, password) {
    const rule = validationRules.confirmPassword;

    if (!confirmPassword && rule.required) {
        return { valid: false, error: rule.errorMessages.required };
    }

    if (confirmPassword !== password) {
        return { valid: false, error: rule.errorMessages.matches };
    }

    return { valid: true, error: '' };
}

/**
 * Updates password hint display
 */
function updatePasswordHint(password) {
    if (!password) {
        passwordHint.classList.remove('show');
        return;
    }

    passwordHint.classList.add('show');

    // Check length
    if (password.length >= 8) {
        lengthCheck.classList.add('valid');
    } else {
        lengthCheck.classList.remove('valid');
    }

    // Check uppercase
    if (/[A-Z]/.test(password)) {
        uppercaseCheck.classList.add('valid');
    } else {
        uppercaseCheck.classList.remove('valid');
    }

    // Check number
    if (/[0-9]/.test(password)) {
        numberCheck.classList.add('valid');
    } else {
        numberCheck.classList.remove('valid');
    }
}

/**
 * Shows error message for a field
 */
function showFieldError(field, errorElement, errorMessage) {
    if (errorMessage) {
        errorElement.textContent = errorMessage;
        errorElement.classList.add('show');
        field.setAttribute('aria-invalid', 'true');
    } else {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
        field.setAttribute('aria-invalid', 'false');
    }
}

/**
 * Validates individual field
 */
function validateField(fieldName) {
    const value = formData[fieldName];
    let validation = { valid: true, error: '' };

    switch (fieldName) {
        case 'username':
            validation = validateUsername(value);
            showFieldError(usernameInput, usernameError, validation.error);
            break;
        case 'email':
            validation = validateEmail(value);
            showFieldError(emailInput, emailError, validation.error);
            break;
        case 'password':
            validation = validatePassword(value);
            updatePasswordHint(value);
            showFieldError(passwordInput, passwordError, validation.error);
            break;
        case 'confirmPassword':
            validation = validateConfirmPassword(value, formData.password);
            showFieldError(confirmPasswordInput, confirmPasswordError, validation.error);
            break;
    }

    return validation;
}

/**
 * Validates entire form
 */
function validateForm() {
    const usernameValidation = validateField('username');
    const emailValidation = validateField('email');
    const passwordValidation = validateField('password');
    const confirmPasswordValidation = validateField('confirmPassword');

    const isValid =
        usernameValidation.valid &&
        emailValidation.valid &&
        passwordValidation.valid &&
        confirmPasswordValidation.valid;

    return isValid;
}

/**
 * Shows success message
 */
function showSuccessMessage() {
    successMessage.textContent = `✓ Registration successful! Welcome, ${formData.username}!`;
    successMessage.classList.add('show');

    setTimeout(() => {
        successMessage.classList.remove('show');
        form.reset();
        Object.keys(formData).forEach(key => {
            formData[key] = '';
        });
        passwordHint.classList.remove('show');
    }, 3000);
}

/**
 * Stores form data in-memory
 */
function updateFormData() {
    formData.username = usernameInput.value.trim();
    formData.email = emailInput.value.trim();
    formData.password = passwordInput.value;
    formData.confirmPassword = confirmPasswordInput.value;
}

// Event Listeners

// Real-time validation on input
usernameInput.addEventListener('input', (e) => {
    formData.username = e.target.value.trim();
    if (e.target.value) {
        validateField('username');
    }
});

emailInput.addEventListener('input', (e) => {
    formData.email = e.target.value.trim();
    if (e.target.value) {
        validateField('email');
    }
});

passwordInput.addEventListener('input', (e) => {
    formData.password = e.target.value;
    updatePasswordHint(e.target.value);
    if (e.target.value) {
        validateField('password');
    }
    // Revalidate confirm password if it has a value
    if (confirmPasswordInput.value) {
        validateField('confirmPassword');
    }
});

confirmPasswordInput.addEventListener('input', (e) => {
    formData.confirmPassword = e.target.value;
    if (e.target.value) {
        validateField('confirmPassword');
    }
});

// Form blur validation
usernameInput.addEventListener('blur', () => validateField('username'));
emailInput.addEventListener('blur', () => validateField('email'));
passwordInput.addEventListener('blur', () => validateField('password'));
confirmPasswordInput.addEventListener('blur', () => validateField('confirmPassword'));

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Update form data before validation
    updateFormData();

    // Validate entire form
    const isValid = validateForm();

    if (isValid) {
        // Form is valid - show success
        console.log('Form submitted successfully:', formData);
        showSuccessMessage();
    } else {
        // Form has errors - announce to screen readers
        const firstErrorField = document.querySelector('[aria-invalid="true"]');
        if (firstErrorField) {
            firstErrorField.focus();
        }
    }
});

// Repopulate form on page load if data exists (from sessionStorage)
window.addEventListener('load', () => {
    const savedData = sessionStorage.getItem('registrationFormData');
    if (savedData) {
        const data = JSON.parse(savedData);
        Object.assign(formData, data);
        usernameInput.value = formData.username;
        emailInput.value = formData.email;
        passwordInput.value = formData.password;
        confirmPasswordInput.value = formData.confirmPassword;
        updatePasswordHint(formData.password);
    }
});

// Save form data to sessionStorage before unload
window.addEventListener('beforeunload', () => {
    updateFormData();
    sessionStorage.setItem('registrationFormData', JSON.stringify(formData));
});

// Disable submit button on load
document.addEventListener('DOMContentLoaded', () => {
    submitBtn.disabled = true;
});

// Enable/disable submit button based on form validity
form.addEventListener('input', () => {
    updateFormData();
    const isFormValid = validateForm();
    submitBtn.disabled = !isFormValid;
});

// Password Toggle Functionality
/**
 * Toggles password visibility
 */
function togglePasswordVisibility(inputField, toggleButton) {
    const isPassword = inputField.type === 'password';

    if (isPassword) {
        inputField.type = 'text';
        toggleButton.setAttribute('aria-pressed', 'true');
        toggleButton.setAttribute('aria-label', 'Hide password');
    } else {
        inputField.type = 'password';
        toggleButton.setAttribute('aria-pressed', 'false');
        toggleButton.setAttribute('aria-label', 'Show password');
    }
}

// Password toggle button event listeners
if (passwordToggle) {
    passwordToggle.addEventListener('click', (e) => {
        e.preventDefault();
        togglePasswordVisibility(passwordInput, passwordToggle);
    });
}

if (confirmPasswordToggle) {
    confirmPasswordToggle.addEventListener('click', (e) => {
        e.preventDefault();
        togglePasswordVisibility(confirmPasswordInput, confirmPasswordToggle);
    });
}
