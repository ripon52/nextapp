// Product Management JavaScript

let galleryImages = [];
let thumbnailImage = null;
let variations = [];
let variationCounter = 0;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeProductForm();
    setupImageUploadListeners();
    setupSEOListeners();
    initializeSummernote();
});

// Initialize product form
function initializeProductForm() {
    // Auto-generate URL slug from product name
    const productNameInput = document.getElementById('productName');
    const urlSlugInput = document.getElementById('urlSlug');

    if (productNameInput && urlSlugInput) {
        productNameInput.addEventListener('input', function() {
            const slug = generateSlug(this.value);
            urlSlugInput.value = slug;
            updateSEOPreview();
        });
    }
}

// Generate URL slug from text
function generateSlug(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// ============================================
// SUMMERNOTE EDITOR
// ============================================

function initializeSummernote() {
    // Initialize Summernote for Product Description
    $('#productDescription').summernote({
        placeholder: 'Enter detailed product description...',
        tabsize: 2,
        height: 300,
        toolbar: [
            ['style', ['style']],
            ['font', ['bold', 'underline', 'clear']],
            ['color', ['color']],
            ['para', ['ul', 'ol', 'paragraph']],
            ['table', ['table']],
            ['insert', ['link', 'picture', 'video']],
            ['view', ['fullscreen', 'codeview', 'help']]
        ],
        callbacks: {
            onChange: function(contents, $editable) {
                // Update SEO preview when description changes
                updateSEOPreview();
            }
        }
    });

    // Initialize Summernote for Short Description
    $('#productShortDesc').summernote({
        placeholder: 'Enter brief product summary...',
        tabsize: 2,
        height: 150,
        toolbar: [
            ['style', ['bold', 'italic', 'underline', 'clear']],
            ['para', ['ul', 'ol']],
            ['insert', ['link']],
            ['view', ['codeview']]
        ],
        callbacks: {
            onChange: function(contents, $editable) {
                // Update SEO preview when short description changes
                updateSEOPreview();
            }
        }
    });
}

// ============================================
// THUMBNAIL UPLOAD
// ============================================

function setupImageUploadListeners() {
    // Thumbnail upload
    const thumbnailArea = document.getElementById('thumbnailUploadArea');
    const thumbnailInput = document.getElementById('thumbnailInput');

    if (thumbnailArea && thumbnailInput) {
        thumbnailArea.addEventListener('click', () => thumbnailInput.click());

        // Drag and drop
        thumbnailArea.addEventListener('dragover', handleDragOver);
        thumbnailArea.addEventListener('dragleave', handleDragLeave);
        thumbnailArea.addEventListener('drop', handleThumbnailDrop);
    }

    // Gallery upload
    const galleryArea = document.getElementById('galleryUploadArea');
    const galleryInput = document.getElementById('galleryInput');

    if (galleryArea && galleryInput) {
        galleryArea.addEventListener('click', () => galleryInput.click());

        // Drag and drop
        galleryArea.addEventListener('dragover', handleDragOver);
        galleryArea.addEventListener('dragleave', handleDragLeave);
        galleryArea.addEventListener('drop', handleGalleryDrop);
    }
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
}

function handleThumbnailDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleThumbnailFile(files[0]);
    }
}

function handleGalleryDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');

    const files = Array.from(e.dataTransfer.files);
    handleGalleryFiles(files);
}

function handleThumbnailUpload(event) {
    const file = event.target.files[0];
    if (file) {
        handleThumbnailFile(file);
    }
}

function handleThumbnailFile(file) {
    // Validate file
    if (!file.type.startsWith('image/')) {
        Notify.error('Please upload an image file');
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        Notify.error('Image size must be less than 2MB');
        return;
    }

    // Read and display image
    const reader = new FileReader();
    reader.onload = function(e) {
        thumbnailImage = {
            file: file,
            url: e.target.result,
            name: file.name
        };

        displayThumbnail(e.target.result);
        Notify.success('Thumbnail uploaded successfully');
    };
    reader.readAsDataURL(file);
}

function displayThumbnail(imageUrl) {
    const preview = document.getElementById('thumbnailPreview');
    const placeholder = document.getElementById('thumbnailPlaceholder');
    const removeBtn = document.getElementById('removeThumbnail');

    if (preview && placeholder && removeBtn) {
        preview.src = imageUrl;
        preview.classList.remove('d-none');
        placeholder.classList.add('d-none');
        removeBtn.classList.remove('d-none');
    }
}

function removeThumbnail() {
    const preview = document.getElementById('thumbnailPreview');
    const placeholder = document.getElementById('thumbnailPlaceholder');
    const removeBtn = document.getElementById('removeThumbnail');
    const input = document.getElementById('thumbnailInput');

    if (preview && placeholder && removeBtn && input) {
        preview.classList.add('d-none');
        placeholder.classList.remove('d-none');
        removeBtn.classList.add('d-none');
        input.value = '';
        thumbnailImage = null;
        Notify.success('Thumbnail removed');
    }
}

// ============================================
// GALLERY UPLOAD
// ============================================

function handleGalleryUpload(event) {
    const files = Array.from(event.target.files);
    handleGalleryFiles(files);
}

function handleGalleryFiles(files) {
    // Check limit
    if (galleryImages.length + files.length > 10) {
        Notify.warning('You can upload maximum 10 images');
        return;
    }

    // Process each file
    let processed = 0;
    files.forEach((file, index) => {
        // Validate file
        if (!file.type.startsWith('image/')) {
            Notify.error(`${file.name} is not an image file`);
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            Notify.error(`${file.name} is larger than 2MB`);
            return;
        }

        // Read file
        const reader = new FileReader();
        reader.onload = function(e) {
            galleryImages.push({
                file: file,
                url: e.target.result,
                name: file.name,
                order: galleryImages.length + 1
            });

            processed++;
            if (processed === files.length) {
                updateGalleryPreview();
                Notify.success(`${processed} image(s) uploaded successfully`);
            }
        };
        reader.readAsDataURL(file);
    });
}

function updateGalleryPreview() {
    const preview = document.getElementById('galleryPreview');
    if (!preview) return;

    preview.innerHTML = '';

    galleryImages.forEach((image, index) => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `
            <img src="${image.url}" alt="${image.name}">
            <div class="gallery-item-order">${index + 1}</div>
            <button type="button" class="btn-remove-image" onclick="removeGalleryImage(${index})">
                <i class="fa-solid fa-times"></i>
            </button>
        `;
        preview.appendChild(div);
    });
}

function removeGalleryImage(index) {
    galleryImages.splice(index, 1);
    updateGalleryPreview();
    Notify.success('Image removed');
}

// ============================================
// PRODUCT VARIATIONS
// ============================================

function addVariation() {
    variationCounter++;
    const variation = {
        id: variationCounter,
        name: `Variation ${variationCounter}`,
        sku: '',
        price: '',
        stock: '',
        attributes: [],
        image: null
    };

    variations.push(variation);
    renderVariations();
    Notify.success('Variation added');
}

function renderVariations() {
    const container = document.getElementById('variationsContainer');
    if (!container) return;

    if (variations.length === 0) {
        container.innerHTML = `
            <div class="text-center text-muted py-4">
                <i class="fa-solid fa-cube fa-2x mb-2 opacity-50"></i>
                <p>No variations added yet. Click "Add Variation" to create product variants.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';

    variations.forEach((variation, index) => {
        const div = document.createElement('div');
        div.className = 'variation-item';
        div.innerHTML = `
            <div class="variation-header">
                <div class="variation-title">${variation.name}</div>
                <div class="variation-actions">
                    <button type="button" class="btn-variation-action" onclick="duplicateVariation(${index})" title="Duplicate">
                        <i class="fa-solid fa-copy"></i>
                    </button>
                    <button type="button" class="btn-variation-action btn-variation-remove" onclick="removeVariation(${index})" title="Remove">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="variation-content">
                <div>
                    <label class="form-label">Variation Name</label>
                    <input type="text" class="form-control form-control-sm" value="${variation.name}" onchange="updateVariationName(${index}, this.value)" placeholder="e.g., Small / Red">
                </div>
                <div>
                    <label class="form-label">SKU</label>
                    <input type="text" class="form-control form-control-sm" value="${variation.sku}" onchange="updateVariationField(${index}, 'sku', this.value)" placeholder="Variation SKU">
                </div>
                <div>
                    <label class="form-label">Price</label>
                    <div class="input-group input-group-sm">
                        <span class="input-group-text">$</span>
                        <input type="number" class="form-control" value="${variation.price}" onchange="updateVariationField(${index}, 'price', this.value)" placeholder="0.00" step="0.01">
                    </div>
                </div>
                <div>
                    <label class="form-label">Stock</label>
                    <input type="number" class="form-control form-control-sm" value="${variation.stock}" onchange="updateVariationField(${index}, 'stock', this.value)" placeholder="0" min="0">
                </div>
            </div>
            <div class="mt-3">
                <label class="form-label">Attributes (e.g., Size: Large, Color: Blue)</label>
                <input type="text" class="form-control form-control-sm" placeholder="Enter attributes separated by commas" onchange="updateVariationAttributes(${index}, this.value)">
                <div class="variation-attributes" id="variationAttributes${index}"></div>
            </div>
            <div class="mt-3">
                <label class="form-label">Variation Image</label>
                <div class="variation-image-upload" id="variationImageUpload${index}">
                    ${variation.image ? `
                        <div class="variation-image-preview">
                            <img src="${variation.image.url}" alt="${variation.name}">
                            <button type="button" class="btn-remove-variation-image" onclick="removeVariationImage(${index})">
                                <i class="fa-solid fa-times"></i>
                            </button>
                        </div>
                    ` : `
                        <div class="variation-image-placeholder" onclick="triggerVariationImageUpload(${index})">
                            <i class="fa-solid fa-image"></i>
                            <p class="mb-0">Click to upload image</p>
                            <small class="text-muted">Recommended: 400x400px</small>
                        </div>
                    `}
                    <input type="file" class="d-none" id="variationImageInput${index}" accept="image/*" onchange="handleVariationImageUpload(${index}, event)">
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function updateVariationName(index, value) {
    variations[index].name = value;
}

function updateVariationField(index, field, value) {
    variations[index][field] = value;
}

function updateVariationAttributes(index, value) {
    const attributes = value.split(',').map(attr => attr.trim()).filter(attr => attr);
    variations[index].attributes = attributes;

    // Display attributes
    const container = document.getElementById(`variationAttributes${index}`);
    if (container) {
        container.innerHTML = attributes.map(attr =>
            `<span class="attribute-badge">${attr}</span>`
        ).join('');
    }
}

function duplicateVariation(index) {
    const original = variations[index];
    variationCounter++;

    const duplicate = {
        id: variationCounter,
        name: `${original.name} (Copy)`,
        sku: '',
        price: original.price,
        stock: original.stock,
        attributes: [...original.attributes],
        image: null
    };

    variations.push(duplicate);
    renderVariations();
    Notify.success('Variation duplicated');
}

function removeVariation(index) {
    Alert.confirm(
        'Remove Variation?',
        'Are you sure you want to remove this variation?',
        () => {
            variations.splice(index, 1);
            renderVariations();
            Notify.success('Variation removed');
        }
    );
}

// Trigger variation image upload
function triggerVariationImageUpload(index) {
    const input = document.getElementById(`variationImageInput${index}`);
    if (input) {
        input.click();
    }
}

// Handle variation image upload
function handleVariationImageUpload(index, event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file
    if (!file.type.startsWith('image/')) {
        Notify.error('Please upload an image file');
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        Notify.error('Image size must be less than 2MB');
        return;
    }

    // Read and display image
    const reader = new FileReader();
    reader.onload = function(e) {
        variations[index].image = {
            file: file,
            url: e.target.result,
            name: file.name
        };

        renderVariations();
        Notify.success('Variation image uploaded');
    };
    reader.readAsDataURL(file);
}

// Remove variation image
function removeVariationImage(index) {
    variations[index].image = null;
    const input = document.getElementById(`variationImageInput${index}`);
    if (input) {
        input.value = '';
    }
    renderVariations();
    Notify.success('Variation image removed');
}

// ============================================
// SEO MANAGEMENT
// ============================================

function setupSEOListeners() {
    // SEO Title
    const seoTitle = document.getElementById('seoTitle');
    const seoTitleCount = document.getElementById('seoTitleCount');

    if (seoTitle && seoTitleCount) {
        seoTitle.addEventListener('input', function() {
            seoTitleCount.textContent = this.value.length;
            updateSEOPreview();
        });
    }

    // SEO Description
    const seoDescription = document.getElementById('seoDescription');
    const seoDescCount = document.getElementById('seoDescCount');

    if (seoDescription && seoDescCount) {
        seoDescription.addEventListener('input', function() {
            seoDescCount.textContent = this.value.length;
            updateSEOPreview();
        });
    }

    // URL Slug
    const urlSlug = document.getElementById('urlSlug');
    if (urlSlug) {
        urlSlug.addEventListener('input', updateSEOPreview);
    }
}

function updateSEOPreview() {
    const productName = document.getElementById('productName')?.value || 'Product Name';
    const seoTitle = document.getElementById('seoTitle')?.value;
    const seoDescription = document.getElementById('seoDescription')?.value;
    const urlSlug = document.getElementById('urlSlug')?.value || 'product-name';

    // Update preview title
    const previewTitle = document.getElementById('seoPreviewTitle');
    if (previewTitle) {
        previewTitle.textContent = seoTitle || `${productName} - Your Store`;
    }

    // Update preview URL
    const previewUrl = document.getElementById('seoPreviewUrl');
    if (previewUrl) {
        previewUrl.textContent = `yoursite.com/product/${urlSlug}`;
    }

    // Update preview description
    const previewDesc = document.getElementById('seoPreviewDesc');
    if (previewDesc) {
        // Get plain text from Summernote editor
        const shortDescText = $('#productShortDesc').summernote('isEmpty') ? '' :
                             $('#productShortDesc').summernote('code').replace(/<[^>]*>/g, '');
        const desc = seoDescription || shortDescText || 'This is how your product will appear in search engine results...';
        previewDesc.textContent = desc;
    }
}

// ============================================
// FORM SUBMISSION
// ============================================

function saveProduct(event) {
    event.preventDefault();

    // Validate thumbnail
    if (!thumbnailImage) {
        Notify.error('Please upload a product thumbnail');
        return;
    }

    // Get form data
    const productData = {
        name: document.getElementById('productName').value,
        // Get HTML content from Summernote editor
        description: $('#productDescription').summernote('code'),
        shortDescription: $('#productShortDesc').summernote('code'),
        regularPrice: document.getElementById('regularPrice').value,
        salePrice: document.getElementById('salePrice').value,
        sku: document.getElementById('productSKU').value,
        stockQuantity: document.getElementById('stockQuantity').value,
        stockStatus: document.getElementById('stockStatus').value,
        status: document.getElementById('productStatus').value,
        visibility: document.getElementById('productVisibility').value,
        featured: document.getElementById('featuredProduct').checked,
        thumbnail: thumbnailImage,
        gallery: galleryImages,
        variations: variations,
        seo: {
            title: document.getElementById('seoTitle').value,
            description: document.getElementById('seoDescription').value,
            keywords: document.getElementById('seoKeywords').value,
            slug: document.getElementById('urlSlug').value
        }
    };

    // Show loading
    Alert.loading('Publishing product...');

    // Simulate API call
    setTimeout(() => {
        Alert.close();
        Alert.success(
            'Product Published!',
            'Your product has been published successfully',
            () => {
                window.location.href = 'products.html';
            }
        );
    }, 2000);
}

function saveDraft() {
    Alert.loading('Saving draft...');

    setTimeout(() => {
        Alert.close();
        Notify.success('Product saved as draft');
    }, 1000);
}

function discardProduct() {
    Alert.confirm(
        'Discard Product?',
        'Are you sure you want to discard this product? All changes will be lost.',
        () => {
            window.location.href = 'products.html';
        }
    );
}
