// Products data with images - Initial products as per requirements
let products = [
    { id: 1, name: "Rice", price: 60, unit: "per kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300" },
    { id: 2, name: "Dal", price: 120, unit: "per kg", image: "https://images.unsplash.com/photo-1604937455095-ef2fe3d46fcd?w=300" },
    { id: 3, name: "Sugar", price: 50, unit: "per kg", image: "https://images.unsplash.com/photo-1580651315530-69bc8ab952e2?w=300" },
    { id: 4, name: "Soap", price: 25, unit: "per piece", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300" },
    { id: 5, name: "Detergent Powder", price: 150, unit: "per kg", image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300" },
    { id: 6, name: "Shampoo", price: 180, unit: "per bottle", image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=300" },
    { id: 7, name: "Dairy Milk Chocolate", price: 100, unit: "per bar", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=300" },
    { id: 8, name: "Munch", price: 15, unit: "per piece", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=300" },
    { id: 9, name: "Perk", price: 20, unit: "per piece", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=300" },
    { id: 10, name: "Crispello", price: 25, unit: "per piece", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=300" },
    { id: 11, name: "Lays", price: 20, unit: "per packet", image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=300" },
    { id: 12, name: "Bingo", price: 20, unit: "per packet", image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=300" }
];

// Cart data
let cart = [];
let nextProductId = 13;
let sales = []; // Store sales transactions

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadCart();
    renderProducts();
    updateCartDisplay();
    renderMenuManagement();
    initializeSalesReport();
});

// Load products from localStorage
function loadProducts() {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
        // Update nextProductId
        if (products.length > 0) {
            nextProductId = Math.max(...products.map(p => p.id)) + 1;
        }
    } else {
        saveProducts();
    }
}

// Save products to localStorage
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

// Render products
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        const imageUrl = product.image || 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(product.name);
        productCard.innerHTML = `
            <div class="product-image-container">
                <img src="${imageUrl}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}'" />
            </div>
            <div class="product-name">${product.name}</div>
            <div class="product-price">₹${product.price}</div>
            <div class="product-unit">${product.unit}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id}, event)">Add to Cart</button>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Add to cart
function addToCart(productId, event) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            unit: product.unit,
            quantity: 1,
            image: product.image
        });
    }

    saveCart();
    updateCartDisplay();
    
    // Show visual feedback
    if (event && event.target) {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = 'Added!';
        btn.style.background = '#27ae60';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 1000);
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartDisplay();
    }
}

// Clear cart
function clearCart() {
    if (cart.length === 0) {
        alert('Cart is already empty!');
        return;
    }
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        saveCart();
        updateCartDisplay();
    }
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartFooter = document.getElementById('cart-footer');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartFooter.style.display = 'none';
    } else {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            const itemTotal = item.price * item.quantity;
            const imageUrl = item.image || 'https://via.placeholder.com/80x80?text=' + encodeURIComponent(item.name);
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${imageUrl}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80?text=${encodeURIComponent(item.name)}'" />
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price} ${item.unit}</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <div class="cart-item-total">₹${itemTotal.toFixed(2)}</div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
        cartFooter.style.display = 'flex';

        // Update total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Show payment modal
function showPaymentModal() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const modal = document.getElementById('payment-modal');
    const billContent = document.getElementById('bill-content');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const billNumber = 'BILL-' + Date.now();
    const date = new Date().toLocaleString('en-IN');

    let billHTML = `
        <div class="bill-header">
            <h3>Nadar Provision Shop</h3>
            <p>Bill No: ${billNumber}</p>
            <p>Date: ${date}</p>
        </div>
        <div class="bill-items">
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
    `;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        billHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price.toFixed(2)}</td>
                <td>₹${itemTotal.toFixed(2)}</td>
            </tr>
        `;
    });

    billHTML += `
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="3"><strong>Total Amount:</strong></td>
                        <td><strong>₹${total.toFixed(2)}</strong></td>
                    </tr>
                </tfoot>
            </table>
        </div>
        <div class="bill-footer">
            <p>Thank you for your purchase!</p>
        </div>
    `;

    billContent.innerHTML = billHTML;

    // Generate QR Code
    const qrContainer = document.getElementById('qr-code-container');
    qrContainer.innerHTML = '';
    const qrData = `Bill No: ${billNumber}\nDate: ${date}\nTotal: ₹${total.toFixed(2)}\nShop: Nadar Provision Shop`;
    
    try {
        const canvas = document.createElement('canvas');
        qrContainer.appendChild(canvas);
        
        if (typeof QRCode !== 'undefined' && QRCode.toCanvas) {
            QRCode.toCanvas(canvas, qrData, {
                width: 200,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                }
            }, function (error) {
                if (error) {
                    console.error('QR Code error:', error);
                    qrContainer.innerHTML = '<p style="padding: 20px;">Payment Info:<br>' + qrData.replace(/\n/g, '<br>') + '</p>';
                }
            });
        } else {
            // Fallback if QRCode library not loaded
            qrContainer.innerHTML = '<div style="padding: 20px; background: #f9f9f9; border-radius: 8px;"><strong>Payment Details:</strong><br>' + qrData.replace(/\n/g, '<br>') + '</div>';
        }
    } catch (error) {
        console.error('QR Code error:', error);
        qrContainer.innerHTML = '<div style="padding: 20px; background: #f9f9f9; border-radius: 8px;"><strong>Payment Details:</strong><br>' + qrData.replace(/\n/g, '<br>') + '</div>';
    }

    modal.style.display = 'block';
}

// Close payment modal
function closePaymentModal() {
    document.getElementById('payment-modal').style.display = 'none';
}

// Print bill from cart (direct print without opening modal)
function printBillFromCart() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const billNumber = 'BILL-' + Date.now();
    const date = new Date().toLocaleString('en-IN');

    let billHTML = `
        <div class="bill-header">
            <h3>Nadar Provision Shop</h3>
            <p>Bill No: ${billNumber}</p>
            <p>Date: ${date}</p>
        </div>
        <div class="bill-items">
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
    `;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        billHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price.toFixed(2)}</td>
                <td>₹${itemTotal.toFixed(2)}</td>
            </tr>
        `;
    });

    billHTML += `
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="3"><strong>Total Amount:</strong></td>
                        <td><strong>₹${total.toFixed(2)}</strong></td>
                    </tr>
                </tfoot>
            </table>
        </div>
        <div class="bill-footer">
            <p>Thank you for your purchase!</p>
        </div>
    `;

    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(`
        <html>
            <head>
                <title>Print Bill - ${billNumber}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .bill-header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #667eea; padding-bottom: 15px; }
                    .bill-header h3 { margin: 0; font-size: 24px; color: #667eea; }
                    .bill-header p { margin: 5px 0; color: #666; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                    th { background-color: #667eea; color: white; font-weight: 600; }
                    tfoot td { font-weight: bold; border-top: 2px solid #667eea; padding-top: 15px; font-size: 18px; }
                    .bill-footer { text-align: center; margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; color: #666; }
                    @media print {
                        button { display: none; }
                        body { padding: 10px; }
                    }
                </style>
            </head>
            <body>
                ${billHTML}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Print bill from payment modal
function printBill() {
    const billContent = document.getElementById('bill-content').innerHTML;
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(`
        <html>
            <head>
                <title>Print Bill</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .bill-header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #667eea; padding-bottom: 15px; }
                    .bill-header h3 { margin: 0; font-size: 24px; color: #667eea; }
                    .bill-header p { margin: 5px 0; color: #666; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                    th { background-color: #667eea; color: white; font-weight: 600; }
                    tfoot td { font-weight: bold; border-top: 2px solid #667eea; padding-top: 15px; font-size: 18px; }
                    .bill-footer { text-align: center; margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; color: #666; }
                    @media print {
                        button { display: none; }
                        body { padding: 10px; }
                    }
                </style>
            </head>
            <body>
                ${billContent}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Confirm payment
function confirmPayment() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const transaction = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...cart],
        total: total,
        billNumber: 'BILL-' + Date.now()
    };

    // Save transaction
    sales.push(transaction);
    saveSales();

    alert('Payment confirmed! Thank you for your purchase.');
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartDisplay();
    closePaymentModal();
}

// Save sales to localStorage
function saveSales() {
    localStorage.setItem('sales', JSON.stringify(sales));
}

// Load sales from localStorage
function loadSales() {
    const savedSales = localStorage.getItem('sales');
    if (savedSales) {
        sales = JSON.parse(savedSales);
    }
}

// Menu Management Functions
function renderMenuManagement() {
    loadSales();
    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';

    products.forEach(product => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        const imageUrl = product.image || 'https://via.placeholder.com/150x150?text=' + encodeURIComponent(product.name);
        menuItem.innerHTML = `
            <div class="menu-item-image">
                <img src="${imageUrl}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/150x150?text=${encodeURIComponent(product.name)}'" />
            </div>
            <div class="menu-item-info">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <p>Unit: ${product.unit}</p>
            </div>
            <div class="menu-item-actions">
                <button class="btn btn-small btn-primary" onclick="editProduct(${product.id})">Edit</button>
                <button class="btn btn-small btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
}

function showAddProductModal() {
    document.getElementById('modal-title').textContent = 'Add Product';
    document.getElementById('product-form').reset();
    document.getElementById('product-id').value = '';
    document.getElementById('product-modal').style.display = 'block';
}

function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('modal-title').textContent = 'Edit Product';
    document.getElementById('product-id').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-unit').value = product.unit;
    document.getElementById('product-image').value = product.image || '';
    document.getElementById('product-modal').style.display = 'block';
}

function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    products = products.filter(p => p.id !== productId);
    saveProducts();
    renderProducts();
    renderMenuManagement();
}

function saveProduct(event) {
    event.preventDefault();
    
    const id = document.getElementById('product-id').value;
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const unit = document.getElementById('product-unit').value;
    const image = document.getElementById('product-image').value;

    if (id) {
        // Update existing product
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products[index] = { ...products[index], name, price, unit, image };
        }
    } else {
        // Add new product
        products.push({
            id: nextProductId++,
            name,
            price,
            unit,
            image
        });
    }

    saveProducts();
    renderProducts();
    renderMenuManagement();
    closeProductModal();
}

// Sales Report Functions
function initializeSalesReport() {
    loadSales();
    
    const monthSelect = document.getElementById('report-month');
    const currentDate = new Date();
    
    // Generate options for last 12 months
    for (let i = 0; i < 12; i++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
        const monthYear = date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long' });
        const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        
        const option = document.createElement('option');
        option.value = value;
        option.textContent = monthYear;
        if (i === 0) option.selected = true;
        monthSelect.appendChild(option);
    }
    
    loadSalesReport();
}

function loadSalesReport() {
    loadSales();
    const monthValue = document.getElementById('report-month').value;
    
    if (!monthValue) {
        document.getElementById('sales-report-content').innerHTML = '<p class="empty-report">Select a month to view sales report</p>';
        return;
    }

    const [year, month] = monthValue.split('-').map(Number);
    const monthSales = sales.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate.getFullYear() === year && saleDate.getMonth() + 1 === month;
    });

    if (monthSales.length === 0) {
        document.getElementById('sales-report-content').innerHTML = '<p class="empty-report">No sales found for this month</p>';
        return;
    }

    const totalSales = monthSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalTransactions = monthSales.length;
    const avgOrderValue = totalSales / totalTransactions;

    let reportHTML = `
        <div class="report-summary">
            <div class="summary-card">
                <h3>Total Sales</h3>
                <p class="summary-value">₹${totalSales.toFixed(2)}</p>
            </div>
            <div class="summary-card">
                <h3>Total Transactions</h3>
                <p class="summary-value">${totalTransactions}</p>
            </div>
            <div class="summary-card">
                <h3>Average Order Value</h3>
                <p class="summary-value">₹${avgOrderValue.toFixed(2)}</p>
            </div>
        </div>
        <div class="report-table-container">
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Bill No</th>
                        <th>Date</th>
                        <th>Items</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
    `;

    monthSales.forEach(sale => {
        const date = new Date(sale.date).toLocaleDateString('en-IN');
        const itemsCount = sale.items.reduce((sum, item) => sum + item.quantity, 0);
        reportHTML += `
            <tr>
                <td>${sale.billNumber}</td>
                <td>${date}</td>
                <td>${itemsCount}</td>
                <td>₹${sale.total.toFixed(2)}</td>
            </tr>
        `;
    });

    reportHTML += `
                </tbody>
            </table>
        </div>
    `;

    document.getElementById('sales-report-content').innerHTML = reportHTML;
}

// Close modals when clicking outside
window.onclick = function(event) {
    const paymentModal = document.getElementById('payment-modal');
    const productModal = document.getElementById('product-modal');
    if (event.target === paymentModal) {
        paymentModal.style.display = 'none';
    }
    if (event.target === productModal) {
        productModal.style.display = 'none';
    }
}
