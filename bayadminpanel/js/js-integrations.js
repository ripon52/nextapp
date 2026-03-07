// Integrations Page JavaScript

document.addEventListener('DOMContentLoaded', function() {

    // Initialize
    setupIntegrationModal();
    setupApiKeyModal();

    // Setup Integration Modal
    function setupIntegrationModal() {
        const integrationModal = document.getElementById('integrationModal');

        if (integrationModal) {
            integrationModal.addEventListener('show.bs.modal', function(event) {
                const button = event.relatedTarget;
                const integrationName = button.getAttribute('data-integration');
                const integrationIcon = button.getAttribute('data-icon');

                // Update modal content
                const modalTitle = integrationModal.querySelector('#modalIntegrationName');
                const modalIcon = integrationModal.querySelector('#modalIntegrationIcon');
                const modalInput = integrationModal.querySelector('#integrationNameInput');

                if (modalTitle) modalTitle.textContent = integrationName;
                if (modalIcon) {
                    modalIcon.className = integrationIcon + ' me-2';
                }
                if (modalInput) modalInput.value = integrationName;
            });
        }

        // Save Integration Button
        const saveButton = document.getElementById('saveIntegration');
        if (saveButton) {
            saveButton.addEventListener('click', saveIntegration);
        }
    }

    // Save Integration
    function saveIntegration() {
        const form = document.getElementById('integrationForm');

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const integrationName = document.getElementById('integrationNameInput').value;
        const apiKey = form.querySelector('input[placeholder*="API key"]').value;
        const apiSecret = form.querySelector('input[type="password"]').value;
        const webhookUrl = form.querySelector('input[type="url"]').value;
        const isEnabled = document.getElementById('enableIntegration').checked;

        // Show loading state
        const saveBtn = document.getElementById('saveIntegration');
        const originalText = saveBtn.innerHTML;
        saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i>Saving...';
        saveBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Save to localStorage (in real app, this would be an API call)
            const integrations = JSON.parse(localStorage.getItem('integrations') || '{}');
            integrations[integrationName] = {
                apiKey: apiKey,
                apiSecret: apiSecret,
                webhookUrl: webhookUrl,
                enabled: isEnabled,
                connectedAt: new Date().toISOString()
            };
            localStorage.setItem('integrations', JSON.stringify(integrations));

            // Reset button
            saveBtn.innerHTML = originalText;
            saveBtn.disabled = false;

            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('integrationModal'));
            modal.hide();

            // Show success message
            showToast(`${integrationName} integration saved successfully!`, 'success');

            // Reset form
            form.reset();
        }, 1000);
    }

    // Setup API Key Modal
    function setupApiKeyModal() {
        const generateButton = document.getElementById('generateApiKey');
        if (generateButton) {
            generateButton.addEventListener('click', generateApiKey);
        }
    }

    // Generate API Key
    function generateApiKey() {
        const form = document.getElementById('apiKeyForm');

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const keyName = form.querySelector('input[placeholder*="Production"]').value;
        const environment = form.querySelector('select').value;
        const permRead = document.getElementById('permRead').checked;
        const permWrite = document.getElementById('permWrite').checked;
        const permDelete = document.getElementById('permDelete').checked;

        // Show loading state
        const generateBtn = document.getElementById('generateApiKey');
        const originalText = generateBtn.innerHTML;
        generateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i>Generating...';
        generateBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Generate random API key
            const prefix = environment === 'production' ? 'sk_live' : 'sk_test';
            const randomKey = generateRandomKey(32);
            const apiKey = `${prefix}_${randomKey}`;

            // Save to localStorage
            const apiKeys = JSON.parse(localStorage.getItem('apiKeys') || '[]');
            apiKeys.push({
                name: keyName,
                key: apiKey,
                environment: environment,
                permissions: {
                    read: permRead,
                    write: permWrite,
                    delete: permDelete
                },
                createdAt: new Date().toISOString()
            });
            localStorage.setItem('apiKeys', JSON.stringify(apiKeys));

            // Reset button
            generateBtn.innerHTML = originalText;
            generateBtn.disabled = false;

            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('apiKeyModal'));
            modal.hide();

            // Show API key in a new modal or alert
            showApiKeySuccess(apiKey);

            // Reset form
            form.reset();
        }, 1000);
    }

    // Generate Random Key
    function generateRandomKey(length) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    // Show API Key Success
    function showApiKeySuccess(apiKey) {
        // Create a custom modal/alert to show the API key
        const alertHtml = `
            <div class="modal fade" id="apiKeySuccessModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header bg-success text-white">
                            <h5 class="modal-title">
                                <i class="fa-solid fa-check-circle me-2"></i>
                                API Key Generated Successfully
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="alert alert-warning">
                                <i class="fa-solid fa-triangle-exclamation me-2"></i>
                                <strong>Important:</strong> Copy this key now. You won't be able to see it again!
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-medium">Your API Key</label>
                                <div class="input-group">
                                    <input type="text" class="form-control" value="${apiKey}" id="generatedApiKey" readonly>
                                    <button class="btn btn-outline-secondary" type="button" onclick="copyApiKey()">
                                        <i class="fa-solid fa-copy"></i> Copy
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Done</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove existing success modal if any
        const existingModal = document.getElementById('apiKeySuccessModal');
        if (existingModal) {
            existingModal.remove();
        }

        // Add new modal to body
        document.body.insertAdjacentHTML('beforeend', alertHtml);

        // Show modal
        const successModal = new bootstrap.Modal(document.getElementById('apiKeySuccessModal'));
        successModal.show();

        // Remove modal from DOM after it's hidden
        document.getElementById('apiKeySuccessModal').addEventListener('hidden.bs.modal', function() {
            this.remove();
        });
    }

    // Copy API Key Function (global)
    window.copyApiKey = function() {
        const apiKeyInput = document.getElementById('generatedApiKey');
        apiKeyInput.select();
        document.execCommand('copy');
        showToast('API key copied to clipboard!', 'success');
    };

    // Show Toast Notification
    function showToast(message, type = 'info') {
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

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 150);
        }, 3000);
    }

});
