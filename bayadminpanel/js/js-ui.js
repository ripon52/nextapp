/* ============================================
   UI ELEMENTS INTERACTIONS & ENHANCEMENTS
   ============================================ */

(function() {
    'use strict';

    // Toast Manager
    const ToastManager = {
        container: null,

        init: function() {
            this.container = document.querySelector('.toast-container');
        },

        show: function(message, type = 'info', duration = 3000) {
            if (!this.container) return;

            const toast = document.createElement('div');
            toast.className = `alert alert-${type} alert-dismissible fade show`;
            toast.setAttribute('role', 'alert');
            
            const iconMap = {
                'primary': 'fa-circle-info',
                'success': 'fa-circle-check',
                'warning': 'fa-triangle-exclamation',
                'danger': 'fa-circle-exclamation',
                'info': 'fa-circle-info'
            };

            toast.innerHTML = `
                <i class="fa-solid ${iconMap[type] || 'fa-info-circle'} me-2"></i>
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;

            this.container.appendChild(toast);

            if (duration) {
                setTimeout(() => {
                    toast.remove();
                }, duration);
            }
        }
    };

    // Tooltip & Popover Manager
    const TooltipManager = {
        init: function() {
            // Initialize all tooltips
            const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
            tooltipElements.forEach(el => {
                new bootstrap.Tooltip(el);
            });

            // Initialize all popovers
            const popoverElements = document.querySelectorAll('[data-bs-toggle="popover"]');
            popoverElements.forEach(el => {
                new bootstrap.Popover(el);
            });
        }
    };

    // Button Interaction
    const ButtonInteraction = {
        init: function() {
            document.addEventListener('click', (e) => {
                if (e.target.classList.contains('btn') && e.target.tagName === 'BUTTON') {
                    // Add click ripple effect
                    this.createRipple(e);
                }
            });
        },

        createRipple: function(event) {
            const button = event.currentTarget;
            const ripple = document.createElement('span');
            
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        }
    };

    // Modal Enhancements
    const ModalEnhancer = {
        init: function() {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                modal.addEventListener('show.bs.modal', () => {
                    document.body.style.overflow = 'hidden';
                });

                modal.addEventListener('hidden.bs.modal', () => {
                    document.body.style.overflow = '';
                });
            });
        }
    };

    // Counter Animation
    const CounterAnimation = {
        init: function() {
            const counters = document.querySelectorAll('[data-count]');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'), 10);
                const duration = parseInt(counter.getAttribute('data-duration'), 10) || 2000;
                this.animate(counter, target, duration);
            });
        },

        animate: function(element, target, duration) {
            let current = 0;
            const increment = target / (duration / 16);
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 16);
        }
    };

    // Badge Interaction
    const BadgeInteraction = {
        init: function() {
            // Dynamically generated badges can be enhanced here
            this.setupBadgeAnimation();
        },

        setupBadgeAnimation: function() {
            const badges = document.querySelectorAll('.badge');
            badges.forEach((badge, index) => {
                badge.style.animationDelay = (index * 0.1) + 's';
            });
        }
    };

    // Progress Bar Animation
    const ProgressBarAnimation = {
        init: function() {
            const progressBars = document.querySelectorAll('.progress-bar');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
        }
    };

    // Alert Auto-dismiss
    const AlertManager = {
        init: function() {
            const alerts = document.querySelectorAll('.alert');
            alerts.forEach(alert => {
                if (alert.hasAttribute('data-auto-dismiss')) {
                    const duration = parseInt(alert.getAttribute('data-auto-dismiss'), 10) || 5000;
                    setTimeout(() => {
                        alert.remove();
                    }, duration);
                }
            });
        }
    };

    // List Item Hover Effect
    const ListEnhancer = {
        init: function() {
            const listItems = document.querySelectorAll('.list-unstyled li');
            listItems.forEach(item => {
                item.addEventListener('mouseenter', () => {
                    item.style.paddingLeft = '0.5rem';
                    item.style.transition = 'all 0.2s ease';
                });

                item.addEventListener('mouseleave', () => {
                    item.style.paddingLeft = '0';
                });
            });
        }
    };

    // Pagination Enhancements
    const PaginationEnhancer = {
        init: function() {
            const pageLinks = document.querySelectorAll('.page-link');
            pageLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    if (!link.closest('.page-item.disabled') && !link.closest('.page-item.active')) {
                        // You can add pagination logic here
                        console.log('Navigate to page:', link.textContent);
                    }
                });
            });
        }
    };

    // Breadcrumb Interaction
    const BreadcrumbEnhancer = {
        init: function() {
            const breadcrumbLinks = document.querySelectorAll('.breadcrumb-item a');
            breadcrumbLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    // Add navigation tracking if needed
                });
            });
        }
    };

    // Color Palette Copy to Clipboard
    const ColorPaletteManager = {
        init: function() {
            const colorCards = document.querySelectorAll('.color-card');
            colorCards.forEach(card => {
                const colorCode = card.querySelector('.color-code');
                if (colorCode) {
                    card.style.cursor = 'pointer';
                    card.addEventListener('click', () => {
                        const hex = colorCode.textContent;
                        this.copyToClipboard(hex);
                        this.showCopyFeedback(card);
                    });
                }
            });
        },

        copyToClipboard: function(text) {
            navigator.clipboard.writeText(text).then(() => {
                console.log('Copied to clipboard:', text);
            });
        },

        showCopyFeedback: function(card) {
            const originalText = card.querySelector('.color-code').textContent;
            card.querySelector('.color-code').textContent = 'Copied!';
            
            setTimeout(() => {
                card.querySelector('.color-code').textContent = originalText;
            }, 1500);
        }
    };

    // Form Enhancements (if forms exist on page)
    const FormEnhancer = {
        init: function() {
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                form.addEventListener('submit', (e) => {
                    if (!form.classList.contains('needs-validation')) return;
                    
                    if (!form.checkValidity()) {
                        e.preventDefault();
                        e.stopPropagation();
                    }
                    
                    form.classList.add('was-validated');
                });
            });
        }
    };

    // Responsive Table Wrapper
    const TableResponsive = {
        init: function() {
            const tables = document.querySelectorAll('table');
            tables.forEach(table => {
                if (!table.closest('.table-responsive')) {
                    const wrapper = document.createElement('div');
                    wrapper.className = 'table-responsive';
                    table.parentNode.insertBefore(wrapper, table);
                    wrapper.appendChild(table);
                }
            });
        }
    };

    // Main Initialization
    function initialize() {
        ToastManager.init();
        TooltipManager.init();
        ButtonInteraction.init();
        ModalEnhancer.init();
        CounterAnimation.init();
        BadgeInteraction.init();
        ProgressBarAnimation.init();
        AlertManager.init();
        ListEnhancer.init();
        PaginationEnhancer.init();
        BreadcrumbEnhancer.init();
        ColorPaletteManager.init();
        FormEnhancer.init();
        TableResponsive.init();

        // Log initialization
        console.log('UI Elements module initialized');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }

    // Expose managers to global scope for external use
    window.UIElements = {
        ToastManager,
        TooltipManager,
        ColorPaletteManager,
        ProgressBarAnimation
    };
})();
