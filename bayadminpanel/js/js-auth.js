/* ============================================
   AUTHENTICATION INTERACTIONS & VALIDATION
   ============================================ */

(function() {
    'use strict';

    // Alert Manager
    const AlertManager = {
        container: null,

        init: function() {
            this.container = document.getElementById('alertContainer') || document.querySelector('#alertContainer');
        },

        show: function(message, type = 'info', duration = 4000) {
            if (!this.container) return;

            const alert = document.createElement('div');
            alert.className = `alert alert-${type} alert-dismissible fade show`;
            alert.setAttribute('role', 'alert');
            
            const iconMap = {
                'primary': 'fa-circle-info',
                'success': 'fa-circle-check',
                'warning': 'fa-triangle-exclamation',
                'danger': 'fa-circle-exclamation',
                'info': 'fa-circle-info'
            };

            alert.innerHTML = `
                <i class="fa-solid ${iconMap[type] || 'fa-info-circle'} me-2"></i>
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;

            this.container.appendChild(alert);

            if (duration) {
                setTimeout(() => {
                    alert.remove();
                }, duration);
            }
        }
    };

    // Password Visibility Toggle
    const PasswordToggle = {
        init: function() {
            const toggles = document.querySelectorAll('.password-toggle');
            toggles.forEach(toggle => {
                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    const input = toggle.closest('.input-group').querySelector('input[type="password"], input[type="text"]');
                    if (input) {
                        const isPassword = input.type === 'password';
                        input.type = isPassword ? 'text' : 'password';
                        toggle.innerHTML = `<i class="fa-solid fa-${isPassword ? 'eye-slash' : 'eye'}"></i>`;
                    }
                });
            });
        }
    };

    // Password Strength Indicator
    const PasswordStrength = {
        init: function() {
            const passwordInputs = document.querySelectorAll('#password, #newPassword');
            passwordInputs.forEach(input => {
                input.addEventListener('input', () => {
                    this.checkStrength(input);
                });
            });
        },

        checkStrength: function(input) {
            const password = input.value;
            const meter = document.getElementById('strengthMeter');
            const text = document.getElementById('strengthText');

            if (!meter || !text) return;

            let strength = 0;
            const checks = {
                length: password.length >= 8,
                uppercase: /[A-Z]/.test(password),
                number: /\d/.test(password),
                special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
            };

            // Update visual requirements if they exist
            Object.entries(checks).forEach(([key, value]) => {
                const req = document.getElementById(`req-${key}`);
                if (req) {
                    if (value) {
                        req.classList.add('met');
                        req.querySelector('i').className = 'fa-solid fa-check-circle';
                    } else {
                        req.classList.remove('met');
                        req.querySelector('i').className = 'fa-solid fa-circle';
                    }
                }
            });

            strength = Object.values(checks).filter(Boolean).length;

            // Update meter
            meter.className = 'strength-meter-fill';
            if (strength <= 1) {
                meter.classList.add('strength-weak');
                text.textContent = 'Weak password';
                text.className = 'text-danger d-block mt-2';
            } else if (strength <= 2) {
                meter.classList.add('strength-medium');
                text.textContent = 'Fair password';
                text.className = 'text-warning d-block mt-2';
            } else if (strength >= 3) {
                meter.classList.add('strength-strong');
                text.textContent = 'Strong password';
                text.className = 'text-success d-block mt-2';
            }
        }
    };

    // Password Confirmation
    const PasswordConfirm = {
        init: function() {
            const confirmInputs = document.querySelectorAll('#confirmPassword');
            const passwordInputs = document.querySelectorAll('#password, #newPassword');

            confirmInputs.forEach(confirmInput => {
                passwordInputs.forEach(passwordInput => {
                    if (passwordInput) {
                        confirmInput.addEventListener('input', () => {
                            this.validateMatch(passwordInput, confirmInput);
                        });
                    }
                });
            });
        },

        validateMatch: function(passwordInput, confirmInput) {
            const feedback = document.getElementById('matchFeedback');
            if (!feedback) return;

            if (confirmInput.value === '') {
                feedback.textContent = '';
                confirmInput.closest('.input-group')?.style.borderColor = '';
            } else if (passwordInput.value === confirmInput.value) {
                feedback.textContent = '✓ Passwords match';
                feedback.className = 'text-success d-block mt-2';
                confirmInput.closest('.input-group')?.classList.remove('border-danger');
            } else {
                feedback.textContent = '✗ Passwords do not match';
                feedback.className = 'text-danger d-block mt-2';
                confirmInput.closest('.input-group')?.classList.add('border-danger');
            }
        }
    };

    // OTP Input Handler
    const OTPHandler = {
        init: function() {
            const otpInputs = document.querySelectorAll('.otp-input');
            if (otpInputs.length === 0) return;

            otpInputs.forEach((input, index) => {
                input.addEventListener('input', (e) => {
                    if (e.target.value.length > 0) {
                        e.target.value = e.target.value.slice(0, 1);
                        if (index < otpInputs.length - 1) {
                            otpInputs[index + 1].focus();
                        }
                    }
                });

                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Backspace' && input.value === '' && index > 0) {
                        otpInputs[index - 1].focus();
                    }
                });

                input.addEventListener('paste', (e) => {
                    e.preventDefault();
                    const paste = (e.clipboardData || window.clipboardData).getData('text');
                    const pasteArray = paste.split('');
                    
                    pasteArray.forEach((char, i) => {
                        if (index + i < otpInputs.length && /^\d$/.test(char)) {
                            otpInputs[index + i].value = char;
                        }
                    });

                    otpInputs[Math.min(index + pasteArray.length, otpInputs.length - 1)].focus();
                });
            });
        },

        getOTPCode: function() {
            const otpInputs = document.querySelectorAll('.otp-input');
            return Array.from(otpInputs).map(input => input.value).join('');
        }
    };

    // OTP Timer
    const OTPTimer = {
        init: function() {
            const timerElement = document.getElementById('timer');
            const resendBtn = document.getElementById('resendBtn');

            if (timerElement) {
                this.startTimer(120, timerElement);
            }

            if (resendBtn) {
                resendBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.startResendTimer(30, resendBtn);
                });
            }
        },

        startTimer: function(duration, element) {
            let remaining = duration;
            const interval = setInterval(() => {
                const minutes = Math.floor(remaining / 60);
                const seconds = remaining % 60;
                element.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

                if (remaining <= 0) {
                    clearInterval(interval);
                    element.textContent = '0:00';
                    document.getElementById('timerText').classList.add('text-danger');
                }

                remaining--;
            }, 1000);
        },

        startResendTimer: function(duration, button) {
            const resendText = document.getElementById('resendText');
            const resendTimer = document.getElementById('resendTimer');
            const resendTime = document.getElementById('resendTime');

            button.disabled = true;
            resendText.style.display = 'none';
            resendTimer.style.display = 'inline';

            let remaining = duration;
            const interval = setInterval(() => {
                resendTime.textContent = remaining;

                if (remaining <= 0) {
                    clearInterval(interval);
                    button.disabled = false;
                    resendText.style.display = 'inline';
                    resendTimer.style.display = 'none';
                }

                remaining--;
            }, 1000);
        }
    };

    // Form Validation
    const FormValidation = {
        init: function() {
            const forms = document.querySelectorAll('.auth-form');
            forms.forEach(form => {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.validateForm(form);
                });
            });
        },

        validateForm: function(form) {
            const formId = form.id;
            
            switch(formId) {
                case 'signinForm':
                    this.validateSignIn(form);
                    break;
                case 'signupForm':
                    this.validateSignUp(form);
                    break;
                case 'forgotPasswordForm':
                    this.validateForgotPassword(form);
                    break;
                case 'resetPasswordForm':
                    this.validateResetPassword(form);
                    break;
                case 'twoStepForm':
                    this.validateTwoStep(form);
                    break;
            }
        },

        validateSignIn: function(form) {
            const email = form.querySelector('#email').value.trim();
            const password = form.querySelector('#password').value;

            if (!email) {
                AlertManager.show('Please enter your email address', 'danger');
                return;
            }

            if (!this.isValidEmail(email)) {
                AlertManager.show('Please enter a valid email address', 'danger');
                return;
            }

            if (!password) {
                AlertManager.show('Please enter your password', 'danger');
                return;
            }

            AlertManager.show('Sign in successful! Redirecting...', 'success');
            setTimeout(() => {
                // window.location.href = '/dashboard';
            }, 1500);
        },

        validateSignUp: function(form) {
            const fullname = form.querySelector('#fullname').value.trim();
            const email = form.querySelector('#email').value.trim();
            const password = form.querySelector('#password').value;
            const confirmPassword = form.querySelector('#confirmPassword').value;
            const terms = form.querySelector('#terms').checked;

            if (!fullname) {
                AlertManager.show('Please enter your full name', 'danger');
                return;
            }

            if (!email) {
                AlertManager.show('Please enter your email address', 'danger');
                return;
            }

            if (!this.isValidEmail(email)) {
                AlertManager.show('Please enter a valid email address', 'danger');
                return;
            }

            if (!password || password.length < 8) {
                AlertManager.show('Password must be at least 8 characters long', 'danger');
                return;
            }

            if (password !== confirmPassword) {
                AlertManager.show('Passwords do not match', 'danger');
                return;
            }

            if (!terms) {
                AlertManager.show('Please accept the terms and conditions', 'danger');
                return;
            }

            AlertManager.show('Account created successfully! Redirecting to verify email...', 'success');
            setTimeout(() => {
                // window.location.href = '/verify-email';
            }, 1500);
        },

        validateForgotPassword: function(form) {
            const email = form.querySelector('#email').value.trim();

            if (!email) {
                AlertManager.show('Please enter your email address', 'danger');
                return;
            }

            if (!this.isValidEmail(email)) {
                AlertManager.show('Please enter a valid email address', 'danger');
                return;
            }

            AlertManager.show('Reset link sent to ' + email, 'success');
        },

        validateResetPassword: function(form) {
            const password = form.querySelector('#newPassword').value;
            const confirmPassword = form.querySelector('#confirmPassword').value;

            if (!password || password.length < 8) {
                AlertManager.show('Password must be at least 8 characters long', 'danger');
                return;
            }

            if (password !== confirmPassword) {
                AlertManager.show('Passwords do not match', 'danger');
                return;
            }

            AlertManager.show('Password updated successfully! Redirecting...', 'success');
            setTimeout(() => {
                // window.location.href = '/sign-in';
            }, 1500);
        },

        validateTwoStep: function(form) {
            const otp = OTPHandler.getOTPCode();

            if (otp.length !== 6) {
                AlertManager.show('Please enter a valid 6-digit code', 'danger');
                return;
            }

            AlertManager.show('Verification successful! Redirecting...', 'success');
            setTimeout(() => {
                // window.location.href = '/dashboard';
            }, 1500);
        },

        isValidEmail: function(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
    };

    // Remember Me
    const RememberMe = {
        init: function() {
            const rememberCheckbox = document.getElementById('rememberMe');
            if (!rememberCheckbox) return;

            // Load saved email if exists
            const savedEmail = localStorage.getItem('auth_email');
            const emailInput = document.getElementById('email');
            if (savedEmail && emailInput) {
                emailInput.value = savedEmail;
                rememberCheckbox.checked = true;
            }

            rememberCheckbox.addEventListener('change', () => {
                if (rememberCheckbox.checked && emailInput) {
                    localStorage.setItem('auth_email', emailInput.value);
                } else {
                    localStorage.removeItem('auth_email');
                }
            });
        }
    };

    // Keyboard Navigation
    const KeyboardNav = {
        init: function() {
            document.addEventListener('keydown', (e) => {
                // Submit form on Enter
                if (e.key === 'Enter') {
                    const form = document.querySelector('.auth-form');
                    const activeElement = document.activeElement;
                    
                    // Don't submit if user is typing in textarea
                    if (activeElement.tagName !== 'TEXTAREA') {
                        if (form) {
                            const submitBtn = form.querySelector('button[type="submit"]');
                            if (submitBtn) {
                                submitBtn.click();
                            }
                        }
                    }
                }

                // Password toggle on Ctrl+Shift+P
                if (e.ctrlKey && e.shiftKey && e.key === 'P') {
                    e.preventDefault();
                    const toggle = document.querySelector('.password-toggle');
                    if (toggle) {
                        toggle.click();
                    }
                }
            });
        }
    };

    // Email Input Enhancements
    const EmailInput = {
        init: function() {
            const emailInputs = document.querySelectorAll('input[type="email"]');
            emailInputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateEmail(input);
                });
            });
        },

        validateEmail: function(input) {
            const email = input.value.trim();
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !re.test(email)) {
                input.closest('.input-group')?.classList.add('border-danger');
            } else {
                input.closest('.input-group')?.classList.remove('border-danger');
            }
        }
    };

    // Main Initialization
    function initialize() {
        AlertManager.init();
        PasswordToggle.init();
        PasswordStrength.init();
        PasswordConfirm.init();
        OTPHandler.init();
        OTPTimer.init();
        FormValidation.init();
        RememberMe.init();
        KeyboardNav.init();
        EmailInput.init();

        console.log('Authentication module initialized');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }

    // Expose to global scope
    window.AuthModule = {
        AlertManager,
        PasswordStrength,
        OTPHandler,
        FormValidation
    };
})();
