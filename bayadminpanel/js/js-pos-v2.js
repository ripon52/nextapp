/**
 * POS System v2 - JavaScript
 * Modern POS interface with pagination and advanced features
 */

// ============================================
// GLOBAL VARIABLES
// ============================================
let cart = [];
let products = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;
let selectedCustomer = null;

// ============================================
// SAMPLE DATA
// ============================================

// Sample Products Data
const sampleProducts = [
    { id: 1, name: 'Wireless Mouse', price: 29.99, category: 'electronics', brand: 'lg', stock: 45, rating: 4.5, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop' },
    { id: 2, name: 'USB-C Cable', price: 12.99, category: 'electronics', brand: 'samsung', stock: 120, rating: 4.8, image: 'https://images.unsplash.com/photo-1591290619762-c588f7aaa927?w=300&h=300&fit=crop' },
    { id: 3, name: 'Bluetooth Headphones', price: 79.99, category: 'electronics', brand: 'sony', stock: 32, rating: 4.7, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop' },
    { id: 4, name: 'Laptop Stand', price: 45.00, category: 'electronics', brand: 'apple', stock: 28, rating: 4.6, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop' },
    { id: 5, name: 'Mechanical Keyboard', price: 89.99, category: 'electronics', brand: 'samsung', stock: 15, rating: 4.9, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=300&h=300&fit=crop' },
    { id: 6, name: 'Webcam HD', price: 59.99, category: 'electronics', brand: 'lg', stock: 22, rating: 4.3, image: 'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?w=300&h=300&fit=crop' },
    { id: 7, name: 'Phone Case', price: 15.99, category: 'electronics', brand: 'apple', stock: 95, rating: 4.4, image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=300&h=300&fit=crop' },
    { id: 8, name: 'Screen Protector', price: 9.99, category: 'electronics', brand: 'samsung', stock: 150, rating: 4.2, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=300&fit=crop' },
    { id: 9, name: 'Power Bank', price: 34.99, category: 'electronics', brand: 'sony', stock: 40, rating: 4.6, image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300&h=300&fit=crop' },
    { id: 10, name: 'Smart Watch', price: 199.99, category: 'electronics', brand: 'apple', stock: 12, rating: 4.8, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop' },
    { id: 11, name: 'T-Shirt Cotton', price: 19.99, category: 'clothing', brand: 'nike', stock: 80, rating: 4.5, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop' },
    { id: 12, name: 'Running Shoes', price: 89.99, category: 'clothing', brand: 'adidas', stock: 35, rating: 4.7, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop' },
    { id: 13, name: 'Denim Jeans', price: 49.99, category: 'clothing', brand: 'nike', stock: 45, rating: 4.4, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop' },
    { id: 14, name: 'Sports Cap', price: 14.99, category: 'clothing', brand: 'adidas', stock: 65, rating: 4.3, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&h=300&fit=crop' },
    { id: 15, name: 'Backpack', price: 39.99, category: 'clothing', brand: 'nike', stock: 28, rating: 4.6, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop' },
    { id: 16, name: 'Energy Drink', price: 2.99, category: 'food', brand: 'pepsi', stock: 200, rating: 4.1, image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=300&h=300&fit=crop' },
    { id: 17, name: 'Mineral Water', price: 1.49, category: 'food', brand: 'coca-cola', stock: 350, rating: 4.0, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=300&fit=crop' },
    { id: 18, name: 'Chocolate Bar', price: 3.99, category: 'food', brand: 'nestle', stock: 120, rating: 4.7, image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=300&h=300&fit=crop' },
    { id: 19, name: 'Potato Chips', price: 2.49, category: 'food', brand: 'pepsi', stock: 180, rating: 4.2, image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop' },
    { id: 20, name: 'Coffee Pack', price: 12.99, category: 'food', brand: 'nestle', stock: 55, rating: 4.8, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop' },
    { id: 21, name: 'Garden Hose', price: 24.99, category: 'home', brand: 'lg', stock: 18, rating: 4.3, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop' },
    { id: 22, name: 'Plant Pot', price: 8.99, category: 'home', brand: 'samsung', stock: 42, rating: 4.5, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop' },
    { id: 23, name: 'LED Bulb', price: 6.99, category: 'home', brand: 'lg', stock: 88, rating: 4.6, image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=300&h=300&fit=crop' },
    { id: 24, name: 'Tool Set', price: 34.99, category: 'home', brand: 'sony', stock: 25, rating: 4.4, image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=300&h=300&fit=crop' },
];

// Sample Customers Data (for Select2 AJAX simulation)
const sampleCustomers = [
    { id: 1, text: 'John Doe', email: 'john@example.com', phone: '+1234567890' },
    { id: 2, text: 'Jane Smith', email: 'jane@example.com', phone: '+1234567891' },
    { id: 3, text: 'Mike Johnson', email: 'mike@example.com', phone: '+1234567892' },
    { id: 4, text: 'Sarah Williams', email: 'sarah@example.com', phone: '+1234567893' },
    { id: 5, text: 'David Brown', email: 'david@example.com', phone: '+1234567894' },
    { id: 6, text: 'Emma Davis', email: 'emma@example.com', phone: '+1234567895' },
    { id: 7, text: 'James Wilson', email: 'james@example.com', phone: '+1234567896' },
    { id: 8, text: 'Olivia Martinez', email: 'olivia@example.com', phone: '+1234567897' },
];

// ============================================
// INITIALIZATION
// ============================================
$(document).ready(function() {
    initializeApp();
});

function initializeApp() {
    products = [...sampleProducts];
    filteredProducts = [...products];

    initializeSelect2();
    loadProducts();
    attachEventListeners();
}

// ============================================
// SELECT2 INITIALIZATION
// ============================================
function initializeSelect2() {
    // Desktop customer select
    $('#customerSelect').select2({
        placeholder: 'Search customer...',
        allowClear: true,
        ajax: {
            delay: 250,
            transport: function(params, success, failure) {
                // Simulate AJAX call
                const searchTerm = params.data.term || '';
                const filtered = sampleCustomers.filter(customer =>
                    customer.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    customer.phone.includes(searchTerm)
                );

                setTimeout(() => {
                    success({
                        results: filtered
                    });
                }, 200);
            },
            processResults: function(data) {
                return {
                    results: data.results
                };
            }
        },
        templateResult: formatCustomer,
        templateSelection: formatCustomerSelection
    });

    $('#customerSelect').on('select2:select', function(e) {
        selectedCustomer = e.params.data;
        showToast('Customer selected: ' + selectedCustomer.text, 'success');
    });

    // Mobile customer select
    $('#customerSelectMobile').select2({
        placeholder: 'Search customer...',
        allowClear: true,
        ajax: {
            delay: 250,
            transport: function(params, success, failure) {
                // Simulate AJAX call
                const searchTerm = params.data.term || '';
                const filtered = sampleCustomers.filter(customer =>
                    customer.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    customer.phone.includes(searchTerm)
                );

                setTimeout(() => {
                    success({
                        results: filtered
                    });
                }, 200);
            },
            processResults: function(data) {
                return {
                    results: data.results
                };
            }
        },
        templateResult: formatCustomer,
        templateSelection: formatCustomerSelection
    });

    $('#customerSelectMobile').on('select2:select', function(e) {
        selectedCustomer = e.params.data;
        showToast('Customer selected: ' + selectedCustomer.text, 'success');
    });
}

function formatCustomer(customer) {
    if (!customer.id) return customer.text;

    const $customer = $(
        '<div class="d-flex flex-column">' +
            '<div class="fw-semibold">' + customer.text + '</div>' +
            '<div class="small text-muted">' + (customer.email || '') + ' • ' + (customer.phone || '') + '</div>' +
        '</div>'
    );
    return $customer;
}

function formatCustomerSelection(customer) {
    return customer.text || customer.text;
}

// ============================================
// PRODUCTS LOADING & DISPLAY
// ============================================
function loadProducts() {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToDisplay = filteredProducts.slice(startIndex, endIndex);

    if (currentPage === 1) {
        $('#productsGrid').empty();
    }

    if (productsToDisplay.length === 0 && currentPage === 1) {
        $('#productsGrid').html(
            '<div class="col-12 text-center py-5">' +
                '<i class="fa-solid fa-box-open text-muted" style="font-size: 3rem;"></i>' +
                '<p class="text-muted mt-3">No products found</p>' +
            '</div>'
        );
        $('#loadMoreContainer').hide();
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = createProductCard(product);
        $('#productsGrid').append(productCard);
    });

    // Show/hide load more button
    if (endIndex >= filteredProducts.length) {
        $('#loadMoreContainer').hide();
    } else {
        $('#loadMoreContainer').show();
    }
}

function createProductCard(product) {
    const stockClass = product.stock < 20 ? 'badge-warning' : 'badge-success';
    const stockText = product.stock < 20 ? 'Low Stock' : 'In Stock';
    const ratingStars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    return `
        <div class="col">
            <div class="product-card">
                <div class="position-relative">
                    <img src="${product.image}" alt="${product.name}" class="product-card-img">
                    <span class="badge bg-warning position-absolute top-0 start-0 m-1" style="font-size: 0.7rem;">
                        <i class="fa-solid fa-star"></i> ${product.rating}
                    </span>
                    <span class="badge ${stockClass} position-absolute top-0 end-0 m-1">${stockText}</span>
                </div>
                <div class="product-card-name">${product.name}</div>
                <div class="product-card-stock">${product.stock} in stock</div>
                <div class="product-card-footer">
                    <div class="product-card-price">$${product.price.toFixed(2)}</div>
                    <button class="btn btn-primary btn-sm add-to-cart-btn" data-product-id="${product.id}">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// CART MANAGEMENT
// ============================================
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    updateCartUI();
    showToast(`${product.name} added to cart`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showToast('Item removed from cart', 'info');
}

function updateCartItemQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        updateCartUI();
    }
}

function clearCart() {
    cart = [];
    updateCartUI();
    showToast('Cart cleared', 'info');
}

function updateCartUI() {
    const cartItemsList = $('#cartItemsList');
    const emptyState = $('#emptyCartState');

    if (cart.length === 0) {
        emptyState.show();
        cartItemsList.find('.cart-item').remove();
        $('#checkoutBtn').prop('disabled', true);
    } else {
        emptyState.hide();
        cartItemsList.empty();

        cart.forEach(item => {
            const cartItemHtml = createCartItemHtml(item);
            cartItemsList.append(cartItemHtml);
        });

        $('#checkoutBtn').prop('disabled', false);
    }

    updateCartCount();
    updateCartSummary();
}

function createCartItemHtml(item) {
    const itemTotal = item.price * item.quantity;

    return `
        <div class="cart-item" data-product-id="${item.id}">
            <div class="cart-item-col-1">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                </div>
            </div>
            <div class="cart-item-col-2">
                <div class="cart-item-quantity">
                    <button class="btn btn-sm btn-outline-secondary cart-item-dec" data-product-id="${item.id}">
                        <i class="fa-solid fa-minus"></i>
                    </button>
                    <span class="cart-item-qty-display">${item.quantity}</span>
                    <button class="btn btn-sm btn-outline-secondary cart-item-inc" data-product-id="${item.id}">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
                <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
            </div>
            <div class="cart-item-col-3">
                <button class="btn btn-sm btn-outline-danger cart-item-remove" data-product-id="${item.id}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    $('#cartCount').text(totalItems);
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxRate = 0.10;
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    $('#subtotalAmount').text('$' + subtotal.toFixed(2));
    $('#taxAmount').text('$' + tax.toFixed(2));
    $('#totalAmount').text('$' + total.toFixed(2));
}

// ============================================
// SEARCH & FILTER
// ============================================
function applyFilters() {
    const searchTerm = $('#barcodeSearch').val().toLowerCase();
    const category = $('#categoryFilter').val();
    const brand = $('#brandFilter').val();

    filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.id.toString().includes(searchTerm);
        const matchesCategory = !category || product.category === category;
        const matchesBrand = !brand || product.brand === brand;

        return matchesSearch && matchesCategory && matchesBrand;
    });

    currentPage = 1;
    loadProducts();
}

// ============================================
// EVENT LISTENERS
// ============================================
function attachEventListeners() {
    // Search and filters
    $('#barcodeSearch').on('input', debounce(applyFilters, 300));
    $('#searchBtn').on('click', applyFilters);
    $('#categoryFilter, #brandFilter').on('change', applyFilters);
    $('#clearFilters').on('click', function() {
        $('#barcodeSearch').val('');
        $('#categoryFilter').val('');
        $('#brandFilter').val('');
        applyFilters();
    });

    // Load more
    $('#loadMoreBtn').on('click', function() {
        currentPage++;
        loadProducts();
    });

    // Add to cart button click
    $(document).on('click', '.add-to-cart-btn', function(e) {
        e.stopPropagation();
        const productId = parseInt($(this).data('product-id'));
        addToCart(productId);
    });

    // Cart item quantity controls
    $(document).on('click', '.cart-item-dec', function() {
        const productId = parseInt($(this).data('product-id'));
        const item = cart.find(i => i.id === productId);
        if (item && item.quantity > 1) {
            updateCartItemQuantity(productId, item.quantity - 1);
        }
    });

    $(document).on('click', '.cart-item-inc', function() {
        const productId = parseInt($(this).data('product-id'));
        const item = cart.find(i => i.id === productId);
        if (item) {
            updateCartItemQuantity(productId, item.quantity + 1);
        }
    });

    $(document).on('change', '.cart-item-qty', function() {
        const productId = parseInt($(this).data('product-id'));
        const quantity = parseInt($(this).val()) || 1;
        updateCartItemQuantity(productId, quantity);
    });

    $(document).on('click', '.cart-item-remove', function() {
        const productId = parseInt($(this).data('product-id'));
        removeFromCart(productId);
    });

    // Clear cart
    $('#clearCartBtn').on('click', function() {
        if (cart.length > 0) {
            if (confirm('Are you sure you want to clear the cart?')) {
                clearCart();
            }
        }
    });

    // Checkout
    $('#checkoutBtn').on('click', openCheckoutModal);

    // Add customer modal
    $('#saveCustomerBtn').on('click', saveNewCustomer);

    // Checkout modal
    $('.quick-amount').on('click', function() {
        const amount = parseFloat($(this).data('amount'));
        $('#amountReceived').val(amount);
        calculateChange();
    });

    $('#exactAmountBtn').on('click', function() {
        const total = parseFloat($('#checkoutTotal').text().replace('$', ''));
        $('#amountReceived').val(total.toFixed(2));
        calculateChange();
    });

    $('#amountReceived').on('input', calculateChange);

    $('#completePaymentBtn').on('click', completePayment);
}

// ============================================
// CHECKOUT FUNCTIONALITY
// ============================================
function openCheckoutModal() {
    if (cart.length === 0) return;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    $('#checkoutSubtotal').text('$' + subtotal.toFixed(2));
    $('#checkoutTax').text('$' + tax.toFixed(2));
    $('#checkoutTotal').text('$' + total.toFixed(2));
    $('#amountReceived').val('');
    $('#changeDisplay').addClass('d-none');

    const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    checkoutModal.show();
}

function calculateChange() {
    const total = parseFloat($('#checkoutTotal').text().replace('$', ''));
    const received = parseFloat($('#amountReceived').val()) || 0;
    const change = received - total;

    if (change >= 0) {
        $('#changeDisplay').removeClass('d-none');
        $('#changeAmount').text('$' + change.toFixed(2));
    } else {
        $('#changeDisplay').addClass('d-none');
    }
}

function completePayment() {
    const total = parseFloat($('#checkoutTotal').text().replace('$', ''));
    const received = parseFloat($('#amountReceived').val()) || 0;

    if (received < total) {
        showToast('Insufficient amount received', 'error');
        return;
    }

    // Simulate payment processing
    showToast('Processing payment...', 'info');

    setTimeout(() => {
        showToast('Payment successful!', 'success');
        clearCart();
        bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
    }, 1000);
}

// ============================================
// CUSTOMER MANAGEMENT
// ============================================
function saveNewCustomer() {
    const firstName = $('#customerFirstName').val().trim();
    const lastName = $('#customerLastName').val().trim();
    const email = $('#customerEmail').val().trim();
    const phone = $('#customerPhone').val().trim();

    if (!firstName || !lastName || !phone) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    // Simulate saving customer
    const newCustomer = {
        id: sampleCustomers.length + 1,
        text: `${firstName} ${lastName}`,
        email: email,
        phone: phone
    };

    sampleCustomers.push(newCustomer);

    // Clear form
    $('#addCustomerForm')[0].reset();

    // Close modal
    bootstrap.Modal.getInstance(document.getElementById('addCustomerModal')).hide();

    // Select the new customer
    const newOption = new Option(newCustomer.text, newCustomer.id, true, true);
    $('#customerSelect').append(newOption).trigger('change');

    showToast('Customer added successfully', 'success');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function showToast(message, type = 'info') {
    const toast = $(`
        <div class="toast align-items-center text-white bg-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'primary'} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `);

    $('.toast-container').append(toast);
    const bsToast = new bootstrap.Toast(toast[0]);
    bsToast.show();

    toast.on('hidden.bs.toast', function() {
        $(this).remove();
    });
}

// ============================================
// MOBILE SPECIFIC FUNCTIONS
// ============================================
function loadProductsMobile() {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToDisplay = filteredProducts.slice(startIndex, endIndex);

    if (currentPage === 1) {
        $('#productsGridMobile').empty();
    }

    if (productsToDisplay.length === 0 && currentPage === 1) {
        $('#productsGridMobile').html(
            '<div class="col-12 text-center py-5">' +
                '<i class="fa-solid fa-box-open text-muted" style="font-size: 3rem;"></i>' +
                '<p class="text-muted mt-3">No products found</p>' +
            '</div>'
        );
        $('#loadMoreContainerMobile').hide();
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = createProductCard(product);
        $('#productsGridMobile').append(productCard);
    });

    // Show/hide load more button
    if (endIndex >= filteredProducts.length) {
        $('#loadMoreContainerMobile').hide();
    } else {
        $('#loadMoreContainerMobile').show();
    }
}

function applyFiltersMobile() {
    const searchTerm = $('#barcodeSearchMobile').val().toLowerCase();
    const category = $('#categoryFilterMobile').val();
    const brand = $('#brandFilterMobile').val();

    filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.id.toString().includes(searchTerm);
        const matchesCategory = !category || product.category === category;
        const matchesBrand = !brand || product.brand === brand;

        return matchesSearch && matchesCategory && matchesBrand;
    });

    currentPage = 1;
    loadProducts();
    loadProductsMobile();
}

function updateMobileCartUI() {
    const cartItemsList = $('#cartItemsListMobile');
    const emptyState = $('#emptyCartStateMobile');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Update badge
    $('#mobileCartBadge').text(totalItems);
    if (totalItems > 0) {
        $('#mobileCartBadge').show();
    } else {
        $('#mobileCartBadge').hide();
    }

    // Update cart list
    if (cart.length === 0) {
        emptyState.show();
        cartItemsList.find('.cart-item').remove();
        $('#checkoutBtnMobile').prop('disabled', true);
    } else {
        emptyState.hide();
        cartItemsList.empty();

        cart.forEach(item => {
            const cartItemHtml = createCartItemHtml(item);
            cartItemsList.append(cartItemHtml);
        });

        $('#checkoutBtnMobile').prop('disabled', false);
    }

    $('#cartCountMobile').text(totalItems);
    updateMobileCartSummary();
}

function updateMobileCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxRate = 0.10;
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    $('#subtotalAmountMobile').text('$' + subtotal.toFixed(2));
    $('#taxAmountMobile').text('$' + tax.toFixed(2));
    $('#totalAmountMobile').text('$' + total.toFixed(2));
}

// Override updateCartUI to update both desktop and mobile
const originalUpdateCartUI = updateCartUI;
updateCartUI = function() {
    originalUpdateCartUI();
    updateMobileCartUI();
};

// Override loadProducts to load both grids
const originalLoadProducts = loadProducts;
loadProducts = function() {
    originalLoadProducts();
    loadProductsMobile();
};

// Override applyFilters to apply to both
const originalApplyFilters = applyFilters;
applyFilters = function() {
    originalApplyFilters();
    // Sync mobile filters with desktop
    $('#barcodeSearchMobile').val($('#barcodeSearch').val());
    $('#categoryFilterMobile').val($('#categoryFilter').val());
    $('#brandFilterMobile').val($('#brandFilter').val());
};

// Add mobile event listeners
$(document).ready(function() {
    // Mobile search and filters
    $('#barcodeSearchMobile').on('input', debounce(applyFiltersMobile, 300));
    $('#searchBtnMobile').on('click', applyFiltersMobile);
    $('#categoryFilterMobile, #brandFilterMobile').on('change', applyFiltersMobile);
    $('#clearFiltersMobile').on('click', function() {
        $('#barcodeSearchMobile').val('');
        $('#categoryFilterMobile').val('');
        $('#brandFilterMobile').val('');
        applyFiltersMobile();
    });

    // Mobile load more
    $('#loadMoreBtnMobile').on('click', function() {
        currentPage++;
        loadProducts();
        loadProductsMobile();
    });

    // Mobile cart buttons
    $('#clearCartBtnMobile').on('click', function() {
        if (cart.length > 0) {
            if (confirm('Are you sure you want to clear the cart?')) {
                clearCart();
            }
        }
    });

    $('#checkoutBtnMobile').on('click', openCheckoutModal);
    $('#holdOrderBtnMobile').on('click', function() {
        showToast('Order held successfully', 'success');
    });

    // Switch to cart tab when item is added on mobile
    $(document).on('click', '#productsGridMobile .add-to-cart-btn', function() {
        // Switch to cart tab after adding
        setTimeout(function() {
            if (window.innerWidth < 992) {
                $('#cart-tab').click();
            }
        }, 500);
    });
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
$(document).on('keydown', function(e) {
    // Focus search on F2
    if (e.key === 'F2') {
        e.preventDefault();
        if (window.innerWidth < 992) {
            $('#barcodeSearchMobile').focus();
        } else {
            $('#barcodeSearch').focus();
        }
    }

    // Checkout on F9
    if (e.key === 'F9') {
        e.preventDefault();
        if (cart.length > 0) {
            openCheckoutModal();
        }
    }

    // Clear cart on F10
    if (e.key === 'F10') {
        e.preventDefault();
        if (cart.length > 0) {
            clearCart();
        }
    }
});