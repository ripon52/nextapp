/* ============================================
   FORM COMPONENTS & LAYOUTS - JavaScript
   ============================================ */

(function() {
    'use strict';

    // ============================================
    // FORM VALIDATION
    // ============================================
    const FormValidation = {
        init() {
            this.setupFormValidation();
            this.setupInputMasks();
            this.setupPasswordToggle();
        },

        setupFormValidation() {
            const forms = document.querySelectorAll('.needs-validation');
            
            Array.from(forms).forEach(form => {
                form.addEventListener('submit', event => {
                    if (!form.checkValidity()) {
                        event.preventDefault();
                        event.stopPropagation();
                    }
                    form.classList.add('was-validated');
                }, false);
            });
        },

        setupInputMasks() {
            // Phone number formatting
            const phoneInputs = document.querySelectorAll('input[type="tel"]');
            phoneInputs.forEach(input => {
                input.addEventListener('input', (e) => {
                    let value = e.target.value.replace(/\D/g, '');
                    if (value.length >= 6) {
                        value = `+1 (${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
                    } else if (value.length >= 3) {
                        value = `+1 (${value.slice(0, 3)}) ${value.slice(3)}`;
                    } else if (value.length > 0) {
                        value = `+1 (${value}`;
                    }
                    e.target.value = value;
                });
            });
        },

        setupPasswordToggle() {
            // Add password visibility toggle buttons if needed
            const passwordInputs = document.querySelectorAll('input[type="password"]');
            passwordInputs.forEach(input => {
                const wrapper = input.parentElement;
                const toggleBtn = document.createElement('button');
                toggleBtn.type = 'button';
                toggleBtn.className = 'btn btn-sm btn-ghost';
                toggleBtn.innerHTML = '<i class="fa-solid fa-eye"></i>';
                toggleBtn.setAttribute('aria-label', 'Toggle password visibility');
                
                toggleBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (input.type === 'password') {
                        input.type = 'text';
                        toggleBtn.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
                    } else {
                        input.type = 'password';
                        toggleBtn.innerHTML = '<i class="fa-solid fa-eye"></i>';
                    }
                });

                // Uncomment below if you want to add toggle buttons
                // wrapper.style.position = 'relative';
                // wrapper.appendChild(toggleBtn);
            });
        }
    };

    // ============================================
    // FORM STATE MANAGEMENT
    // ============================================
    const FormState = {
        init() {
            this.setupFormReset();
            this.setupFormTracking();
        },

        setupFormReset() {
            const resetButtons = document.querySelectorAll('button[type="reset"]');
            resetButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const form = btn.closest('form');
                    if (form) {
                        // Clear validation classes
                        setTimeout(() => {
                            form.classList.remove('was-validated');
                        }, 0);
                    }
                });
            });
        },

        setupFormTracking() {
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                form.addEventListener('change', () => {
                    // Track form state changes if needed
                    console.log('Form state changed');
                });
            });
        }
    };

    // ============================================
    // SELECT ENHANCEMENTS
    // ============================================
    const SelectEnhancements = {
        init() {
            this.setupSelectOptions();
            this.setupMultiSelect();
        },

        setupSelectOptions() {
            const selects = document.querySelectorAll('.form-select');
            selects.forEach(select => {
                select.addEventListener('change', (e) => {
                    // Add active state styling if needed
                    if (e.target.value !== '') {
                        e.target.classList.add('selected');
                    } else {
                        e.target.classList.remove('selected');
                    }
                });
            });
        },

        setupMultiSelect() {
            const multiSelects = document.querySelectorAll('select[multiple]');
            multiSelects.forEach(select => {
                select.addEventListener('change', (e) => {
                    const selected = Array.from(e.target.selectedOptions).map(opt => opt.text);
                    console.log('Selected options:', selected);
                });
            });
        }
    };

    // ============================================
    // FORM SUBMISSION HANDLING
    // ============================================
    const FormSubmission = {
        init() {
            this.setupFormSubmit();
        },

        setupFormSubmit() {
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                form.addEventListener('submit', (e) => {
                    // Check if form has validation class
                    if (form.classList.contains('needs-validation')) {
                        if (!form.checkValidity()) {
                            e.preventDefault();
                            e.stopPropagation();
                        }
                    }
                    
                    // Optionally show loading state on submit button
                    const submitBtn = form.querySelector('button[type="submit"]');
                    if (submitBtn) {
                        submitBtn.disabled = true;
                        const originalText = submitBtn.textContent;
                        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
                        
                        // Re-enable after 2 seconds (replace with actual submission logic)
                        setTimeout(() => {
                            submitBtn.disabled = false;
                            submitBtn.textContent = originalText;
                        }, 2000);
                    }
                });
            });
        }
    };

    // ============================================
    // TEXTAREA AUTO-RESIZE
    // ============================================
    const TextareaAutoResize = {
        init() {
            this.setupAutoResize();
        },

        setupAutoResize() {
            const textareas = document.querySelectorAll('textarea.form-control');
            textareas.forEach(textarea => {
                textarea.addEventListener('input', () => {
                    textarea.style.height = 'auto';
                    textarea.style.height = Math.min(textarea.scrollHeight, 400) + 'px';
                });
            });
        }
    };

    // ============================================
    // INPUT CHARACTER COUNTER
    // ============================================
    const CharacterCounter = {
        init() {
            this.setupCounters();
        },

        setupCounters() {
            const inputs = document.querySelectorAll('[data-maxlength]');
            inputs.forEach(input => {
                const maxLength = input.getAttribute('data-maxlength');
                const counter = document.createElement('small');
                counter.className = 'form-text text-muted';
                counter.textContent = `0 / ${maxLength}`;
                counter.style.display = 'block';
                counter.style.marginTop = '0.25rem';
                
                input.parentElement.appendChild(counter);
                
                input.addEventListener('input', () => {
                    counter.textContent = `${input.value.length} / ${maxLength}`;
                });
            });
        }
    };

    // ============================================
    // INITIALIZATION
    // ============================================
    window.addEventListener('DOMContentLoaded', () => {
        FormValidation.init();
        FormState.init();
        SelectEnhancements.init();
        FormSubmission.init();
        TextareaAutoResize.init();
        CharacterCounter.init();
    });

})();
