/**
 * RESTAURANT POS SYSTEM
 * High-Performance Restaurant Management
 * Designed for high-pressure environments
 */

// ==================== STATE MANAGEMENT ====================
const RestaurantPOS = {
    tables: [],
    currentTable: null,
    currentOrder: [],
    kitchenOrders: [],
    floors: ['main', 'patio', 'vip'],
    currentFloor: 'main',
    taxRate: 0.08,
    serviceCharge: 0.10,
    tipPercentage: 20,
};

// ==================== MENU DATA ====================
const menuItems = [
    // Appetizers
    { id: 1, name: 'Caesar Salad', category: 'appetizers', price: 12.99, icon: '🥗' },
    { id: 2, name: 'Chicken Wings', category: 'appetizers', price: 14.99, icon: '🍗' },
    { id: 3, name: 'Mozzarella Sticks', category: 'appetizers', price: 9.99, icon: '🧀' },
    { id: 4, name: 'Nachos Supreme', category: 'appetizers', price: 11.99, icon: '🌮' },

    // Mains
    { id: 5, name: 'Grilled Steak', category: 'mains', price: 29.99, icon: '🥩' },
    { id: 6, name: 'Salmon Fillet', category: 'mains', price: 26.99, icon: '🐟' },
    { id: 7, name: 'Chicken Parmesan', category: 'mains', price: 22.99, icon: '🍗' },
    { id: 8, name: 'Pasta Carbonara', category: 'mains', price: 18.99, icon: '🍝' },
    { id: 9, name: 'BBQ Ribs', category: 'mains', price: 24.99, icon: '🍖' },
    { id: 10, name: 'Vegetarian Pizza', category: 'mains', price: 16.99, icon: '🍕' },

    // Sides
    { id: 11, name: 'French Fries', category: 'sides', price: 5.99, icon: '🍟' },
    { id: 12, name: 'Mashed Potatoes', category: 'sides', price: 6.99, icon: '🥔' },
    { id: 13, name: 'Grilled Vegetables', category: 'sides', price: 7.99, icon: '🥦' },
    { id: 14, name: 'Rice Pilaf', category: 'sides', price: 5.99, icon: '🍚' },

    // Desserts
    { id: 15, name: 'Chocolate Cake', category: 'desserts', price: 8.99, icon: '🍰' },
    { id: 16, name: 'Ice Cream', category: 'desserts', price: 6.99, icon: '🍨' },
    { id: 17, name: 'Tiramisu', category: 'desserts', price: 9.99, icon: '🍮' },
    { id: 18, name: 'Cheesecake', category: 'desserts', price: 8.99, icon: '🧁' },

    // Beverages
    { id: 19, name: 'Coca Cola', category: 'beverages', price: 3.99, icon: '🥤' },
    { id: 20, name: 'Fresh Juice', category: 'beverages', price: 5.99, icon: '🧃' },
    { id: 21, name: 'Coffee', category: 'beverages', price: 4.99, icon: '☕' },
    { id: 22, name: 'Wine (Glass)', category: 'beverages', price: 9.99, icon: '🍷' },

    // Specials
    { id: 23, name: 'Chef Special', category: 'specials', price: 34.99, icon: '⭐', badge: 'NEW' },
    { id: 24, name: 'Seafood Platter', category: 'specials', price: 39.99, icon: '🦞', badge: 'SPECIAL' },
];

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeTables();
    initializeTime();
    setupEventListeners();
    loadMenuItems('all');
    updateStats();
});

function initializeTables() {
    // Create tables for main floor
    const mainTables = [
        { number: 1, capacity: 2, floor: 'main', status: 'available' },
        { number: 2, capacity: 4, floor: 'main', status: 'available' },
        { number: 3, capacity: 4, floor: 'main', status: 'available' },
        { number: 4, capacity: 6, floor: 'main', status: 'available' },
        { number: 5, capacity: 2, floor: 'main', status: 'available' },
        { number: 6, capacity: 4, floor: 'main', status: 'available' },
        { number: 7, capacity: 8, floor: 'main', status: 'available' },
        { number: 8, capacity: 2, floor: 'main', status: 'available' },
    ];

    const patioTables = [
        { number: 9, capacity: 4, floor: 'patio', status: 'available' },
        { number: 10, capacity: 4, floor: 'patio', status: 'available' },
        { number: 11, capacity: 6, floor: 'patio', status: 'available' },
        { number: 12, capacity: 2, floor: 'patio', status: 'available' },
    ];

    const vipTables = [
        { number: 13, capacity: 8, floor: 'vip', status: 'available' },
        { number: 14, capacity: 6, floor: 'vip', status: 'available' },
        { number: 15, capacity: 4, floor: 'vip', status: 'available' },
    ];

    RestaurantPOS.tables = [...mainTables, ...patioTables, ...vipTables];
    renderTables();
}

function initializeTime() {
    updateClock();
    setInterval(updateClock, 1000);
}

function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
    document.getElementById('currentTime').textContent = timeString;
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Floor selector
    document.querySelectorAll('.floor-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.floor-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            RestaurantPOS.currentFloor = e.target.dataset.floor;
            renderTables();
        });
    });

    // Menu categories
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            loadMenuItems(e.target.dataset.category);
        });
    });

    // Menu search
    document.getElementById('menuSearch').addEventListener('input', (e) => {
        filterMenuItems(e.target.value);
    });

    // Order actions
    document.getElementById('clearOrderBtn').addEventListener('click', clearOrder);
    document.getElementById('saveOrderBtn').addEventListener('click', saveOrder);
    document.getElementById('sendToKitchenBtn').addEventListener('click', sendToKitchen);
    document.getElementById('checkoutBtn').addEventListener('click', openPaymentModal);

    // Table modal
    document.getElementById('startOrderBtn').addEventListener('click', startOrder);
    document.getElementById('increaseGuests').addEventListener('click', () => adjustGuests(1));
    document.getElementById('decreaseGuests').addEventListener('click', () => adjustGuests(-1));

    // Item modal
    document.getElementById('addItemToOrderBtn').addEventListener('click', addItemToOrder);
    document.getElementById('itemQtyPlus').addEventListener('click', () => adjustItemQty(1));
    document.getElementById('itemQtyMinus').addEventListener('click', () => adjustItemQty(-1));

    // Payment
    document.querySelectorAll('.tip-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tip-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const tip = e.target.dataset.tip;
            if (tip === 'custom') {
                // Handle custom tip
            } else {
                RestaurantPOS.tipPercentage = parseInt(tip);
                updatePaymentTotals();
            }
        });
    });

    document.getElementById('completePaymentBtn').addEventListener('click', completePayment);
}

// ==================== TABLE MANAGEMENT ====================
function renderTables() {
    const grid = document.getElementById('tablesGrid');
    grid.innerHTML = '';

    const filteredTables = RestaurantPOS.tables.filter(t => t.floor === RestaurantPOS.currentFloor);

    filteredTables.forEach(table => {
        const card = document.createElement('div');
        card.className = `table-card ${table.status}`;
        card.innerHTML = `
            <div class="table-status-badge ${table.status}"></div>
            <div class="table-number">${table.number}</div>
            <div class="table-guests">
                <i class="fa-solid fa-users"></i>
                <span>${table.capacity}</span>
            </div>
        `;
        card.addEventListener('click', () => selectTable(table));
        grid.appendChild(card);
    });

    updateStats();
}

function selectTable(table) {
    if (table.status === 'occupied' && table.order) {
        // Load existing order
        RestaurantPOS.currentTable = table;
        RestaurantPOS.currentOrder = table.order;
        updateOrderDisplay();
        enableOrderActions();
    } else {
        // Start new order
        RestaurantPOS.currentTable = table;
        openTableModal(table);
    }
}

function openTableModal(table) {
    const modal = new bootstrap.Modal(document.getElementById('tableModal'));
    document.getElementById('guestsInput').value = table.capacity;
    modal.show();
}

function adjustGuests(change) {
    const input = document.getElementById('guestsInput');
    const current = parseInt(input.value);
    const newValue = Math.max(1, Math.min(20, current + change));
    input.value = newValue;
}

function startOrder() {
    const guests = parseInt(document.getElementById('guestsInput').value);
    const server = document.getElementById('serverNameInput').value;
    const notes = document.getElementById('tableNotesInput').value;

    RestaurantPOS.currentTable.guests = guests;
    RestaurantPOS.currentTable.server = server;
    RestaurantPOS.currentTable.notes = notes;
    RestaurantPOS.currentTable.status = 'occupied';
    RestaurantPOS.currentTable.startTime = new Date();
    RestaurantPOS.currentOrder = [];

    document.getElementById('currentTableInfo').innerHTML = `
        <i class="fa-solid fa-utensils"></i>
        <span>Table ${RestaurantPOS.currentTable.number} - ${guests} Guests</span>
    `;

    bootstrap.Modal.getInstance(document.getElementById('tableModal')).hide();
    renderTables();
    enableOrderActions();
    showToast(`Table ${RestaurantPOS.currentTable.number} activated`, 'success');
}

function updateStats() {
    const available = RestaurantPOS.tables.filter(t => t.status === 'available').length;
    const occupied = RestaurantPOS.tables.filter(t => t.status === 'occupied').length;
    const reserved = RestaurantPOS.tables.filter(t => t.status === 'reserved').length;

    document.getElementById('availableTables').textContent = available;
    document.getElementById('occupiedTables').textContent = occupied;
    document.getElementById('reservedTables').textContent = reserved;
    document.getElementById('activeOrdersCount').textContent = occupied;
}

// ==================== MENU MANAGEMENT ====================
function loadMenuItems(category) {
    const grid = document.getElementById('menuItemsGrid');
    grid.innerHTML = '';

    let filtered = category === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === category);

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item-card';
        card.innerHTML = `
            ${item.badge ? `<div class="item-badge">${item.badge}</div>` : ''}
            <div class="item-icon">${item.icon}</div>
            <div class="item-name">${item.name}</div>
            <div class="item-price">$${item.price.toFixed(2)}</div>
        `;
        card.addEventListener('click', () => openItemModal(item));
        grid.appendChild(card);
    });
}

function filterMenuItems(searchTerm) {
    if (!searchTerm) {
        const activeCategory = document.querySelector('.category-btn.active').dataset.category;
        loadMenuItems(activeCategory);
        return;
    }

    const grid = document.getElementById('menuItemsGrid');
    grid.innerHTML = '';

    const filtered = menuItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item-card';
        card.innerHTML = `
            <div class="item-icon">${item.icon}</div>
            <div class="item-name">${item.name}</div>
            <div class="item-price">$${item.price.toFixed(2)}</div>
        `;
        card.addEventListener('click', () => openItemModal(item));
        grid.appendChild(card);
    });
}

// ==================== ORDER MANAGEMENT ====================
let currentItem = null;

function openItemModal(item) {
    if (!RestaurantPOS.currentTable) {
        showToast('Please select a table first', 'error');
        return;
    }

    currentItem = { ...item, quantity: 1, instructions: '', extras: [] };

    const modal = new bootstrap.Modal(document.getElementById('itemModal'));
    document.getElementById('itemModalTitle').textContent = item.name;
    document.getElementById('itemPriceDisplay').textContent = `$${item.price.toFixed(2)}`;
    document.getElementById('itemQuantity').value = 1;
    document.getElementById('itemInstructions').value = '';

    // Reset options
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.extra-item input').forEach(cb => cb.checked = false);

    modal.show();
}

function adjustItemQty(change) {
    const input = document.getElementById('itemQuantity');
    const current = parseInt(input.value);
    const newValue = Math.max(1, Math.min(99, current + change));
    input.value = newValue;
    currentItem.quantity = newValue;
}

function addItemToOrder() {
    if (!currentItem) return;

    currentItem.quantity = parseInt(document.getElementById('itemQuantity').value);
    currentItem.instructions = document.getElementById('itemInstructions').value;

    // Get selected cooking option
    const selectedOption = document.querySelector('.option-btn.active');
    if (selectedOption) {
        currentItem.cooking = selectedOption.dataset.option;
    }

    // Get selected extras
    const extras = [];
    document.querySelectorAll('.extra-item input:checked').forEach(cb => {
        extras.push(cb.value);
    });
    currentItem.extras = extras;

    RestaurantPOS.currentOrder.push({ ...currentItem });

    bootstrap.Modal.getInstance(document.getElementById('itemModal')).hide();
    updateOrderDisplay();
    showToast(`${currentItem.name} added to order`, 'success');
}

function updateOrderDisplay() {
    const list = document.getElementById('orderItemsList');

    if (RestaurantPOS.currentOrder.length === 0) {
        list.innerHTML = `
            <div class="empty-order-state">
                <i class="fa-solid fa-clipboard-list"></i>
                <p>No items added</p>
                <small>Select items from menu</small>
            </div>
        `;
        disableOrderActions();
        return;
    }

    list.innerHTML = '';
    RestaurantPOS.currentOrder.forEach((item, index) => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div class="order-item-header">
                <div>
                    <div class="order-item-name">${item.name}</div>
                    ${item.instructions ? `<div class="order-item-note">${item.instructions}</div>` : ''}
                </div>
                <button class="order-item-remove" onclick="removeOrderItem(${index})">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div class="order-item-footer">
                <div class="order-item-qty">
                    <button class="order-qty-btn" onclick="updateOrderItemQty(${index}, -1)">
                        <i class="fa-solid fa-minus"></i>
                    </button>
                    <span class="order-item-qty-value">${item.quantity}</span>
                    <button class="order-qty-btn" onclick="updateOrderItemQty(${index}, 1)">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
                <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `;
        list.appendChild(orderItem);
    });

    calculateOrderTotals();
    enableOrderActions();
}

function removeOrderItem(index) {
    RestaurantPOS.currentOrder.splice(index, 1);
    updateOrderDisplay();
}

function updateOrderItemQty(index, change) {
    const item = RestaurantPOS.currentOrder[index];
    item.quantity = Math.max(1, item.quantity + change);
    updateOrderDisplay();
}

function calculateOrderTotals() {
    const subtotal = RestaurantPOS.currentOrder.reduce((sum, item) =>
        sum + (item.price * item.quantity), 0
    );

    const tax = subtotal * RestaurantPOS.taxRate;
    const service = subtotal * RestaurantPOS.serviceCharge;
    const total = subtotal + tax + service;

    document.getElementById('orderSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('orderTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('orderService').textContent = `$${service.toFixed(2)}`;
    document.getElementById('orderTotal').textContent = `$${total.toFixed(2)}`;
}

function clearOrder() {
    if (confirm('Clear all items from this order?')) {
        RestaurantPOS.currentOrder = [];
        updateOrderDisplay();
        showToast('Order cleared', 'info');
    }
}

function saveOrder() {
    if (!RestaurantPOS.currentTable) return;

    RestaurantPOS.currentTable.order = [...RestaurantPOS.currentOrder];
    showToast('Order saved', 'success');
}

function sendToKitchen() {
    if (RestaurantPOS.currentOrder.length === 0) return;

    const kitchenOrder = {
        id: Date.now(),
        table: RestaurantPOS.currentTable.number,
        items: [...RestaurantPOS.currentOrder],
        time: new Date(),
        status: 'pending'
    };

    RestaurantPOS.kitchenOrders.push(kitchenOrder);
    showToast(`Order sent to kitchen for Table ${RestaurantPOS.currentTable.number}`, 'success');
}

// ==================== PAYMENT ====================
function openPaymentModal() {
    if (RestaurantPOS.currentOrder.length === 0) return;

    const modal = new bootstrap.Modal(document.getElementById('paymentModal'));

    document.getElementById('paymentTableNumber').textContent = RestaurantPOS.currentTable.number;
    document.getElementById('paymentGuests').textContent = RestaurantPOS.currentTable.guests || '-';

    updatePaymentTotals();
    modal.show();
}

function updatePaymentTotals() {
    const subtotal = RestaurantPOS.currentOrder.reduce((sum, item) =>
        sum + (item.price * item.quantity), 0
    );

    const tax = subtotal * RestaurantPOS.taxRate;
    const service = subtotal * RestaurantPOS.serviceCharge;
    const total = subtotal + tax + service;
    const tip = total * (RestaurantPOS.tipPercentage / 100);
    const finalTotal = total + tip;

    document.getElementById('paymentTotal').textContent = `$${total.toFixed(2)}`;
    document.getElementById('tipAmount').textContent = `$${tip.toFixed(2)}`;
    document.getElementById('finalTotal').textContent = `$${finalTotal.toFixed(2)}`;
}

function completePayment() {
    if (!RestaurantPOS.currentTable) return;

    // Reset table
    RestaurantPOS.currentTable.status = 'available';
    RestaurantPOS.currentTable.order = null;
    RestaurantPOS.currentTable.guests = null;

    // Clear order
    RestaurantPOS.currentOrder = [];
    RestaurantPOS.currentTable = null;

    // Close modal
    bootstrap.Modal.getInstance(document.getElementById('paymentModal')).hide();

    // Reset UI
    document.getElementById('currentTableInfo').innerHTML = `
        <i class="fa-solid fa-utensils"></i>
        <span>Select a table to start order</span>
    `;

    updateOrderDisplay();
    renderTables();
    disableOrderActions();

    showToast('Payment completed successfully!', 'success');
}

// ==================== UI HELPERS ====================
function enableOrderActions() {
    document.getElementById('clearOrderBtn').disabled = false;
    document.getElementById('saveOrderBtn').disabled = false;
    document.getElementById('sendToKitchenBtn').disabled = false;
    document.getElementById('checkoutBtn').disabled = false;
    document.getElementById('splitBillBtn').disabled = false;
    document.getElementById('addGuestBtn').disabled = false;
    document.getElementById('addNoteBtn').disabled = false;
}

function disableOrderActions() {
    document.getElementById('clearOrderBtn').disabled = true;
    document.getElementById('saveOrderBtn').disabled = true;
    document.getElementById('sendToKitchenBtn').disabled = true;
    document.getElementById('checkoutBtn').disabled = true;
    document.getElementById('splitBillBtn').disabled = true;
    document.getElementById('addGuestBtn').disabled = true;
    document.getElementById('addNoteBtn').disabled = true;
}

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

// Make functions globally accessible
window.removeOrderItem = removeOrderItem;
window.updateOrderItemQty = updateOrderItemQty;
