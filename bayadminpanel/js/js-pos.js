/**
 * POS System JavaScript
 * Handles product display, cart management, and checkout
 */

// Sample Products Data
const products = [
    {
        id: 1,
        name: 'Classic Burger',
        category: 'food',
        brand: 'burger-king',
        price: 12.99,
        stock: 45,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        description: 'Juicy beef patty with fresh lettuce, tomato, and our special sauce',
        badge: 'popular',
        rating: 4.5
    },
    {
        id: 2,
        name: 'Margherita Pizza',
        category: 'food',
        brand: 'dominos',
        price: 15.99,
        stock: 30,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
        description: 'Fresh mozzarella, tomato sauce, and basil on thin crust',
        badge: 'new',
        rating: 4.8
    },
    {
        id: 3,
        name: 'Caesar Salad',
        category: 'food',
        brand: 'subway',
        price: 9.99,
        stock: 25,
        image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
        description: 'Crisp romaine lettuce with parmesan and caesar dressing',
        badge: null,
        rating: 4.2
    },
    {
        id: 4,
        name: 'Espresso',
        category: 'beverages',
        brand: 'starbucks',
        price: 3.99,
        stock: 100,
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop',
        description: 'Rich and bold espresso shot',
        badge: null,
        rating: 4.7
    },
    {
        id: 5,
        name: 'Cappuccino',
        category: 'beverages',
        brand: 'starbucks',
        price: 4.99,
        stock: 80,
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop',
        description: 'Espresso with steamed milk and foam',
        badge: 'popular',
        rating: 4.6
    },
    {
        id: 6,
        name: 'Fresh Orange Juice',
        category: 'beverages',
        brand: 'tropicana',
        price: 5.99,
        stock: 50,
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop',
        description: 'Freshly squeezed orange juice',
        badge: null,
        rating: 4.4
    },
    {
        id: 7,
        name: 'Chocolate Cake',
        category: 'desserts',
        brand: 'nestle',
        price: 7.99,
        stock: 20,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
        description: 'Rich chocolate cake with chocolate frosting',
        badge: 'sale',
        rating: 4.9
    },
    {
        id: 8,
        name: 'Ice Cream Sundae',
        category: 'desserts',
        brand: 'nestle',
        price: 6.99,
        stock: 35,
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
        description: 'Vanilla ice cream with chocolate sauce and whipped cream',
        badge: 'popular',
        rating: 4.5
    },
    {
        id: 9,
        name: 'French Fries',
        category: 'snacks',
        brand: 'mcdonalds',
        price: 4.99,
        stock: 60,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop',
        description: 'Crispy golden french fries with sea salt',
        badge: null,
        rating: 4.3
    },
    {
        id: 10,
        name: 'Chicken Wings',
        category: 'snacks',
        brand: 'kfc',
        price: 11.99,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop',
        description: 'Spicy buffalo chicken wings with ranch dip',
        badge: 'popular',
        rating: 4.7
    },
    {
        id: 11,
        name: 'Grilled Chicken',
        category: 'food',
        brand: 'kfc',
        price: 14.99,
        stock: 28,
        image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop',
        description: 'Grilled chicken breast with herbs and spices',
        badge: null,
        rating: 4.6
    },
    {
        id: 12,
        name: 'Smoothie Bowl',
        category: 'beverages',
        brand: 'tropicana',
        price: 8.99,
        stock: 15,
        image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
        description: 'Acai smoothie bowl topped with fresh fruits',
        badge: 'new',
        rating: 4.8
    }
];

// Cart state
let cart = [];
let currentCategory = 'all';
let currentBrand = 'all';

// Discount state
let appliedCoupon = null;
let specialDiscountPercent = 0;

// Sample coupon codes
const coupons = {
    'WELCOME10': { discount: 10, type: 'percentage', description: '10% off' },
    'SAVE20': { discount: 20, type: 'percentage', description: '20% off' },
    'FLAT5': { discount: 5, type: 'fixed', description: '$5 off' },
    'FLAT10': { discount: 10, type: 'fixed', description: '$10 off' },
    'SUMMER25': { discount: 25, type: 'percentage', description: '25% off Summer Sale' },
    'FREESHIP': { discount: 0, type: 'percentage', description: 'Free Shipping' }
};

// Initialize POS
document.addEventListener('DOMContentLoaded', function() {
    initializeSelect2();
    renderProducts();
    setupEventListeners();
    initializeDynamicHeight();
    createToastContainer();
    initializeKeyboardShortcuts();
});

// Initialize Select2 for dropdowns
function initializeSelect2() {
    // Initialize Category Filter
    $('#categoryFilter').select2({
        placeholder: 'Select Category',
        allowClear: true,
        width: '100%'
    });

    // Initialize Brand Filter
    $('#brandFilter').select2({
        placeholder: 'Select Brand',
        allowClear: true,
        width: '100%'
    });

    // Handle category change
    $('#categoryFilter').on('change', function() {
        currentCategory = $(this).val() || 'all';
        renderProducts(currentCategory, currentBrand, document.getElementById('posSearch').value);
    });

    // Handle brand change
    $('#brandFilter').on('change', function() {
        currentBrand = $(this).val() || 'all';
        renderProducts(currentCategory, currentBrand, document.getElementById('posSearch').value);
    });
}

// Dynamic Height Adjustment for Different Devices
function initializeDynamicHeight() {
    adjustPOSHeight();

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            adjustPOSHeight();
        }, 250);
    });
}

function adjustPOSHeight() {
    const posSystem = document.querySelector('.pos-system');
    if (!posSystem) return;

    // Get viewport dimensions
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    // Calculate header/navbar height (adjust based on your actual header)
    const header = document.querySelector('.navbar') || document.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 80;

    // Set POS system height
    const posHeight = viewportHeight - headerHeight;
    posSystem.style.height = posHeight + 'px';
    posSystem.style.minHeight = posHeight + 'px';
    posSystem.style.maxHeight = posHeight + 'px';

    // Adjust for mobile/tablet views
    if (viewportWidth < 992) {
        posSystem.style.height = 'auto';
        posSystem.style.maxHeight = 'none';
        posSystem.style.minHeight = viewportHeight + 'px';
    }
}

// Render Products
function renderProducts(category = 'all', brand = 'all', searchTerm = '') {
    const productsGrid = document.getElementById('productsGrid');

    let filteredProducts = products;

    // Filter by category
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }

    // Filter by brand
    if (brand !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.brand === brand);
    }

    // Filter by search term
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (p.brand && p.brand.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="col-12">
                <div class="text-center py-5 text-muted">
                    <i class="fa-solid fa-search fs-1 mb-3 d-block opacity-25"></i>
                    <h5 class="mb-2">No products found</h5>
                    <p class="mb-3">Try adjusting your search or filters</p>
                    <button class="btn btn-outline-primary" onclick="document.getElementById('clearFilters').click()">
                        <i class="fa-solid fa-filter-circle-xmark me-2"></i>
                        Clear Filters
                    </button>
                </div>
            </div>
        `;
    } else {
        productsGrid.innerHTML = filteredProducts.map(product => `
            <div class="col">
                <div class="card product-card h-100" onclick="openProductModal(${product.id})">
                    <div class="position-relative">
                        <img src="${product.image}" class="card-img-top22" style="height: 150px; object-fit: contain;" alt="${product.name}">
                        ${product.badge ? `<span class="badge ${product.badge} position-absolute top-0 end-0 m-2">${product.badge}</span>` : ''}

                        <span class="badge position-absolute text-black top-0 start-0 m-2  bg-light" style="color: #17140eff;">
                            ${product.rating} <i class="fa-solid fa-star text-warning"></i>
                        </span>
                    </div>

                    <div class="card-body  p-3">
                        <div class="d-flex d-flex justify-content-between">
                            <h6 class="card-title fw-semibold mb-1" style="font-size: 0.8rem;">${product.name}</h6>
                            <p class="text-muted small mb-0 text-capitalize" style="font-size: 0.8rem;">${product.category}</p>
                        </div>

                        <div class="d-flex d-flex justify-content-between">
                            <p class="fs-small fw-bold text-primary mb-2">$${product.price.toFixed(2)}</p>

                             <span class="text-success small">
                                <i class="fa-solid fa-box me-1"></i>
                                ${product.stock} left
                            </span>
                        </div>

                        <button class="btn btn-primary btn-block w-100 btn-sm mt-auto" onclick="event.stopPropagation(); addToCart(${product.id})">
                            <i class="fa-solid fa-cart-plus me-1"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Search
    document.getElementById('posSearch').addEventListener('input', function(e) {
        renderProducts(currentCategory, currentBrand, e.target.value);
    });

    // Clear all filters
    document.getElementById('clearFilters').addEventListener('click', function() {
        // Reset category and brand filters
        $('#categoryFilter').val('all').trigger('change');
        $('#brandFilter').val('all').trigger('change');

        // Clear search
        document.getElementById('posSearch').value = '';

        // Reset state
        currentCategory = 'all';
        currentBrand = 'all';

        // Re-render products
        renderProducts('all', 'all', '');
    });

    // Clear cart - updated ID
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (cart.length > 0 && confirm('Are you sure you want to clear the cart?')) {
                cart = [];
                resetDiscounts();
                renderCart();
                showToast('Cart cleared', 'info', 2000);
            }
        });
    }

    // Checkout
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        if (cart.length > 0) {
            openCheckoutModal();
        }
    });

    // Apply Coupon
    document.getElementById('applyCoupon').addEventListener('click', function() {
        applyCouponCode();
    });

    // Coupon code enter key
    document.getElementById('couponCode').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            applyCouponCode();
        }
    });

    // Special discount change
    document.getElementById('specialDiscount').addEventListener('input', function() {
        specialDiscountPercent = parseFloat(this.value) || 0;
        if (specialDiscountPercent > 100) {
            specialDiscountPercent = 100;
            this.value = 100;
        }
        if (specialDiscountPercent < 0) {
            specialDiscountPercent = 0;
            this.value = 0;
        }
        updateCartSummary();
    });

    // Paid amount change
    document.getElementById('paidAmount').addEventListener('input', function() {
        calculateBalance();
    });

    // Modal quantity controls
    document.getElementById('modalIncrement').addEventListener('click', function() {
        const input = document.getElementById('modalQuantity');
        input.value = parseInt(input.value) + 1;
    });

    document.getElementById('modalDecrement').addEventListener('click', function() {
        const input = document.getElementById('modalQuantity');
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    });

    // Add to cart from modal
    document.getElementById('addToCartModal').addEventListener('click', function() {
        const productId = parseInt(this.dataset.productId);
        const quantity = parseInt(document.getElementById('modalQuantity').value);
        addToCart(productId, quantity);
        bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    });

    // Payment amount calculation
    document.getElementById('amountReceived').addEventListener('input', function() {
        calculateChange();
    });

    // Complete payment
    document.getElementById('completePayment').addEventListener('click', function() {
        completePayment();
    });

    // Modal Coupon Apply
    const modalApplyCouponBtn = document.getElementById('modalApplyCoupon');
    if (modalApplyCouponBtn) {
        modalApplyCouponBtn.addEventListener('click', function() {
            applyModalCoupon();
        });
    }

    // Modal Coupon Code enter key
    const modalCouponInput = document.getElementById('modalCouponCode');
    if (modalCouponInput) {
        modalCouponInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyModalCoupon();
            }
        });
    }

    // Modal Special Discount change
    const modalDiscountInput = document.getElementById('modalSpecialDiscount');
    if (modalDiscountInput) {
        modalDiscountInput.addEventListener('input', function() {
            updateModalTotal();
        });
    }
}

// Add to Cart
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

    renderCart();

    // Show toast notification
    showToast(`${product.name} added to cart!`, 'success', 2000);

    // Add visual feedback to the cart icon
    const cartSection = document.querySelector('.col-lg-5.col-xl-5');
    if (cartSection) {
        cartSection.classList.add('bounce-animation');
        setTimeout(() => cartSection.classList.remove('bounce-animation'), 600);
    }
}

// Remove from Cart
function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    const itemName = item ? item.name : '';

    const cartItemElement = document.querySelector(`[data-cart-id="${productId}"]`);
    if (cartItemElement) {
        cartItemElement.style.animation = 'removeFromCart 0.3s ease-out';
        setTimeout(() => {
            cart = cart.filter(item => item.id !== productId);
            renderCart();
            if (itemName) {
                showToast(`${itemName} removed from cart`, 'warning', 2000);
            }
        }, 300);
    } else {
        cart = cart.filter(item => item.id !== productId);
        renderCart();
        if (itemName) {
            showToast(`${itemName} removed from cart`, 'warning', 2000);
        }
    }
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            renderCart();
        }
    }
}

// Render Cart
function renderCart() {
    const cartItems = document.getElementById('cartItems');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-5 text-muted" id="emptyCartMessage">
                <i class="fa-solid fa-cart-shopping fs-1 mb-3 d-block"></i>
                <p class="mb-1 fw-semibold">No items in cart</p>
                <small>Add items to start the order</small>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item d-flex align-items-center py-2 border-bottom" data-cart-id="${item.id}" style="gap: 0.75rem;">
                <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 6px;">
                <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <span class="fw-semibold" style="font-size: 0.95rem;">${item.name}</span>
                        <button class="btn btn-link p-0 text-danger" style="font-size: 1rem;" onclick="removeFromCart(${item.id})" title="Remove">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center" style="gap: 0.5rem;">
                            <button class="btn btn-outline-secondary btn-sm px-1 py-0 ripple" style="font-size: 0.85rem;" onclick="updateQuantity(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
                            <span class="mx-1" style="font-size: 0.9rem;">${item.quantity}</span>
                            <button class="btn btn-outline-secondary btn-sm px-1 py-0 ripple" style="font-size: 0.85rem;" onclick="updateQuantity(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
                        </div>
                        <span class="text-primary fw-bold" style="font-size: 0.95rem;">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateCartSummary();
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    // Update summary elements
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

    // Update cart count and total in header
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById('cartCount');
    const cartTotalEl = document.getElementById('cartTotal');

    if (cartCountEl) cartCountEl.textContent = cartCount;
    if (cartTotalEl) cartTotalEl.textContent = `$${total.toFixed(2)}`;

    // Enable/disable checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
}


// Open Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductDescription').textContent = product.description;
    document.getElementById('modalCategory').textContent = product.category;
    document.getElementById('modalStock').textContent = `${product.stock} available`;
    document.getElementById('modalRating').textContent = `${product.rating} / 5.0`;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalQuantity').value = 1;
    document.getElementById('addToCartModal').dataset.productId = productId;

    const badge = document.getElementById('modalBadge');
    if (product.badge) {
        badge.textContent = product.badge;
        badge.className = `product-badge ${product.badge}`;
        badge.style.display = 'inline-block';
    } else {
        badge.style.display = 'none';
    }

    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

// Open Checkout Modal
function openCheckoutModal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    // Reset modal coupon
    modalAppliedCoupon = null;

    // Populate modal with current values
    document.getElementById('modalSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('modalTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;

    // Reset modal fields
    document.getElementById('modalCouponCode').value = '';
    document.getElementById('modalCouponCode').disabled = false;
    document.getElementById('modalApplyCoupon').disabled = false;
    document.getElementById('modalSpecialDiscount').value = '';
    document.getElementById('amountReceived').value = '';
    document.getElementById('changeDisplay').classList.add('d-none');
    document.getElementById('dueDisplay').classList.add('d-none');
    document.getElementById('discountAppliedAlert').classList.add('d-none');
    document.getElementById('modalCouponSuccess').classList.add('d-none');
    document.getElementById('modalCouponError').classList.add('d-none');

    const modal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    modal.show();
}

// Calculate Change in Modal
function calculateChange() {
    const total = parseFloat(document.getElementById('checkoutTotal').textContent.replace('$', ''));
    const received = parseFloat(document.getElementById('amountReceived').value) || 0;
    const change = received - total;

    const changeDisplay = document.getElementById('changeDisplay');
    const dueDisplay = document.getElementById('dueDisplay');
    const changeAmount = document.getElementById('changeAmount');
    const dueAmount = document.getElementById('dueAmount');

    if (received > 0) {
        if (received >= total) {
            // Show change
            changeDisplay.classList.remove('d-none');
            dueDisplay.classList.add('d-none');
            changeAmount.textContent = `$${change.toFixed(2)}`;
        } else {
            // Show due amount
            dueDisplay.classList.remove('d-none');
            changeDisplay.classList.add('d-none');
            dueAmount.textContent = `$${Math.abs(change).toFixed(2)}`;
        }
    } else {
        changeDisplay.classList.add('d-none');
        dueDisplay.classList.add('d-none');
    }
}

// Complete Payment
function completePayment() {
    const total = parseFloat(document.getElementById('checkoutTotal').textContent.replace('$', ''));
    const received = parseFloat(document.getElementById('amountReceived').value) || 0;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (paymentMethod !== 'cash' || received >= total) {
        // Show success toast
        showToast(`Payment successful! Method: ${paymentMethod}`, 'success', 3000);

        // Clear cart
        cart = [];
        resetDiscounts();
        renderCart();

        // Close modal
        bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
    } else {
        showToast('Insufficient amount received!', 'error', 3000);
    }
}



// Reset discounts and coupon
function resetDiscounts() {
    // Nothing to reset in main view anymore - all in modal
}

// Initialize cart on load
updateCartSummary();

// Toast Notification System
function createToastContainer() {
    if (!document.querySelector('.toast-container')) {
        const container = document.createElement('div');
        container.className = 'toast-container';
        container.id = 'toastContainer';
        document.body.appendChild(container);
    }
}

function showToast(message, type = 'success', duration = 3000) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `pos-toast ${type}`;

    const iconMap = {
        success: 'fa-circle-check',
        error: 'fa-circle-xmark',
        warning: 'fa-circle-exclamation',
        info: 'fa-circle-info'
    };

    toast.innerHTML = `
        <div class="d-flex align-items-center p-3">
            <i class="fa-solid ${iconMap[type]} fs-4 me-3"></i>
            <div class="flex-grow-1">
                <div class="fw-semibold">${message}</div>
            </div>
            <button class="btn-close ms-3" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;

    container.appendChild(toast);

    // Add sound effect
    playSound(type);

    // Auto remove after duration
    setTimeout(() => {
        toast.style.animation = 'slideOutToast 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Sound Effects
const sounds = {
    success: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBzGH0fPTgjMGHm7A7+OZSA0PVqzn77BdGAc+ltry0H0pBSh+zPLaizsIGGS57OihURALTKXh8bllHAU2j9fzyn0tBSh8yvDejToIFmm+7eWcTwwOUqvj8bVoHgc5k9jzxXUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/',
    error: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBzGH0fPTgjMGHm7A7+OZSA0PVqzn77BdGAc+ltry0H0pBSh+zPLaizsIGGS57OihURALTKXh8bllHAU2j9fzyn0tBSh8yvDejToIFmm+7eWcTwwOUqvj8bVoHgc5k9jzxXUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/7uGeUQ0MVqvh8bJsIAU7ldjzxnUsBS+Dz/HakjwIF2u/',
    add: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgA'
};

function playSound(type) {
    try {
        const audio = new Audio(sounds[type] || sounds.success);
        audio.volume = 0.3;
        audio.play().catch(() => {}); // Ignore if autoplay is blocked
    } catch (e) {
        // Sound not supported, silently fail
    }
}


// Keyboard Shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + F: Focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            document.getElementById('posSearch').focus();
        }

        // Ctrl/Cmd + K: Clear cart
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const clearBtn = document.getElementById('clearCartBtn');
            if (clearBtn) clearBtn.click();
        }

        // Ctrl/Cmd + Enter: Checkout
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            if (cart.length > 0) {
                document.getElementById('checkoutBtn').click();
            }
        }

        // Escape: Clear search or close modals
        if (e.key === 'Escape') {
            const search = document.getElementById('posSearch');
            if (search.value) {
                search.value = '';
                renderProducts('all', 'all', '');
            }
        }
    });

    // Show keyboard shortcuts hint
    console.log('%c⌨️ Keyboard Shortcuts:', 'font-weight: bold; font-size: 14px; color: #6366f1;');
    console.log('Ctrl/Cmd + F: Focus search');
    console.log('Ctrl/Cmd + K: Clear cart');
    console.log('Ctrl/Cmd + Enter: Checkout');
    console.log('Escape: Clear search');
}

// Loading State Management
function showLoadingState() {
    const productsGrid = document.getElementById('productsGrid');
    const skeletons = Array(8).fill(0).map(() => `
        <div class="col">
            <div class="card h-100">
                <div class="skeleton skeleton-card"></div>
            </div>
        </div>
    `).join('');
    productsGrid.innerHTML = skeletons;
}


// Add ripple effect to buttons
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn-primary, .btn-outline-primary')) {
        const btn = e.target;
        if (!btn.classList.contains('ripple')) {
            btn.classList.add('ripple');
        }
    }
});


// Modal Quick Payment Functions
function modalQuickPayAmount(amount) {
    const receivedInput = document.getElementById('amountReceived');
    const currentAmount = parseFloat(receivedInput.value) || 0;
    receivedInput.value = (currentAmount + amount).toFixed(2);
    calculateChange();

    // Visual feedback
    receivedInput.classList.add('pulse-animation');
    setTimeout(() => receivedInput.classList.remove('pulse-animation'), 500);
}

function modalQuickPayExact() {
    const total = parseFloat(document.getElementById('checkoutTotal').textContent.replace('$', ''));
    const receivedInput = document.getElementById('amountReceived');
    receivedInput.value = total.toFixed(2);
    calculateChange();

    // Visual feedback
    receivedInput.classList.add('pulse-animation');
    setTimeout(() => receivedInput.classList.remove('pulse-animation'), 500);
    showToast('Exact amount set', 'success', 1500);
}

// Modal Coupon Application
let modalAppliedCoupon = null;

function applyModalCoupon() {
    const couponInput = document.getElementById('modalCouponCode');
    const couponCode = couponInput.value.trim().toUpperCase();
    const couponSuccess = document.getElementById('modalCouponSuccess');
    const couponError = document.getElementById('modalCouponError');
    const couponMessage = document.getElementById('modalCouponMessage');

    // Reset messages
    couponSuccess.classList.add('d-none');
    couponError.classList.add('d-none');

    if (!couponCode) {
        couponError.textContent = 'Please enter a coupon code';
        couponError.classList.remove('d-none');
        showToast('Please enter a coupon code', 'warning', 2000);
        return;
    }

    if (coupons[couponCode]) {
        modalAppliedCoupon = coupons[couponCode];
        couponMessage.textContent = `${modalAppliedCoupon.description}`;
        couponSuccess.classList.remove('d-none');
        couponInput.disabled = true;
        document.getElementById('modalApplyCoupon').disabled = true;
        updateModalTotal();
        showToast(`Coupon applied: ${modalAppliedCoupon.description}`, 'success', 3000);
    } else {
        couponError.textContent = 'Invalid coupon code';
        couponError.classList.remove('d-none');
        showToast('Invalid coupon code', 'error', 2000);
    }
}

// Update Modal Total with Discounts
function updateModalTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    let totalDiscount = 0;

    // Apply coupon discount
    if (modalAppliedCoupon) {
        if (modalAppliedCoupon.type === 'percentage') {
            totalDiscount += (subtotal * modalAppliedCoupon.discount / 100);
        } else if (modalAppliedCoupon.type === 'fixed') {
            totalDiscount += modalAppliedCoupon.discount;
        }
    }

    // Apply special discount
    const specialDiscountPercent = parseFloat(document.getElementById('modalSpecialDiscount').value) || 0;
    if (specialDiscountPercent > 0) {
        totalDiscount += (subtotal * specialDiscountPercent / 100);
    }

    const newTotal = subtotal + tax - totalDiscount;

    // Update the checkout total
    document.getElementById('checkoutTotal').textContent = `$${newTotal.toFixed(2)}`;

    // Show/hide discount applied alert
    const discountAlert = document.getElementById('discountAppliedAlert');
    if (totalDiscount > 0) {
        discountAlert.classList.remove('d-none');
        document.getElementById('discountAppliedAmount').textContent = `-$${totalDiscount.toFixed(2)}`;
        document.getElementById('newTotalAmount').textContent = `$${newTotal.toFixed(2)}`;
    } else {
        discountAlert.classList.add('d-none');
    }

    // Recalculate change if amount is entered
    calculateChange();
}


