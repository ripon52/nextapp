// Product CRUD logic for products.html
// Handles add, edit, delete, and localStorage persistence
$(function() {
  const table = $('#productsTable').DataTable();

  // LocalStorage helpers
  function getProducts() {
    return JSON.parse(localStorage.getItem('productsData') || '[]');
  }
  function saveProducts(products) {
    localStorage.setItem('productsData', JSON.stringify(products));
  }

  // Render products from storage
  function renderProducts() {
    table.clear();
    const products = getProducts();
    products.forEach((p, idx) => {
      table.row.add([
        `<img src="${p.image}" class="rounded" alt="Product" width="40" height="40">`,
        p.name,
        p.sku,
        p.category,
        p.stock,
        p.price,
        p.status === 'active' ? '<span class="badge bg-success">Active</span>' : '<span class="badge bg-danger">Out of Stock</span>',
        `<button class="btn btn-sm btn-primary edit-product" data-idx="${idx}"><i class="fa fa-edit"></i></button> ` +
        `<button class="btn btn-sm btn-danger delete-product" data-idx="${idx}"><i class="fa fa-trash"></i></button>`
      ]);
    });
    table.draw();
  }

  // Modal helpers
  function resetModal() {
    $('#productForm')[0].reset();
    $('#productIdx').val('');
    $('#productImagePreview').attr('src', 'https://via.placeholder.com/40');
  }
  function fillModal(product, idx) {
    $('#productName').val(product.name);
    $('#productSKU').val(product.sku);
    $('#productCategory').val(product.category);
    $('#productStock').val(product.stock);
    $('#productPrice').val(product.price);
    $('#productStatus').val(product.status);
    $('#productIdx').val(idx);
    $('#productImagePreview').attr('src', product.image);
  }

  // Add Product button
  $('#addProductBtn').on('click', function() {
    resetModal();
    $('#productModalLabel').text('Add Product');
    $('#productModal').modal('show');
  });

  // Image preview
  $('#productImage').on('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        $('#productImagePreview').attr('src', ev.target.result);
      };
      reader.readAsDataURL(file);
    }
  });

  // Save Product
  $('#saveProductBtn').on('click', function() {
    const idx = $('#productIdx').val();
    const name = $('#productName').val().trim();
    const sku = $('#productSKU').val().trim();
    const category = $('#productCategory').val().trim();
    const stock = $('#productStock').val().trim();
    const price = $('#productPrice').val().trim();
    const status = $('#productStatus').val();
    const image = $('#productImagePreview').attr('src');
    if (!name || !sku) {
      alert('Name and SKU are required.');
      return;
    }
    let products = getProducts();
    const product = { name, sku, category, stock, price, status, image };
    if (idx === '') {
      products.push(product);
    } else {
      products[idx] = product;
    }
    saveProducts(products);
    $('#productModal').modal('hide');
    renderProducts();
  });

  // Edit Product
  $('#productsTable tbody').on('click', '.edit-product', function() {
    const idx = $(this).data('idx');
    const products = getProducts();
    fillModal(products[idx], idx);
    $('#productModalLabel').text('Edit Product');
    $('#productModal').modal('show');
  });

  // Delete Product
  $('#productsTable tbody').on('click', '.delete-product', function() {
    if (!confirm('Delete this product?')) return;
    const idx = $(this).data('idx');
    let products = getProducts();
    products.splice(idx, 1);
    saveProducts(products);
    renderProducts();
  });

  // On modal close, reset form
  $('#productModal').on('hidden.bs.modal', resetModal);

  // Initial load: if no products in storage, load sample
  if (!getProducts().length) {
    saveProducts([
      { name: 'Wireless Mouse', sku: 'WM-1001', category: 'Accessories', stock: 120, price: '$19.99', status: 'active', image: 'https://via.placeholder.com/40' },
      { name: 'Bluetooth Speaker', sku: 'BS-2002', category: 'Audio', stock: 45, price: '$49.00', status: 'active', image: 'https://via.placeholder.com/40' },
      { name: 'Smart Watch', sku: 'SW-3003', category: 'Wearables', stock: 0, price: '$99.99', status: 'out', image: 'https://via.placeholder.com/40' }
    ]);
  }
  renderProducts();
});
