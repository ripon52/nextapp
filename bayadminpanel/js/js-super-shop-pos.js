/**
 * SUPER SHOP POS SYSTEM
 * Professional Retail Point of Sale System
 * Designed for large retail stores like Walmart
 */

// ==================== STATE MANAGEMENT ====================
const POS = {
    cart: [],
    cartCount: 0,
    subtotal: 0,
    tax: 0,
    taxRate: 0.085, // 8.5%
    discount: 0,
    total: 0,
    currentPaymentMethod: 'cash',
    currentCustomer: null,
    heldOrders: [],
    transactionCounter: 1,
};

// ==================== SAMPLE PRODUCTS DATA ====================
const products = [
    // Grocery
    { id: 1, name: 'Organic Bananas', code: 'FRT001', barcode: '1234567890123', price: 2.99, category: 'grocery', stock: 150, unit: 'lb' },
    { id: 2, name: 'Fresh Milk 1 Gallon', code: 'DRY001', barcode: '2234567890123', price: 4.49, category: 'grocery', stock: 80, unit: 'ea' },
    { id: 3, name: 'Whole Wheat Bread', code: 'BKY001', barcode: '3234567890123', price: 3.29, category: 'grocery', stock: 60, unit: 'ea' },
    { id: 4, name: 'Eggs Dozen', code: 'DRY002', barcode: '4234567890123', price: 5.99, category: 'grocery', stock: 100, unit: 'ea' },
    { id: 5, name: 'Orange Juice 64oz', code: 'BEV001', barcode: '5234567890123', price: 6.49, category: 'grocery', stock: 45, unit: 'ea' },

    // Electronics
    { id: 6, name: 'USB-C Cable 6ft', code: 'ELC001', barcode: '6234567890123', price: 12.99, category: 'electronics', stock: 200, unit: 'ea' },
    { id: 7, name: 'Wireless Mouse', code: 'ELC002', barcode: '7234567890123', price: 24.99, category: 'electronics', stock: 75, unit: 'ea' },
    { id: 8, name: 'Phone Screen Protector', code: 'ELC003', barcode: '8234567890123', price: 9.99, category: 'electronics', stock: 120, unit: 'ea' },
    { id: 9, name: 'Bluetooth Earbuds', code: 'ELC004', barcode: '9234567890123', price: 49.99, category: 'electronics', stock: 50, unit: 'ea' },
    { id: 10, name: 'Power Bank 10000mAh', code: 'ELC005', barcode: '1334567890123', price: 29.99, category: 'electronics', stock: 65, unit: 'ea' },

    // Clothing
    { id: 11, name: 'Cotton T-Shirt', code: 'CLT001', barcode: '1434567890123', price: 14.99, category: 'clothing', stock: 200, unit: 'ea' },
    { id: 12, name: 'Denim Jeans', code: 'CLT002', barcode: '1534567890123', price: 39.99, category: 'clothing', stock: 120, unit: 'ea' },
    { id: 13, name: 'Running Shoes', code: 'CLT003', barcode: '1634567890123', price: 59.99, category: 'clothing', stock: 80, unit: 'ea' },
    { id: 14, name: 'Baseball Cap', code: 'CLT004', barcode: '1734567890123', price: 18.99, category: 'clothing', stock: 150, unit: 'ea' },
    { id: 15, name: 'Winter Jacket', code: 'CLT005', barcode: '1834567890123', price: 89.99, category: 'clothing', stock: 40, unit: 'ea' },

    // Home & Garden
    { id: 16, name: 'Bath Towel Set', code: 'HOM001', barcode: '1934567890123', price: 24.99, category: 'home', stock: 90, unit: 'ea' },
    { id: 17, name: 'LED Light Bulbs 4pk', code: 'HOM002', barcode: '2034567890123', price: 15.99, category: 'home', stock: 110, unit: 'ea' },
    { id: 18, name: 'Garden Gloves', code: 'HOM003', barcode: '2134567890123', price: 8.99, category: 'home', stock: 75, unit: 'ea' },
    { id: 19, name: 'Kitchen Knife Set', code: 'HOM004', barcode: '2234567890123', price: 49.99, category: 'home', stock: 55, unit: 'ea' },
    { id: 20, name: 'Plant Fertilizer', code: 'HOM005', barcode: '2334567890123', price: 12.99, category: 'home', stock: 85, unit: 'ea' },
];

// ==================== AUDIO CONTEXT ====================
let audioContext = null;
let beepBuffer = null;
let errorBeepBuffer = null;

// Initialize Audio Context
function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        createBeepSounds();
    }
}

// Create beep sounds using Web Audio API
function createBeepSounds() {
    // Success beep - 800Hz, 100ms
    const sampleRate = audioContext.sampleRate;
    const duration = 0.1; // 100ms
    const frequency = 800; // 800Hz

    beepBuffer = audioContext.createBuffer(1, sampleRate * duration, sampleRate);
    const channel = beepBuffer.getChannelData(0);

    for (let i = 0; i < beepBuffer.length; i++) {
        const t = i / sampleRate;
        // Apply envelope to avoid clicking
        const envelope = Math.sin(Math.PI * t / duration);
        channel[i] = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.3;
    }

    // Error beep - 300Hz, 200ms (lower, longer)
    const errorDuration = 0.2;
    const errorFrequency = 300;

    errorBeepBuffer = audioContext.createBuffer(1, sampleRate * errorDuration, sampleRate);
    const errorChannel = errorBeepBuffer.getChannelData(0);

    for (let i = 0; i < errorBeepBuffer.length; i++) {
        const t = i / sampleRate;
        const envelope = Math.sin(Math.PI * t / errorDuration);
        errorChannel[i] = Math.sin(2 * Math.PI * errorFrequency * t) * envelope * 0.3;
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeShift();
    setupEventListeners();
    updateDisplay();

    // Initialize audio on first user interaction
    document.addEventListener('click', initAudioContext, { once: true });
    document.addEventListener('keydown', initAudioContext, { once: true });
});

function initializeShift() {
    const now = new Date();
    const shiftTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    document.getElementById('shiftTime').textContent = shiftTime;
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Barcode scanner input
    const barcodeInput = document.getElementById('barcodeInput');
    barcodeInput.addEventListener('keypress', handleBarcodeInput);

    // Manual search button
    document.getElementById('manualSearchBtn').addEventListener('click', openProductSearchModal);

    // Quick action buttons
    document.getElementById('weightItemBtn').addEventListener('click', () => showToast('Weight scale feature', 'info'));
    document.getElementById('lookupPriceBtn').addEventListener('click', openProductSearchModal);
    document.getElementById('quantityBtn').addEventListener('click', showQuantityDialog);
    document.getElementById('discountBtn').addEventListener('click', showDiscountDialog);

    // Payment method buttons
    document.querySelectorAll('.payment-method-btn').forEach(btn => {
        btn.addEventListener('click', selectPaymentMethod);
    });

    // Action buttons
    document.getElementById('clearCartBtn').addEventListener('click', clearCart);
    document.getElementById('holdOrderBtn').addEventListener('click', holdOrder);
    document.getElementById('processPaymentBtn').addEventListener('click', openPaymentModal);

    // Customer search
    document.getElementById('customerSearchBtn').addEventListener('click', searchCustomer);
    document.getElementById('addCustomerBtn').addEventListener('click', () => showToast('Add new customer', 'info'));

    // Payment modal
    document.getElementById('cashReceived').addEventListener('input', calculateChange);
    document.querySelectorAll('.quick-cash-btn').forEach(btn => {
        btn.addEventListener('click', handleQuickCash);
    });
    document.getElementById('simulateCardBtn')?.addEventListener('click', () => enableCompletePayment());
    document.getElementById('simulateDigitalBtn')?.addEventListener('click', () => enableCompletePayment());
    document.getElementById('completePaymentBtn').addEventListener('click', completeTransaction);

    // Success modal
    document.getElementById('newTransactionBtn').addEventListener('click', startNewTransaction);
    document.getElementById('printReceiptBtn').addEventListener('click', printReceipt);

    // Hold orders button
    document.getElementById('holdOrdersBtn').addEventListener('click', showHeldOrders);
}

// ==================== BARCODE SCANNING ====================
function handleBarcodeInput(e) {
    if (e.key === 'Enter') {
        const barcode = e.target.value.trim();
        if (barcode) {
            scanProduct(barcode);
            e.target.value = '';
        }
    }
}

function scanProduct(barcode) {
    const scannerWrapper = document.querySelector('.scanner-wrapper');
    const product = products.find(p => p.barcode === barcode || p.code === barcode);

    if (product) {
        // Visual feedback
        scannerWrapper.classList.add('scanning');
        setTimeout(() => scannerWrapper.classList.remove('scanning'), 300);

        addToCart(product);
        playBeep();
    } else {
        showToast('Product not found', 'error');
        playErrorBeep();
    }
}

function playBeep() {
    if (!audioContext || !beepBuffer) return;

    try {
        const source = audioContext.createBufferSource();
        source.buffer = beepBuffer;
        source.connect(audioContext.destination);
        source.start(0);
    } catch (e) {
        console.log('Audio playback failed:', e);
    }
}

function playErrorBeep() {
    if (!audioContext || !errorBeepBuffer) return;

    try {
        const source = audioContext.createBufferSource();
        source.buffer = errorBeepBuffer;
        source.connect(audioContext.destination);
        source.start(0);
    } catch (e) {
        console.log('Audio playback failed:', e);
    }
}

// ==================== CART MANAGEMENT ====================
function addToCart(product, quantity = 1) {
    const existingItem = POS.cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.total = existingItem.price * existingItem.quantity;
    } else {
        POS.cart.push({
            id: product.id,
            name: product.name,
            code: product.code,
            price: product.price,
            quantity: quantity,
            total: product.price * quantity,
        });
    }

    calculateTotals();
    updateDisplay();

    // Focus back to barcode input
    document.getElementById('barcodeInput').focus();
}

function removeFromCart(index) {
    const item = POS.cart[index];
    POS.cart.splice(index, 1);
    showToast(`${item.name} removed from cart`, 'info');
    calculateTotals();
    updateDisplay();
}

function updateQuantity(index, change) {
    const item = POS.cart[index];
    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(index);
    } else {
        item.total = item.price * item.quantity;
        calculateTotals();
        updateDisplay();
    }
}

function clearCart() {
    if (POS.cart.length === 0) {
        showToast('Cart is already empty', 'info');
        return;
    }

    if (confirm('Are you sure you want to clear the entire cart?')) {
        POS.cart = [];
        POS.discount = 0;
        calculateTotals();
        updateDisplay();
        showToast('Cart cleared', 'success');
    }
}

function calculateTotals() {
    POS.subtotal = POS.cart.reduce((sum, item) => sum + item.total, 0);
    POS.tax = POS.subtotal * POS.taxRate;
    POS.total = POS.subtotal + POS.tax - POS.discount;
    POS.cartCount = POS.cart.reduce((sum, item) => sum + item.quantity, 0);
}

// ==================== DISPLAY UPDATES ====================
function updateDisplay() {
    updateCartDisplay();
    updateSummaryDisplay();
    updateProcessButton();
}

function updateCartDisplay() {
    const cartBody = document.getElementById('cartDisplayBody');
    const emptyState = document.getElementById('emptyCartState');

    if (POS.cart.length === 0) {
        emptyState.classList.remove('d-none');
        Array.from(cartBody.children).forEach(child => {
            if (child.id !== 'emptyCartState') {
                child.remove();
            }
        });
        return;
    }

    emptyState.classList.add('d-none');

    // Clear existing items except empty state
    Array.from(cartBody.children).forEach(child => {
        if (child.id !== 'emptyCartState') {
            child.remove();
        }
    });

    // Add cart items
    POS.cart.forEach((item, index) => {
        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item-row';
        itemRow.innerHTML = `
            <div class="row align-items-center">
                <div class="col-1 text-center">
                    <div class="cart-item-number">${index + 1}</div>
                </div>
                <div class="col-5">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-code">${item.code}</div>
                </div>
                <div class="col-2">
                    <div class="cart-item-qty">
                        <button class="qty-control-btn" onclick="updateQuantity(${index}, -1)">
                            <i class="fa-solid fa-minus"></i>
                        </button>
                        <span class="cart-item-qty-value">${item.quantity}</span>
                        <button class="qty-control-btn" onclick="updateQuantity(${index}, 1)">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="col-2 text-end">
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="col-2 text-end d-flex align-items-center justify-content-end gap-2">
                    <div class="cart-item-total">$${item.total.toFixed(2)}</div>
                    <button class="btn-remove-item" onclick="removeFromCart(${index})">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>
        `;
        cartBody.appendChild(itemRow);
    });
}

function updateSummaryDisplay() {
    document.getElementById('summaryItemCount').textContent = `${POS.cartCount} items`;
    document.getElementById('summarySubtotal').textContent = `$${POS.subtotal.toFixed(2)}`;
    document.getElementById('summaryTax').textContent = `$${POS.tax.toFixed(2)}`;
    document.getElementById('summaryTotal').textContent = `$${POS.total.toFixed(2)}`;

    // Show/hide discount row
    const discountRow = document.getElementById('discountRow');
    if (POS.discount > 0) {
        discountRow.classList.remove('d-none');
        document.getElementById('summaryDiscount').textContent = `-$${POS.discount.toFixed(2)}`;
    } else {
        discountRow.classList.add('d-none');
    }
}

function updateProcessButton() {
    const processBtn = document.getElementById('processPaymentBtn');
    processBtn.disabled = POS.cart.length === 0;
}


// ==================== PRODUCT SEARCH ====================
function openProductSearchModal() {
    const modal = new bootstrap.Modal(document.getElementById('productSearchModal'));
    modal.show();
    loadAllProducts();

    // Setup search functionality
    document.getElementById('modalSearchInput').addEventListener('input', filterProducts);
    document.getElementById('modalCategoryFilter').addEventListener('change', filterProducts);
}

function loadAllProducts() {
    displaySearchResults(products);
}

function filterProducts() {
    const searchTerm = document.getElementById('modalSearchInput').value.toLowerCase();
    const category = document.getElementById('modalCategoryFilter').value;

    let filtered = products;

    if (searchTerm) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.code.toLowerCase().includes(searchTerm) ||
            p.barcode.includes(searchTerm)
        );
    }

    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }

    displaySearchResults(filtered);
}

function displaySearchResults(results) {
    const container = document.getElementById('productsSearchResults');
    container.innerHTML = '';

    if (results.length === 0) {
        container.innerHTML = '<div class="text-center py-5 text-muted">No products found</div>';
        return;
    }

    results.forEach(product => {
        const card = document.createElement('div');
        card.className = 'search-product-card';
        card.innerHTML = `
            <div class="search-product-image">
                <i class="fa-solid fa-box"></i>
            </div>
            <div class="search-product-name">${product.name}</div>
            <div class="search-product-code">${product.code}</div>
            <div class="search-product-price">$${product.price.toFixed(2)}</div>
            <div class="search-product-stock ${product.stock < 20 ? 'low' : ''}">
                Stock: ${product.stock}
            </div>
        `;
        card.addEventListener('click', () => {
            addToCart(product);
            bootstrap.Modal.getInstance(document.getElementById('productSearchModal')).hide();
        });
        container.appendChild(card);
    });
}

// ==================== PAYMENT METHODS ====================
function selectPaymentMethod(e) {
    document.querySelectorAll('.payment-method-btn').forEach(btn => btn.classList.remove('active'));
    e.currentTarget.classList.add('active');
    POS.currentPaymentMethod = e.currentTarget.dataset.method;
}

// ==================== PAYMENT PROCESSING ====================
function openPaymentModal() {
    if (POS.cart.length === 0) return;

    const modal = new bootstrap.Modal(document.getElementById('paymentModal'));
    modal.show();

    // Update payment summary
    document.getElementById('paymentItemCount').textContent = POS.cartCount;
    document.getElementById('paymentSubtotal').textContent = `$${POS.subtotal.toFixed(2)}`;
    document.getElementById('paymentTotal').textContent = `$${POS.total.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${POS.total.toFixed(2)}`;

    // Show appropriate payment section
    showPaymentSection(POS.currentPaymentMethod);

    // Reset payment inputs
    document.getElementById('cashReceived').value = '';
    document.getElementById('changeDisplay').classList.add('d-none');
    document.getElementById('completePaymentBtn').disabled = true;
}

function showPaymentSection(method) {
    document.getElementById('cashPaymentSection').classList.add('d-none');
    document.getElementById('cardPaymentSection').classList.add('d-none');
    document.getElementById('digitalPaymentSection').classList.add('d-none');

    switch(method) {
        case 'cash':
            document.getElementById('cashPaymentSection').classList.remove('d-none');
            setTimeout(() => document.getElementById('cashReceived').focus(), 300);
            break;
        case 'card':
            document.getElementById('cardPaymentSection').classList.remove('d-none');
            break;
        case 'digital':
            document.getElementById('digitalPaymentSection').classList.remove('d-none');
            break;
    }
}

function handleQuickCash(e) {
    const button = e.currentTarget;

    if (button.id === 'exactCashBtn') {
        document.getElementById('cashReceived').value = POS.total.toFixed(2);
    } else {
        const amount = parseFloat(button.dataset.amount);
        document.getElementById('cashReceived').value = amount.toFixed(2);
    }

    calculateChange();
}

function calculateChange() {
    const received = parseFloat(document.getElementById('cashReceived').value) || 0;
    const changeDisplay = document.getElementById('changeDisplay');
    const completeBtn = document.getElementById('completePaymentBtn');

    if (received >= POS.total) {
        const change = received - POS.total;
        document.getElementById('changeAmount').textContent = `$${change.toFixed(2)}`;
        changeDisplay.classList.remove('d-none');
        completeBtn.disabled = false;
    } else {
        changeDisplay.classList.add('d-none');
        completeBtn.disabled = true;
    }
}

function enableCompletePayment() {
    document.getElementById('completePaymentBtn').disabled = false;
    showToast('Payment authorized', 'success');
}

function completeTransaction() {
    // Close payment modal
    bootstrap.Modal.getInstance(document.getElementById('paymentModal')).hide();

    // Generate transaction ID
    const transactionId = `TXN-${String(POS.transactionCounter).padStart(6, '0')}`;
    POS.transactionCounter++;

    // Show success modal
    setTimeout(() => {
        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        document.getElementById('transactionId').textContent = transactionId;
        document.getElementById('amountPaid').textContent = `$${POS.total.toFixed(2)}`;
        successModal.show();
    }, 500);

    // Optional: Print receipt automatically
    if (document.getElementById('printReceiptCheck').checked) {
        setTimeout(() => printReceipt(), 1000);
    }
}

function startNewTransaction() {
    bootstrap.Modal.getInstance(document.getElementById('successModal')).hide();
    POS.cart = [];
    POS.discount = 0;
    calculateTotals();
    updateDisplay();
    document.getElementById('barcodeInput').focus();
    showToast('Ready for new transaction', 'success');
}

// ==================== HOLD ORDERS ====================
function holdOrder() {
    if (POS.cart.length === 0) {
        showToast('Cart is empty', 'error');
        return;
    }

    const orderNumber = POS.heldOrders.length + 1;
    const heldOrder = {
        id: orderNumber,
        timestamp: new Date(),
        cart: [...POS.cart],
        subtotal: POS.subtotal,
        tax: POS.tax,
        discount: POS.discount,
        total: POS.total,
        customer: POS.currentCustomer,
    };

    POS.heldOrders.push(heldOrder);

    // Update held orders badge
    const badge = document.querySelector('#holdOrdersBtn .badge');
    badge.textContent = POS.heldOrders.length;

    // Clear current cart
    POS.cart = [];
    POS.discount = 0;
    calculateTotals();
    updateDisplay();

    showToast(`Order #${orderNumber} held successfully`, 'success');
}

function showHeldOrders() {
    if (POS.heldOrders.length === 0) {
        showToast('No held orders', 'info');
        return;
    }

    // This would open a modal showing held orders
    showToast(`${POS.heldOrders.length} held orders available`, 'info');
}

// ==================== CUSTOMER MANAGEMENT ====================
function searchCustomer() {
    const searchTerm = document.getElementById('customerSearch').value;
    if (!searchTerm) return;

    // Simulate customer search
    showToast('Customer search feature', 'info');
}

// ==================== DIALOGS ====================
function showQuantityDialog() {
    const quantity = prompt('Enter quantity:');
    if (quantity && !isNaN(quantity) && quantity > 0) {
        showToast(`Quantity set to ${quantity}`, 'success');
    }
}

function showDiscountDialog() {
    const discount = prompt('Enter discount amount ($):');
    if (discount && !isNaN(discount) && discount >= 0) {
        POS.discount = parseFloat(discount);
        calculateTotals();
        updateDisplay();
        showToast(`Discount of $${discount} applied`, 'success');
    }
}

// ==================== RECEIPT PRINTING ====================
function printReceipt() {
    showToast('Receipt printing...', 'info');

    // Create a printable receipt
    const printWindow = window.open('', '', 'width=300,height=600');
    const receipt = generateReceiptHTML();
    printWindow.document.write(receipt);
    printWindow.document.close();
    printWindow.print();
}

function generateReceiptHTML() {
    const now = new Date();
    const dateStr = now.toLocaleDateString();
    const timeStr = now.toLocaleTimeString();

    let itemsHTML = '';
    POS.cart.forEach(item => {
        itemsHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>$${item.total.toFixed(2)}</td>
            </tr>
        `;
    });

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Receipt</title>
            <style>
                body { font-family: 'Courier New', monospace; width: 300px; margin: 0 auto; padding: 20px; }
                h2 { text-align: center; margin: 10px 0; }
                table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                th, td { padding: 5px; text-align: left; }
                th { border-bottom: 2px solid #000; }
                .total-row { border-top: 2px solid #000; font-weight: bold; }
                .text-center { text-align: center; }
                .text-right { text-align: right; }
            </style>
        </head>
        <body>
            <h2>SUPER SHOP</h2>
            <p class="text-center">Thank you for shopping with us!</p>
            <p>Date: ${dateStr}<br>Time: ${timeStr}<br>Cashier: John Doe</p>
            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHTML}
                </tbody>
            </table>
            <table>
                <tr>
                    <td>Subtotal:</td>
                    <td class="text-right">$${POS.subtotal.toFixed(2)}</td>
                </tr>
                <tr>
                    <td>Tax (8.5%):</td>
                    <td class="text-right">$${POS.tax.toFixed(2)}</td>
                </tr>
                ${POS.discount > 0 ? `
                <tr>
                    <td>Discount:</td>
                    <td class="text-right">-$${POS.discount.toFixed(2)}</td>
                </tr>
                ` : ''}
                <tr class="total-row">
                    <td>TOTAL:</td>
                    <td class="text-right">$${POS.total.toFixed(2)}</td>
                </tr>
            </table>
            <p class="text-center">Visit us again!</p>
        </body>
        </html>
    `;
}

// ==================== TOAST NOTIFICATIONS ====================
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();

    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;

    toastContainer.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();

    toast.addEventListener('hidden.bs.toast', () => toast.remove());
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container position-fixed top-0 end-0 p-3';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
    return container;
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // F1 - Hold order
    if (e.key === 'F1') {
        e.preventDefault();
        holdOrder();
    }
    // F2 - Clear cart
    if (e.key === 'F2') {
        e.preventDefault();
        clearCart();
    }
    // F12 - Process payment
    if (e.key === 'F12') {
        e.preventDefault();
        if (POS.cart.length > 0) {
            openPaymentModal();
        }
    }
    // ESC - Focus on barcode input
    if (e.key === 'Escape') {
        document.getElementById('barcodeInput').focus();
    }
});

// Make functions globally accessible
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.clearCart = clearCart;
window.holdOrder = holdOrder;
window.showHeldOrders = showHeldOrders;
