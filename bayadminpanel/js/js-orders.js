/**
 * E-Commerce Orders Management
 * Features: Search, Filter, Pagination, Export, Order Management
 */

// ==================== STATE MANAGEMENT ====================
const OrdersState = {
    allOrders: [],
    filteredOrders: [],
    currentPage: 1,
    itemsPerPage: 10,
    searchQuery: '',
    statusFilter: '',
    dateFrom: '',
    dateTo: '',
};

// ==================== SAMPLE DATA ====================
function generateSampleOrders() {
    const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    const paymentMethods = ['Credit Card', 'PayPal', 'Cash on Delivery', 'Bank Transfer'];
    const paymentStatuses = ['paid', 'pending', 'failed'];

    const customers = [
        { name: 'John Smith', email: 'john.smith@email.com', phone: '+1 234-567-8900', address: '123 Main St, New York, NY 10001' },
        { name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 234-567-8901', address: '456 Oak Ave, Los Angeles, CA 90001' },
        { name: 'Michael Brown', email: 'mike.brown@email.com', phone: '+1 234-567-8902', address: '789 Pine Rd, Chicago, IL 60601' },
        { name: 'Emily Davis', email: 'emily.d@email.com', phone: '+1 234-567-8903', address: '321 Elm St, Houston, TX 77001' },
        { name: 'David Wilson', email: 'david.w@email.com', phone: '+1 234-567-8904', address: '654 Maple Dr, Phoenix, AZ 85001' },
        { name: 'Jessica Martinez', email: 'jessica.m@email.com', phone: '+1 234-567-8905', address: '987 Cedar Ln, Philadelphia, PA 19101' },
        { name: 'James Anderson', email: 'james.a@email.com', phone: '+1 234-567-8906', address: '147 Birch Way, San Antonio, TX 78201' },
        { name: 'Amanda Taylor', email: 'amanda.t@email.com', phone: '+1 234-567-8907', address: '258 Spruce Ct, San Diego, CA 92101' },
        { name: 'Robert Thomas', email: 'robert.t@email.com', phone: '+1 234-567-8908', address: '369 Willow St, Dallas, TX 75201' },
        { name: 'Lisa Garcia', email: 'lisa.g@email.com', phone: '+1 234-567-8909', address: '741 Ash Blvd, San Jose, CA 95101' },
    ];

    const products = [
        { name: 'Wireless Headphones', sku: 'WH-001', price: 89.99 },
        { name: 'Smart Watch', sku: 'SW-002', price: 249.99 },
        { name: 'Laptop Stand', sku: 'LS-003', price: 45.50 },
        { name: 'USB-C Cable', sku: 'UC-004', price: 12.99 },
        { name: 'Mechanical Keyboard', sku: 'MK-005', price: 129.99 },
        { name: 'Gaming Mouse', sku: 'GM-006', price: 59.99 },
        { name: 'Monitor 27"', sku: 'MN-007', price: 349.99 },
        { name: 'Webcam HD', sku: 'WC-008', price: 79.99 },
        { name: 'Desk Lamp', sku: 'DL-009', price: 34.99 },
        { name: 'Phone Case', sku: 'PC-010', price: 19.99 },
    ];

    const orders = [];
    const today = new Date();

    for (let i = 1; i <= 50; i++) {
        // Random date within last 60 days
        const daysAgo = Math.floor(Math.random() * 60);
        const orderDate = new Date(today);
        orderDate.setDate(orderDate.getDate() - daysAgo);

        // Random customer
        const customer = customers[Math.floor(Math.random() * customers.length)];

        // Random number of items (1-5)
        const itemCount = Math.floor(Math.random() * 5) + 1;
        const orderItems = [];
        let subtotal = 0;

        for (let j = 0; j < itemCount; j++) {
            const product = products[Math.floor(Math.random() * products.length)];
            const quantity = Math.floor(Math.random() * 3) + 1;
            const itemTotal = product.price * quantity;
            subtotal += itemTotal;

            orderItems.push({
                product: product.name,
                sku: product.sku,
                price: product.price,
                quantity: quantity,
                total: itemTotal
            });
        }

        const shipping = 10 + Math.random() * 15;
        const tax = subtotal * 0.08;
        const discount = Math.random() > 0.7 ? Math.random() * 20 : 0;
        const total = subtotal + shipping + tax - discount;

        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const paymentStatus = status === 'cancelled' ? 'failed' :
                             status === 'pending' ? 'pending' : 'paid';

        orders.push({
            id: `ORD-${String(1000 + i).padStart(5, '0')}`,
            customer: customer,
            date: orderDate,
            items: orderItems,
            itemCount: itemCount,
            subtotal: subtotal,
            shipping: shipping,
            tax: tax,
            discount: discount,
            total: total,
            status: status,
            paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
            paymentStatus: paymentStatus
        });
    }

    // Sort by date (newest first)
    orders.sort((a, b) => b.date - a.date);

    return orders;
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeOrders();
    setupEventListeners();
});

function initializeOrders() {
    OrdersState.allOrders = generateSampleOrders();
    OrdersState.filteredOrders = [...OrdersState.allOrders];
    updateStatistics();
    renderOrders();
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Search
    document.getElementById('searchInput').addEventListener('input', handleSearch);

    // Filters
    document.getElementById('statusFilter').addEventListener('change', handleFilter);
    document.getElementById('dateFrom').addEventListener('change', handleFilter);
    document.getElementById('dateTo').addEventListener('change', handleFilter);
    document.getElementById('resetFiltersBtn').addEventListener('click', resetFilters);

    // Actions
    document.getElementById('refreshBtn').addEventListener('click', refreshOrders);
    document.getElementById('exportBtn').addEventListener('click', exportOrders);
    document.getElementById('selectAllOrders').addEventListener('change', toggleSelectAll);

    // Modal actions
    document.getElementById('confirmStatusUpdateBtn').addEventListener('click', confirmStatusUpdate);
    document.getElementById('printInvoiceBtn').addEventListener('click', printInvoice);
}

// ==================== SEARCH & FILTER ====================
function handleSearch(e) {
    OrdersState.searchQuery = e.target.value.toLowerCase();
    OrdersState.currentPage = 1;
    applyFilters();
}

function handleFilter() {
    OrdersState.statusFilter = document.getElementById('statusFilter').value;
    OrdersState.dateFrom = document.getElementById('dateFrom').value;
    OrdersState.dateTo = document.getElementById('dateTo').value;
    OrdersState.currentPage = 1;
    applyFilters();
}

function applyFilters() {
    let filtered = [...OrdersState.allOrders];

    // Search filter
    if (OrdersState.searchQuery) {
        filtered = filtered.filter(order => {
            return order.id.toLowerCase().includes(OrdersState.searchQuery) ||
                   order.customer.name.toLowerCase().includes(OrdersState.searchQuery) ||
                   order.customer.email.toLowerCase().includes(OrdersState.searchQuery);
        });
    }

    // Status filter
    if (OrdersState.statusFilter) {
        filtered = filtered.filter(order => order.status === OrdersState.statusFilter);
    }

    // Date range filter
    if (OrdersState.dateFrom) {
        const fromDate = new Date(OrdersState.dateFrom);
        filtered = filtered.filter(order => order.date >= fromDate);
    }

    if (OrdersState.dateTo) {
        const toDate = new Date(OrdersState.dateTo);
        toDate.setHours(23, 59, 59, 999);
        filtered = filtered.filter(order => order.date <= toDate);
    }

    OrdersState.filteredOrders = filtered;
    renderOrders();
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('dateFrom').value = '';
    document.getElementById('dateTo').value = '';

    OrdersState.searchQuery = '';
    OrdersState.statusFilter = '';
    OrdersState.dateFrom = '';
    OrdersState.dateTo = '';
    OrdersState.currentPage = 1;

    OrdersState.filteredOrders = [...OrdersState.allOrders];
    renderOrders();
}

// ==================== RENDER ORDERS ====================
function renderOrders() {
    const tbody = document.getElementById('ordersTableBody');
    const start = (OrdersState.currentPage - 1) * OrdersState.itemsPerPage;
    const end = start + OrdersState.itemsPerPage;
    const pageOrders = OrdersState.filteredOrders.slice(start, end);

    if (pageOrders.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-5">
                    <div class="empty-state">
                        <i class="fa-solid fa-inbox"></i>
                        <h5>No Orders Found</h5>
                        <p>Try adjusting your search or filter criteria</p>
                    </div>
                </td>
            </tr>
        `;
        updatePagination();
        return;
    }

    tbody.innerHTML = pageOrders.map(order => `
        <tr>
            <td>
                <input type="checkbox" class="order-checkbox" data-order-id="${order.id}">
            </td>
            <td>
                <a href="#" class="order-id" onclick="viewOrderDetails('${order.id}'); return false;">
                    ${order.id}
                </a>
            </td>
            <td>
                <div class="customer-cell">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(order.customer.name)}&background=667eea&color=fff&size=128"
                         alt="${order.customer.name}"
                         class="customer-avatar">
                    <div class="customer-info">
                        <div class="customer-name">${order.customer.name}</div>
                        <div class="customer-email">${order.customer.email}</div>
                    </div>
                </div>
            </td>
            <td>${formatDate(order.date)}</td>
            <td>
                <span class="items-count">
                    <i class="fa-solid fa-box"></i>
                    ${order.itemCount} ${order.itemCount === 1 ? 'item' : 'items'}
                </span>
            </td>
            <td><span class="order-total">$${order.total.toFixed(2)}</span></td>
            <td>
                <span class="payment-badge payment-${order.paymentStatus}">
                    <i class="fa-solid fa-${order.paymentStatus === 'paid' ? 'check-circle' : order.paymentStatus === 'pending' ? 'clock' : 'times-circle'}"></i>
                    ${order.paymentStatus}
                </span>
            </td>
            <td>
                <span class="status-badge status-${order.status}">
                    <i class="fa-solid fa-${getStatusIcon(order.status)}"></i>
                    ${order.status}
                </span>
            </td>
            <td>
                <button class="action-btn btn-view" onclick="viewOrderDetails('${order.id}')" title="View Details">
                    <i class="fa-solid fa-eye"></i>
                </button>
                <button class="action-btn btn-edit" onclick="showInvoice('${order.id}')" title="View Invoice">
                    <i class="fa-solid fa-file-invoice"></i>
                </button>
                <button class="action-btn btn-edit" onclick="updateOrderStatus('${order.id}')" title="Update Status">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="action-btn btn-delete" onclick="deleteOrder('${order.id}')" title="Delete Order">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');

    updatePagination();
}

// ==================== PAGINATION ====================
function updatePagination() {
    const totalOrders = OrdersState.filteredOrders.length;
    const totalPages = Math.ceil(totalOrders / OrdersState.itemsPerPage);
    const start = (OrdersState.currentPage - 1) * OrdersState.itemsPerPage + 1;
    const end = Math.min(start + OrdersState.itemsPerPage - 1, totalOrders);

    // Update info
    document.getElementById('showingFrom').textContent = totalOrders > 0 ? start : 0;
    document.getElementById('showingTo').textContent = end;
    document.getElementById('totalOrders').textContent = totalOrders;

    // Generate pagination buttons
    const paginationControls = document.getElementById('paginationControls');
    let paginationHTML = '';

    // Previous button
    paginationHTML += `
        <li class="page-item ${OrdersState.currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${OrdersState.currentPage - 1}); return false;">
                <i class="fa-solid fa-chevron-left"></i>
            </a>
        </li>
    `;

    // Page numbers
    const maxVisible = 5;
    let startPage = Math.max(1, OrdersState.currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }

    if (startPage > 1) {
        paginationHTML += `
            <li class="page-item">
                <a class="page-link" href="#" onclick="changePage(1); return false;">1</a>
            </li>
        `;
        if (startPage > 2) {
            paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
    }

    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <li class="page-item ${i === OrdersState.currentPage ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${i}); return false;">${i}</a>
            </li>
        `;
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
        paginationHTML += `
            <li class="page-item">
                <a class="page-link" href="#" onclick="changePage(${totalPages}); return false;">${totalPages}</a>
            </li>
        `;
    }

    // Next button
    paginationHTML += `
        <li class="page-item ${OrdersState.currentPage === totalPages || totalPages === 0 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${OrdersState.currentPage + 1}); return false;">
                <i class="fa-solid fa-chevron-right"></i>
            </a>
        </li>
    `;

    paginationControls.innerHTML = paginationHTML;
}

function changePage(page) {
    const totalPages = Math.ceil(OrdersState.filteredOrders.length / OrdersState.itemsPerPage);
    if (page < 1 || page > totalPages) return;

    OrdersState.currentPage = page;
    renderOrders();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== STATISTICS ====================
function updateStatistics() {
    const pending = OrdersState.allOrders.filter(o => o.status === 'pending').length;
    const processing = OrdersState.allOrders.filter(o => o.status === 'processing' || o.status === 'shipped').length;
    const completed = OrdersState.allOrders.filter(o => o.status === 'delivered').length;
    const cancelled = OrdersState.allOrders.filter(o => o.status === 'cancelled').length;

    document.getElementById('pendingCount').textContent = pending;
    document.getElementById('processingCount').textContent = processing;
    document.getElementById('completedCount').textContent = completed;
    document.getElementById('cancelledCount').textContent = cancelled;
}

// ==================== ORDER DETAILS ====================
function viewOrderDetails(orderId) {
    const order = OrdersState.allOrders.find(o => o.id === orderId);
    if (!order) return;

    // Populate modal
    document.getElementById('modalOrderId').textContent = order.id;
    document.getElementById('modalOrderDate').textContent = formatDateTime(order.date);
    document.getElementById('modalOrderStatus').textContent = order.status;
    document.getElementById('modalOrderStatus').className = `badge status-badge status-${order.status}`;
    document.getElementById('modalPaymentMethod').textContent = order.paymentMethod;
    document.getElementById('modalPaymentStatus').textContent = order.paymentStatus;
    document.getElementById('modalPaymentStatus').className = `badge payment-badge payment-${order.paymentStatus}`;

    document.getElementById('modalCustomerName').textContent = order.customer.name;
    document.getElementById('modalCustomerEmail').textContent = order.customer.email;
    document.getElementById('modalCustomerPhone').textContent = order.customer.phone;
    document.getElementById('modalCustomerAddress').textContent = order.customer.address;

    // Order items
    const itemsHTML = order.items.map((item, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${item.product}</td>
            <td>${item.sku}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>${item.quantity}</td>
            <td>$${item.total.toFixed(2)}</td>
        </tr>
    `).join('');
    document.getElementById('modalOrderItems').innerHTML = itemsHTML;

    // Order summary
    document.getElementById('modalSubtotal').textContent = `$${order.subtotal.toFixed(2)}`;
    document.getElementById('modalShipping').textContent = `$${order.shipping.toFixed(2)}`;
    document.getElementById('modalTax').textContent = `$${order.tax.toFixed(2)}`;
    document.getElementById('modalDiscount').textContent = order.discount > 0 ? `-$${order.discount.toFixed(2)}` : '$0.00';
    document.getElementById('modalGrandTotal').textContent = `$${order.total.toFixed(2)}`;

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('orderDetailsModal'));
    modal.show();
}

// ==================== UPDATE ORDER STATUS ====================
function updateOrderStatus(orderId) {
    const order = OrdersState.allOrders.find(o => o.id === orderId);
    if (!order) return;

    document.getElementById('updateOrderId').value = orderId;
    document.getElementById('newStatusSelect').value = order.status;
    document.getElementById('statusNotes').value = '';

    const modal = new bootstrap.Modal(document.getElementById('updateStatusModal'));
    modal.show();
}

function confirmStatusUpdate() {
    const orderId = document.getElementById('updateOrderId').value;
    const newStatus = document.getElementById('newStatusSelect').value;
    const notes = document.getElementById('statusNotes').value;

    const order = OrdersState.allOrders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;

        // Update payment status based on new order status
        if (newStatus === 'cancelled') {
            order.paymentStatus = 'failed';
        } else if (newStatus !== 'pending' && order.paymentStatus === 'pending') {
            order.paymentStatus = 'paid';
        }

        updateStatistics();
        applyFilters();

        bootstrap.Modal.getInstance(document.getElementById('updateStatusModal')).hide();

        // Show success message
        showToast('success', 'Order status updated successfully!');
    }
}

// ==================== DELETE ORDER ====================
function deleteOrder(orderId) {
    if (!confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
        return;
    }

    const index = OrdersState.allOrders.findIndex(o => o.id === orderId);
    if (index !== -1) {
        OrdersState.allOrders.splice(index, 1);
        updateStatistics();
        applyFilters();
        showToast('success', 'Order deleted successfully!');
    }
}

// ==================== EXPORT ====================
function exportOrders() {
    const orders = OrdersState.filteredOrders;

    if (orders.length === 0) {
        showToast('warning', 'No orders to export!');
        return;
    }

    // Prepare CSV data
    const headers = ['Order ID', 'Customer Name', 'Email', 'Phone', 'Date', 'Items', 'Subtotal', 'Shipping', 'Tax', 'Discount', 'Total', 'Payment Method', 'Payment Status', 'Status'];

    const rows = orders.map(order => [
        order.id,
        order.customer.name,
        order.customer.email,
        order.customer.phone,
        formatDate(order.date),
        order.itemCount,
        order.subtotal.toFixed(2),
        order.shipping.toFixed(2),
        order.tax.toFixed(2),
        order.discount.toFixed(2),
        order.total.toFixed(2),
        order.paymentMethod,
        order.paymentStatus,
        order.status
    ]);

    // Create CSV content
    let csvContent = headers.join(',') + '\n';
    csvContent += rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `orders_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('success', 'Orders exported successfully!');
}

// ==================== INVOICE FUNCTIONS ====================
let currentInvoiceOrder = null;

function showInvoice(orderId) {
    const order = OrdersState.allOrders.find(o => o.id === orderId);
    if (!order) return;

    currentInvoiceOrder = order;
    populateInvoice(order);

    // Show invoice overlay
    const overlay = document.getElementById('invoiceOverlay');
    overlay.classList.add('active');

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function populateInvoice(order) {
    // Invoice metadata
    const invoiceNumber = `INV-${order.id.replace('ORD-', '')}`;
    document.getElementById('invoiceNumber').textContent = invoiceNumber;
    document.getElementById('invoiceDate').textContent = formatDate(order.date);
    document.getElementById('invoiceOrderId').textContent = order.id;

    // Customer information
    document.getElementById('invoiceCustomerName').textContent = order.customer.name;
    document.getElementById('invoiceCustomerEmail').textContent = order.customer.email;
    document.getElementById('invoiceCustomerPhone').textContent = order.customer.phone;
    document.getElementById('invoiceCustomerAddress').textContent = order.customer.address;

    // Payment information
    document.getElementById('invoicePaymentMethod').textContent = order.paymentMethod;
    document.getElementById('invoicePaymentStatus').textContent = order.paymentStatus;
    document.getElementById('invoicePaymentStatus').className = `payment-status payment-${order.paymentStatus}`;
    document.getElementById('invoiceOrderStatus').textContent = order.status;
    document.getElementById('invoiceOrderStatus').className = `order-status status-${order.status}`;

    // Order items
    const itemsHTML = order.items.map((item, index) => `
        <tr>
            <td class="td-number">${index + 1}</td>
            <td class="td-description">${item.product}</td>
            <td class="td-sku">${item.sku}</td>
            <td class="td-price">$${item.price.toFixed(2)}</td>
            <td class="td-qty">${item.quantity}</td>
            <td class="td-total">$${item.total.toFixed(2)}</td>
        </tr>
    `).join('');
    document.getElementById('invoiceItemsTable').innerHTML = itemsHTML;

    // Order totals
    document.getElementById('invoiceSubtotal').textContent = `$${order.subtotal.toFixed(2)}`;
    document.getElementById('invoiceShipping').textContent = `$${order.shipping.toFixed(2)}`;
    document.getElementById('invoiceTax').textContent = `$${order.tax.toFixed(2)}`;

    // Discount
    const discountRow = document.getElementById('invoiceDiscountRow');
    if (order.discount > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('invoiceDiscount').textContent = `-$${order.discount.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }

    document.getElementById('invoiceTotal').textContent = `$${order.total.toFixed(2)}`;
}

function closeInvoice() {
    const overlay = document.getElementById('invoiceOverlay');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    currentInvoiceOrder = null;
}

function printInvoice() {
    if (!currentInvoiceOrder) {
        // If called from modal, open invoice first
        const modal = bootstrap.Modal.getInstance(document.getElementById('orderDetailsModal'));
        if (modal) {
            const orderId = document.getElementById('modalOrderId').textContent;
            modal.hide();
            setTimeout(() => {
                showInvoice(orderId);
                setTimeout(() => window.print(), 500);
            }, 300);
        }
    } else {
        window.print();
    }
}

function downloadInvoice() {
    if (!currentInvoiceOrder) return;

    // Simple implementation: trigger print dialog with save as PDF option
    // For more advanced PDF generation, you would need a library like jsPDF
    alert('Please use your browser\'s print dialog and select "Save as PDF" to download the invoice.');
    window.print();
}

// ==================== REFRESH ====================
function refreshOrders() {
    OrdersState.allOrders = generateSampleOrders();
    resetFilters();
    updateStatistics();
    showToast('success', 'Orders refreshed!');
}

// ==================== SELECT ALL ====================
function toggleSelectAll(e) {
    const checkboxes = document.querySelectorAll('.order-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.checked = e.target.checked;
    });
}

// ==================== HELPER FUNCTIONS ====================
function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatDateTime(date) {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getStatusIcon(status) {
    const icons = {
        pending: 'clock',
        processing: 'spinner',
        shipped: 'truck',
        delivered: 'check-circle',
        cancelled: 'times-circle'
    };
    return icons[status] || 'circle';
}

function showToast(type, message) {
    // Simple alert for now - can be replaced with toast library
    const icon = type === 'success' ? '✓' : type === 'warning' ? '⚠' : 'ℹ';
    alert(`${icon} ${message}`);
}

// ==================== GLOBAL FUNCTIONS ====================
window.viewOrderDetails = viewOrderDetails;
window.updateOrderStatus = updateOrderStatus;
window.deleteOrder = deleteOrder;
window.changePage = changePage;
window.showInvoice = showInvoice;
window.printInvoice = printInvoice;
window.closeInvoice = closeInvoice;
window.downloadInvoice = downloadInvoice;
