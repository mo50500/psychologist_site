// Form Validation and Submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('appointmentForm');
    
    if (!form) return;
    
    // Form validation patterns
    const patterns = {
        name: /^[а-яА-ЯёЁa-zA-Z\s-]{2,50}$/,
        phone: /^\+7\s\(\d{3}\)\s\d{3}-\d{2}-\d{2}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        date: /^\d{4}-\d{2}-\d{2}$/
    };
    
    // Error messages
    const messages = {
        required: 'Это поле обязательно для заполнения',
        name: 'Введите корректное имя (только буквы и дефисы)',
        phone: 'Введите корректный номер телефона',
        email: 'Введите корректный email',
        date: 'Выберите дату консультации'
    };
    
    // Initialize form validation
    function initFormValidation() {
        // Add event listeners to form fields
        const formInputs = form.querySelectorAll('input, select, textarea');
        
        formInputs.forEach(input => {
            // Validate on blur
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            // Clear error on focus
            input.addEventListener('focus', function() {
                clearError(this);
            });
            
            // Real-time validation for name field
            if (input.name === 'name') {
                input.addEventListener('input', function() {
                    this.value = this.value.replace(/[^а-яА-ЯёЁa-zA-Z\s-]/g, '');
                });
            }
            
            // Phone input formatting
            if (input.name === 'phone') {
                input.addEventListener('input', function(e) {
                    // Remove all non-digit characters
                    let value = this.value.replace(/\D/g, '');
                    
                    // Format as +7 (XXX) XXX-XX-XX
                    if (value.length > 0) {
                        // If starts with 8 or 7, replace with +7
                        if (value[0] === '8' || value[0] === '7') {
                            value = '7' + value.substring(1);
                        } else if (value[0] === '9') {
                            // If starts with 9, assume it's a Russian number and add +7
                            value = '7' + value;
                        }
                        
                        // Format the number
                        let formattedValue = '+7 ';
                        
                        // Add area code in parentheses
                        if (value.length > 1) {
                            formattedValue += `(${value.substring(1, 4)}`;
                        }
                        
                        // Add the rest of the number with dashes
                        if (value.length > 4) {
                            formattedValue += `) ${value.substring(4, 7)}`;
                        }
                        
                        if (value.length > 7) {
                            formattedValue += `-${value.substring(7, 9)}`;
                        }
                        
                        if (value.length > 9) {
                            formattedValue += `-${value.substring(9, 11)}`;
                        }
                        
                        // Update the input value
                        this.value = formattedValue;
                    }
                });
                
                // Handle backspace to allow deleting characters
                input.addEventListener('keydown', function(e) {
                    if (e.key === 'Backspace' && this.value.replace(/\D/g, '').length <= 1) {
                        this.value = '';
                    }
                });
            }
        });
        
        // Form submission
        form.addEventListener('submit', handleFormSubmit);
    }
    
    // Validate a single form field
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        const formGroup = field.closest('.form-group');
        
        // Skip validation for non-required fields that are empty
        if (!field.required && !value) {
            return true;
        }
        
        // Check for required fields
        if (field.required && !value) {
            showError(field, messages.required);
            return false;
        }
        
        // Validate based on field type
        let isValid = true;
        
        switch (fieldName) {
            case 'name':
                isValid = patterns.name.test(value);
                if (!isValid) showError(field, messages.name);
                break;
                
            case 'phone':
                // Remove all non-digit characters for validation
                const phoneDigits = value.replace(/\D/g, '');
                // Check if it's a valid Russian number (11 digits with 7 or 8, or 10 digits starting with 9)
                isValid = (phoneDigits.length === 11 && (phoneDigits[0] === '7' || phoneDigits[0] === '8')) || 
                         (phoneDigits.length === 10 && phoneDigits[0] === '9');
                if (!isValid) showError(field, messages.phone);
                break;
                
            case 'email':
                isValid = patterns.email.test(value);
                if (!isValid) showError(field, messages.email);
                break;
                
            case 'date':
                const selectedDate = new Date(value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                isValid = patterns.date.test(value) && selectedDate >= today;
                if (!isValid) showError(field, 'Выберите корректную дату (не раньше сегодняшнего дня)');
                break;
                
            case 'service':
                isValid = value !== '';
                if (!isValid) showError(field, 'Пожалуйста, выберите услугу');
                break;
        }
        
        return isValid;
    }
    
    // Show error message for a field
    function showError(field, message) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;
        
        // Remove any existing error messages
        clearError(field);
        
        // Add error class to form group
        formGroup.classList.add('error');
        
        // Create and append error message
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        
        // Insert after the field
        field.insertAdjacentElement('afterend', errorElement);
        
        // Removed automatic focus to improve form usability
    }
    
    // Clear error for a field
    function clearError(field) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;
        
        formGroup.classList.remove('error');
        
        // Remove error message if it exists
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    // Handle form submission
    async function handleFormSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        const formElements = form.elements;
        let isFormValid = true;
        
        for (let i = 0; i < formElements.length; i++) {
            const element = formElements[i];
            if (element.type !== 'submit' && element.type !== 'button') {
                const isValid = validateField(element);
                if (!isValid) {
                    isFormValid = false;
                }
            }
        }
        
        if (!isFormValid) {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        // If form is valid, prepare data for submission
        const formData = new FormData(form);
        const data = {};
        
        // Convert FormData to object
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Format phone number for submission (remove all non-digit characters)
        if (data.phone) {
            data.phone = data.phone.replace(/\D/g, '');
        }
        
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.innerHTML = '<div class="spinner"></div> Отправка...';
        
        try {
            // In a real application, you would send this data to your server
            // For demonstration, we'll simulate an API call with a timeout
            await simulateApiCall(data);
            
            // Show success message
            showSuccessMessage('Ваша заявка успешно отправлена! Я свяжусь с вами в ближайшее время.');
            
            // Reset form
            form.reset();
            
            // Close modal after a delay
            setTimeout(() => {
                if (typeof closeModal === 'function') {
                    closeModal();
                }
            }, 3000);
            
        } catch (error) {
            // Show error message
            showSuccessMessage('Произошла ошибка при отправке формы. Пожалуйста, попробуйте еще раз или свяжитесь со мной по телефону.', true);
            console.error('Form submission error:', error);
        } finally {
            // Reset button state
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    }
    
    // Simulate API call (replace with actual fetch/axios call in production)
    function simulateApiCall(data) {
        return new Promise((resolve, reject) => {
            // Simulate network delay
            setTimeout(() => {
                console.log('Form data submitted:', data);
                // For demo purposes, we'll resolve the promise after 1.5 seconds
                // In a real app, you would make an actual API call here
                // and handle the response accordingly
                const isSuccess = Math.random() > 0.1; // 90% success rate for demo
                
                if (isSuccess) {
                    resolve({ success: true, data });
                } else {
                    reject(new Error('Network error. Please try again later.'));
                }
            }, 1500);
        });
    }
    
    // Show success/error message
    function showSuccessMessage(message, isError = false) {
        // Remove any existing messages
        const existingMessage = form.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create and show new message
        const messageElement = document.createElement('div');
        messageElement.className = `success-message ${isError ? 'error' : ''}`;
        messageElement.textContent = message;
        
        // Insert before the submit button
        const submitButton = form.querySelector('button[type="submit"]');
        form.insertBefore(messageElement, submitButton);
        
        // Auto-hide message after 5 seconds
        setTimeout(() => {
            messageElement.classList.add('show');
            
            setTimeout(() => {
                messageElement.classList.remove('show');
                setTimeout(() => {
                    if (messageElement.parentNode) {
                        messageElement.remove();
                    }
                }, 300);
            }, 5000);
        }, 10);
    }
    
    // Initialize form validation
    initFormValidation();
});
