// Settings Page JavaScript

document.addEventListener('DOMContentLoaded', function() {

    // Initialize
    initializeSettings();
    setupEventListeners();

    // Initialize Settings
    function initializeSettings() {
        // Load saved settings from localStorage
        loadSettings();

        // Highlight active nav item on page load
        highlightActiveNav();
    }

    // Setup Event Listeners
    function setupEventListeners() {
        // Save All Settings Button
        const saveAllBtn = document.getElementById('saveAllSettings');
        if (saveAllBtn) {
            saveAllBtn.addEventListener('click', saveAllSettings);
        }

        // Form inputs - auto-save on change
        const formInputs = document.querySelectorAll('.form-control, .form-select, .form-check-input');
        formInputs.forEach(input => {
            input.addEventListener('change', function() {
                showToast('Setting updated', 'success');
            });
        });

        // Theme Selection
        const themeRadios = document.querySelectorAll('input[name="theme"]');
        themeRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                applyTheme(this.id);
            });
        });

        // Accent Color Selection
        const colorRadios = document.querySelectorAll('input[name="accentColor"]');
        colorRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                applyAccentColor(this.id);
            });
        });

        // Password Update
        const updatePasswordBtn = document.querySelector('.btn-primary');
        if (updatePasswordBtn && updatePasswordBtn.textContent.includes('Update Password')) {
            updatePasswordBtn.addEventListener('click', updatePassword);
        }

        // Clear Cache Buttons
        const clearCacheBtns = document.querySelectorAll('.btn-outline-danger');
        clearCacheBtns.forEach(btn => {
            if (btn.textContent.includes('Clear Cache')) {
                btn.addEventListener('click', function() {
                    clearCache(this);
                });
            }
        });

        // 2FA Toggles
        const enable2FA = document.getElementById('enable2FA');
        const enableSMS = document.getElementById('enableSMS');
        const enableEmail = document.getElementById('enableEmail');

        if (enable2FA) {
            enable2FA.addEventListener('change', function() {
                handle2FAToggle('Authenticator App', this.checked);
            });
        }

        if (enableSMS) {
            enableSMS.addEventListener('change', function() {
                handle2FAToggle('SMS', this.checked);
            });
        }

        if (enableEmail) {
            enableEmail.addEventListener('change', function() {
                handle2FAToggle('Email', this.checked);
            });
        }

        // Test Database Connection
        const testConnectionBtn = document.querySelector('.btn-outline-primary');
        if (testConnectionBtn && testConnectionBtn.textContent.includes('Test Connection')) {
            testConnectionBtn.addEventListener('click', testDatabaseConnection);
        }

        // Create Backup
        const backupBtn = document.querySelector('.btn-primary');
        if (backupBtn && backupBtn.textContent.includes('Create Backup')) {
            backupBtn.addEventListener('click', createBackup);
        }
    }

    // Save All Settings
    function saveAllSettings() {
        // Show loading state
        const btn = document.getElementById('saveAllSettings');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Saving...';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Collect all form data
            const settings = {
                general: collectGeneralSettings(),
                profile: collectProfileSettings(),
                security: collectSecuritySettings(),
                notifications: collectNotificationSettings(),
                appearance: collectAppearanceSettings(),
                privacy: collectPrivacySettings()
            };

            // Save to localStorage
            localStorage.setItem('nexusSettings', JSON.stringify(settings));

            // Reset button
            btn.innerHTML = originalText;
            btn.disabled = false;

            // Show success message
            showToast('All settings saved successfully!', 'success');
        }, 1000);
    }

    // Collect Settings Functions
    function collectGeneralSettings() {
        return {
            companyName: document.querySelector('input[placeholder="Enter company name"]')?.value || '',
            businessType: document.querySelector('select')?.value || '',
            currency: document.querySelectorAll('select')[1]?.value || '',
            timezone: document.querySelectorAll('select')[2]?.value || ''
        };
    }

    function collectProfileSettings() {
        return {
            firstName: document.querySelector('input[value="Alex"]')?.value || '',
            lastName: document.querySelector('input[value="Johnson"]')?.value || '',
            email: document.querySelector('input[value="alex.johnson@example.com"]')?.value || ''
        };
    }

    function collectSecuritySettings() {
        return {
            twoFactorAuth: document.getElementById('enable2FA')?.checked || false,
            smsVerification: document.getElementById('enableSMS')?.checked || false,
            emailVerification: document.getElementById('enableEmail')?.checked || false
        };
    }

    function collectNotificationSettings() {
        return {
            orderUpdates: document.getElementById('notifOrder')?.checked || false,
            marketing: document.getElementById('notifMarketing')?.checked || false,
            security: document.getElementById('notifSecurity')?.checked || false,
            productUpdates: document.getElementById('notifProduct')?.checked || false,
            weeklyReports: document.getElementById('notifReports')?.checked || false
        };
    }

    function collectAppearanceSettings() {
        const theme = document.querySelector('input[name="theme"]:checked')?.id || 'themeLight';
        const accentColor = document.querySelector('input[name="accentColor"]:checked')?.id || 'accentBlue';

        return {
            theme: theme,
            accentColor: accentColor,
            compactMode: document.getElementById('compactMode')?.checked || false,
            sidebarFixed: document.getElementById('sidebarFixed')?.checked || false
        };
    }

    function collectPrivacySettings() {
        return {
            profileVisible: document.getElementById('profileVisible')?.checked || false,
            activityStatus: document.getElementById('activityStatus')?.checked || false,
            searchIndexing: document.getElementById('searchIndexing')?.checked || false,
            analytics: document.getElementById('analytics')?.checked || false
        };
    }

    // Load Settings
    function loadSettings() {
        const savedSettings = localStorage.getItem('nexusSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            // Apply saved settings to form
            applySettings(settings);
        }
    }

    function applySettings(settings) {
        // This would apply saved settings to the form
        // Implementation depends on your specific needs
        console.log('Applying settings:', settings);
    }

    // Apply Theme
    function applyTheme(themeId) {
        const body = document.body;

        switch(themeId) {
            case 'themeLight':
                body.classList.remove('dark-mode');
                showToast('Light theme activated', 'success');
                break;
            case 'themeDark':
                body.classList.add('dark-mode');
                showToast('Dark theme activated', 'success');
                break;
            case 'themeAuto':
                // Check system preference
                if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    body.classList.add('dark-mode');
                } else {
                    body.classList.remove('dark-mode');
                }
                showToast('Auto theme activated', 'success');
                break;
        }

        // Save preference
        localStorage.setItem('theme', themeId);
    }

    // Apply Accent Color
    function applyAccentColor(colorId) {
        const colorMap = {
            'accentBlue': '#6366f1',
            'accentPurple': '#8b5cf6',
            'accentGreen': '#10b981',
            'accentRed': '#ef4444',
            'accentOrange': '#f97316'
        };

        const color = colorMap[colorId];
        if (color) {
            document.documentElement.style.setProperty('--accent-color', color);
            showToast('Accent color updated', 'success');
            localStorage.setItem('accentColor', colorId);
        }
    }

    // Update Password
    function updatePassword() {
        const currentPassword = document.querySelector('input[placeholder="Enter current password"]')?.value;
        const newPassword = document.querySelector('input[placeholder="Enter new password"]')?.value;
        const confirmPassword = document.querySelector('input[placeholder="Confirm new password"]')?.value;

        // Validation
        if (!currentPassword || !newPassword || !confirmPassword) {
            showToast('Please fill in all password fields', 'danger');
            return;
        }

        if (newPassword !== confirmPassword) {
            showToast('New passwords do not match', 'danger');
            return;
        }

        if (newPassword.length < 8) {
            showToast('Password must be at least 8 characters', 'danger');
            return;
        }

        // Simulate API call
        showToast('Password updated successfully!', 'success');

        // Clear password fields
        document.querySelector('input[placeholder="Enter current password"]').value = '';
        document.querySelector('input[placeholder="Enter new password"]').value = '';
        document.querySelector('input[placeholder="Confirm new password"]').value = '';
    }

    // Handle 2FA Toggle
    function handle2FAToggle(method, enabled) {
        if (enabled) {
            showToast(`${method} verification enabled`, 'success');
        } else {
            showToast(`${method} verification disabled`, 'warning');
        }
    }

    // Clear Cache
    function clearCache(button) {
        const cacheType = button.parentElement.querySelector('h6').textContent;
        const originalText = button.textContent;

        button.textContent = 'Clearing...';
        button.disabled = true;

        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            showToast(`${cacheType} cleared successfully`, 'success');
        }, 1000);
    }

    // Test Database Connection
    function testDatabaseConnection() {
        const btn = event.target;
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Testing...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            showToast('Database connection successful!', 'success');
        }, 1500);
    }

    // Create Backup
    function createBackup() {
        const btn = event.target.closest('button');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Creating Backup...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            showToast('Backup created successfully!', 'success');
        }, 2000);
    }

    // Highlight Active Nav
    function highlightActiveNav() {
        const hash = window.location.hash || '#general';
        const navLinks = document.querySelectorAll('.settings-nav .nav-link');

        navLinks.forEach(link => {
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            }
        });
    }

    // Show Toast Notification
    function showToast(message, type = 'info') {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `alert alert-${type} position-fixed top-0 end-0 m-3 fade show`;
        toast.style.zIndex = '9999';
        toast.style.minWidth = '300px';
        toast.innerHTML = `
            <div class="d-flex align-items-center justify-content-between">
                <span>${message}</span>
                <button type="button" class="btn-close ms-3" onclick="this.parentElement.parentElement.remove()"></button>
            </div>
        `;

        // Add to page
        document.body.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 150);
        }, 3000);
    }

    // Listen for hash changes
    window.addEventListener('hashchange', function() {
        highlightActiveNav();
    });

});