/**
 * EXPRESS POS - Ultra Compact System
 * Designed for zero-scroll, maximum efficiency
 */

// State
const ExpressPOS = {
    cart: [],
    currentPaymentMethod: 'cash',
    taxRate: 0.085,
    discount: 0,
};

// Audio Context for beep sounds
let audioContext = null;
let beepBuffer = null;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const sampleRate = audioContext.sampleRate;
        const duration = 0.08;
        const frequency = 880;

        beepBuffer = audioContext.createBuffer(1, sampleRate * duration, sampleRate);
        const channel = beepBuffer.getChannelData(0);

        for (let i = 0; i < beepBuffer.length; i++) {
            const t = i / sampleRate;
            const envelope = Math.sin(Math.PI * t / duration);
            channel[i] = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.25;
        }
    }
}

function playBeep() {
    if (!audioContext || !beepBuffer) return;
    try {
        const source = audioContext.createBufferSource();
        source.buffer = beepBuffer;
        source.connect(audioContext.destination);
        source.start(0);
    } catch (e) {}
}

// Products
const products = [
    { id: 1, name: 'Milk 1L', barcode: '1001', price: 3.99, category: 'food', icon: '🥛' },
    { id: 2, name: 'Bread', barcode: '1002', price: 2.49, category: 'food', icon: '🍞' },
    { id: 3, name: 'Eggs 12pk', barcode: '1003', price: 5.99, category: 'food', icon: '🥚' },
    { id: 4, name: 'Cheese', barcode: '1004', price: 7.99, category: 'food', icon: '🧀' },
    { id: 5, name: 'Coca Cola', barcode: '2001', price: 1.99, category: 'drinks', icon: '🥤' },
    { id: 6, name: 'Water 500ml', barcode: '2002', price: 1.29, category: 'drinks', icon: '💧' },
    { id: 7, name: 'Orange Juice', barcode: '2003', price: 4.99, category: 'drinks', icon: '🧃' },
    { id: 8, name: 'Coffee', barcode: '2004', price: 8.99, category: 'drinks', icon: '☕' },
    { id: 9, name: 'Chips', barcode: '3001', price: 3.49, category: 'snacks', icon: '🍟' },
    { id: 10, name: 'Chocolate', barcode: '3002', price: 2.99, category: 'snacks', icon: '🍫' },
    { id: 11, name: 'Cookies', barcode: '3003', price: 4.49, category: 'snacks', icon: '🍪' },
    { id: 12, name: 'Candy', barcode: '3004', price: 1.99, category: 'snacks', icon: '🍬' },
    { id: 13, name: 'Soap', barcode: '4001', price: 3.99, category: 'household', icon: '🧼' },
    { id: 14, name: 'Tissue', barcode: '4002', price: 5.99, category: 'household', icon: '🧻' },
    { id: 15, name: 'Detergent', barcode: '4003', price: 12.99, category: 'household', icon: '🧴' },
    { id: 16, name: 'Sponge', barcode: '4004', price: 2.49, category: 'household', icon: '🧽' },
    { id: 17, name: 'Shampoo', barcode: '5001', price: 8.99, category: 'personal', icon: '🧴' },
    { id: 18, name: 'Toothpaste', barcode: '5002', price: 4.99, category: 'personal', icon: '🦷' },
    { id: 19, name: 'Deodorant', barcode: '5003', price: 6.99, category: 'personal', icon: '💨' },
    { id: 20, name: 'Hand Sanitizer', barcode: '5004', price: 5.49, category: 'personal', icon: '🧴' },
];

// Init
document.addEventListener('DOMContentLoaded', () => {
    initClock();
    loadProducts('all');
    setupListeners();
    document.addEventListener('click', initAudio, { once: true });
});

function initClock() {
    const update = () => {
        const now = new Date();
        document.getElementById('currentTime').textContent = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    update();
    setInterval(update, 1000);
}

// Event Listeners
function setupListeners() {
    document.getElementById('barcodeInput').addEventListener('keypress', handleBarcode);
    document.getElementById('manualSearchBtn').addEventListener('click', openSearch);

    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            loadProducts(e.target.dataset.cat);
        });
    });

    document.querySelectorAll('.pay-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.pay-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            ExpressPOS.currentPaymentMethod = e.currentTarget.dataset.method;
        });
    });

    document.getElementById('clearCartBtn').addEventListener('click', clearCart);
    document.getElementById('payBtn').addEventListener('click', openPayment);
    document.getElementById('completeBtn').addEventListener('click', completeTransaction);
    document.getElementById('exactBtn').addEventListener('click', setExactCash);
    document.getElementById('cashReceived').addEventListener('input', calculateChange);

    document.querySelectorAll('.qc-btn').forEach(btn => {
        if (btn.id !== 'exactBtn') {
            btn.addEventListener('click', (e) => {
                document.getElementById('cashReceived').value = e.target.dataset.amount;
                calculateChange();
            });
        }
    });
}

// Barcode Scanning
function handleBarcode(e) {
    if (e.key === 'Enter') {
        const barcode = e.target.value.trim();
        if (barcode) {
            scanProduct(barcode);
            e.target.value = '';
        }
    }
}

function scanProduct(barcode) {
    const product = products.find(p => p.barcode === barcode);
    if (product) {
        addToCart(product);
        playBeep();
    } else {
        alert('Product not found!');
    }
}

// Cart Management
function addToCart(product) {
    const existing = ExpressPOS.cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity++;
    } else {
        ExpressPOS.cart.push({ ...product, quantity: 1 });
    }
    updateCart();
}

function updateCart() {
    const tbody = document.getElementById('cartTableBody');
    tbody.innerHTML = '';

    if (ExpressPOS.cart.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="6">
                    <div class="empty-cart">
                        <i class="fa-solid fa-cart-shopping"></i>
                        <p>Start scanning items</p>
                    </div>
                </td>
            </tr>
        `;
        disableActions();
        return;
    }

    ExpressPOS.cart.forEach((item, idx) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="item-number">${idx + 1}</td>
            <td class="item-name-cell">${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>
                <div class="qty-control">
                    <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
                </div>
            </td>
            <td style="font-weight: 700; color: #2563eb;">$${(item.price * item.quantity).toFixed(2)}</td>
            <td>
                <button class="remove-btn" onclick="removeItem(${idx})">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });

    calculateTotals();
    enableActions();
}

function changeQty(idx, change) {
    ExpressPOS.cart[idx].quantity += change;
    if (ExpressPOS.cart[idx].quantity <= 0) {
        removeItem(idx);
    } else {
        updateCart();
    }
}

function removeItem(idx) {
    ExpressPOS.cart.splice(idx, 1);
    updateCart();
}

function clearCart() {
    if (ExpressPOS.cart.length === 0) return;
    if (confirm('Clear all items?')) {
        ExpressPOS.cart = [];
        updateCart();
    }
}

function calculateTotals() {
    const subtotal = ExpressPOS.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * ExpressPOS.taxRate;
    const total = subtotal + tax - ExpressPOS.discount;

    document.getElementById('itemCount').textContent = `${ExpressPOS.cart.reduce((sum, item) => sum + item.quantity, 0)} items`;
    document.getElementById('subtotalDisplay').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('taxDisplay').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('grandTotalDisplay').textContent = `$${total.toFixed(2)}`;

    if (ExpressPOS.discount > 0) {
        document.getElementById('discountRow').classList.remove('hidden');
        document.getElementById('discountDisplay').textContent = `-$${ExpressPOS.discount.toFixed(2)}`;
    } else {
        document.getElementById('discountRow').classList.add('hidden');
    }
}

// Products
function loadProducts(category) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    const filtered = category === 'all' ? products : products.filter(p => p.category === category);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-icon">${product.icon}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
        `;
        card.addEventListener('click', () => {
            addToCart(product);
            playBeep();
        });
        grid.appendChild(card);
    });
}

// Search
function openSearch() {
    const modal = new bootstrap.Modal(document.getElementById('searchModal'));
    modal.show();

    const input = document.getElementById('modalSearch');
    input.focus();

    input.addEventListener('input', () => {
        const term = input.value.toLowerCase();
        const results = document.getElementById('searchResults');
        results.innerHTML = '';

        const filtered = products.filter(p => p.name.toLowerCase().includes(term));

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'search-result-card';
            card.innerHTML = `
                <div style="font-size: 32px; margin-bottom: 8px;">${product.icon}</div>
                <div style="font-weight: 600; font-size: 12px; margin-bottom: 4px;">${product.name}</div>
                <div style="color: #2563eb; font-weight: 700;">$${product.price.toFixed(2)}</div>
            `;
            card.addEventListener('click', () => {
                addToCart(product);
                playBeep();
                modal.hide();
            });
            results.appendChild(card);
        });
    });
}

// Payment
function openPayment() {
    if (ExpressPOS.cart.length === 0) return;

    const modal = new bootstrap.Modal(document.getElementById('paymentModal'));
    const subtotal = ExpressPOS.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * ExpressPOS.taxRate;
    const total = subtotal + tax - ExpressPOS.discount;

    document.getElementById('modalTotal').textContent = `$${total.toFixed(2)}`;

    // Show correct payment section
    document.getElementById('cashSection').classList.add('hidden');
    document.getElementById('cardSection').classList.add('hidden');
    document.getElementById('digitalSection').classList.add('hidden');

    if (ExpressPOS.currentPaymentMethod === 'cash') {
        document.getElementById('cashSection').classList.remove('hidden');
        document.getElementById('cashReceived').value = '';
        document.getElementById('changeDisplay').classList.add('hidden');
        document.getElementById('completeBtn').disabled = true;
    } else if (ExpressPOS.currentPaymentMethod === 'card') {
        document.getElementById('cardSection').classList.remove('hidden');
        document.getElementById('completeBtn').disabled = true;
        document.getElementById('simulateCardBtn').onclick = () => {
            document.getElementById('completeBtn').disabled = false;
        };
    } else if (ExpressPOS.currentPaymentMethod === 'digital') {
        document.getElementById('digitalSection').classList.remove('hidden');
        document.getElementById('completeBtn').disabled = true;
        document.getElementById('simulateDigitalBtn').onclick = () => {
            document.getElementById('completeBtn').disabled = false;
        };
    }

    modal.show();
}

function setExactCash() {
    const subtotal = ExpressPOS.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * ExpressPOS.taxRate;
    const total = subtotal + tax - ExpressPOS.discount;
    document.getElementById('cashReceived').value = total.toFixed(2);
    calculateChange();
}

function calculateChange() {
    const subtotal = ExpressPOS.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * ExpressPOS.taxRate;
    const total = subtotal + tax - ExpressPOS.discount;
    const received = parseFloat(document.getElementById('cashReceived').value) || 0;

    if (received >= total) {
        const change = received - total;
        document.getElementById('changeAmount').textContent = `$${change.toFixed(2)}`;
        document.getElementById('changeDisplay').classList.remove('hidden');
        document.getElementById('completeBtn').disabled = false;
    } else {
        document.getElementById('changeDisplay').classList.add('hidden');
        document.getElementById('completeBtn').disabled = true;
    }
}

function completeTransaction() {
    bootstrap.Modal.getInstance(document.getElementById('paymentModal')).hide();

    setTimeout(() => {
        alert('✓ Transaction Complete!');
        ExpressPOS.cart = [];
        ExpressPOS.discount = 0;
        updateCart();
        document.getElementById('barcodeInput').focus();
    }, 300);
}

// UI Helpers
function enableActions() {
    document.getElementById('payBtn').disabled = false;
    document.getElementById('holdBtn').disabled = false;
}

function disableActions() {
    document.getElementById('payBtn').disabled = true;
    document.getElementById('holdBtn').disabled = true;
}

// Global functions
window.changeQty = changeQty;
window.removeItem = removeItem;
