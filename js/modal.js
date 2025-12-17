// Modal Window Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get modal elements
    const modal = document.getElementById('appointmentModal');
    const openModalButtons = document.querySelectorAll('.open-modal');
    const closeModalButton = document.querySelector('.modal__close');
    const modalContent = document.querySelector('.modal__content');
    
    // Open modal function
    function openModal() {
        // Reset form when opening modal
        const form = document.getElementById('appointmentForm');
        if (form) {
            form.reset();
            // Remove any existing success messages or error states
            const successMessage = document.querySelector('.success-message');
            if (successMessage) {
                successMessage.style.display = 'none';
            }
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });
        }
        
        // Show modal with animation
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
            // Focus on first form element for better UX
            const firstInput = modal.querySelector('input, select, textarea');
            if (firstInput) firstInput.focus();
        }, 10);
        
        // Prevent body from scrolling when modal is open
        document.body.style.overflow = 'hidden';
        
        // Close modal when clicking outside of content
        modal.addEventListener('click', closeOnBackdropClick);
    }
    
    // Close modal function
    function closeModal() {
        modal.classList.remove('active');
        
        // Wait for animation to complete before hiding
        setTimeout(() => {
            modal.style.display = 'none';
            // Re-enable body scrolling
            document.body.style.overflow = '';
        }, 300);
        
        // Remove event listener to prevent memory leaks
        modal.removeEventListener('click', closeOnBackdropClick);
    }
    
    // Close modal when clicking on the backdrop (outside the modal content)
    function closeOnBackdropClick(e) {
        if (e.target === modal) {
            closeModal();
        }
    }
    
    // Close modal when pressing Escape key
    function handleEscapeKey(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    }
    
    // Add click event listeners to all open modal buttons
    openModalButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });
    
    // Close modal when clicking the close button
    if (closeModalButton) {
        closeModalButton.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', handleEscapeKey);
    
    // Prevent modal from closing when clicking inside the modal content
    if (modalContent) {
        modalContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Auto-close modal after form submission (handled in form-validation.js)
    window.closeModal = closeModal;
});

// Function to open modal with pre-selected service
function openModalWithService(serviceType) {
    const modal = document.getElementById('appointmentModal');
    const serviceSelect = document.getElementById('service');
    
    if (serviceSelect) {
        // Find the option that matches the service type
        for (let i = 0; i < serviceSelect.options.length; i++) {
            if (serviceSelect.options[i].value === serviceType) {
                serviceSelect.selectedIndex = i;
                break;
            }
        }
    }
    
    // Open the modal
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // Focus on the name field for better UX
    const nameInput = document.getElementById('name');
    if (nameInput) nameInput.focus();
    
    // Prevent body from scrolling when modal is open
    document.body.style.overflow = 'hidden';
}
