// Shopping cart array
let cart = [];
let allProducts = []; // Store all products for filtering
let currentCategory = 'all'; // Track current category

// Load products when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded, fetching menu items...');
    loadProducts();
    setupCategoryTabs();
    setupOrderTypeHandlers();
    setupBuffetHandlers();
});

// Function to load products from server
async function loadProducts() {
    try {
        console.log('Fetching menu items from /api/products...');
        const response = await fetch('/api/products');
        console.log('Response status:', response.status);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const products = await response.json();
        console.log('Menu items received:', products);
        
        if (products && products.length > 0) {
            allProducts = products; // Store all products
            displayProducts(products);
            populateProductSelect(products);
        } else {
            console.log('No menu items received');
        }
    } catch (error) {
        console.error('Error loading menu items:', error);
    }
}

// Display products in grid
function displayProducts(products) {
    const container = document.getElementById('products-container');
    if (!container) {
        console.error('Products container not found!');
        return;
    }

    console.log('Displaying menu items:', products.length);
    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1;">No items found in this category.</p>';
        return;
    }

    // If showing all items, group by category
    if (currentCategory === 'all') {
        displayProductsByCategory(products);
    } else {
        // Display filtered products
        displayProductList(products);
    }
}

// Display products grouped by category (for "All Items" view)
function displayProductsByCategory(products) {
    const container = document.getElementById('products-container');
    const categories = ['APP', 'CURRY', 'BIRYANI', 'TANDOOR', 'DESS', 'BEV'];

    categories.forEach(categoryId => {
        const categoryProducts = products.filter(product => product.ID.includes(categoryId));

        if (categoryProducts.length > 0) {
            const categoryInfo = getCategoryInfo(categoryId);

            // Add category header
            const categoryHeader = document.createElement('div');
            categoryHeader.className = 'category-header';
            categoryHeader.innerHTML = `<h2>${categoryInfo.icon} ${categoryInfo.name}</h2>`;
            container.appendChild(categoryHeader);

            // Add products for this category
            categoryProducts.forEach(product => {
                container.appendChild(createProductCard(product));
            });
        }
    });
}

// Display a list of products (for filtered category view)
function displayProductList(products) {
    const container = document.getElementById('products-container');

    products.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

// Create a product card element
function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';

    // Handle both numeric and string costs
    const cost = typeof product.Cost === 'string' ? parseFloat(product.Cost) : product.Cost;

    // Determine category icon based on ID prefix
    let categoryIcon = '🍽️';
    if (product.ID.includes('APP')) categoryIcon = '🥟';
    else if (product.ID.includes('CURRY')) categoryIcon = '🍛';
    else if (product.ID.includes('BIRYANI')) categoryIcon = '🍚';
    else if (product.ID.includes('TANDOOR')) categoryIcon = '🍖';
    else if (product.ID.includes('DESS')) categoryIcon = '🍰';
    else if (product.ID.includes('BEV')) categoryIcon = '🥤';

    productCard.innerHTML = `
        <h3>${categoryIcon} ${product.Name}</h3>
        <p class="product-id">Item #${product.ID}</p>
        <p class="product-description">${product.Description}</p>
        <p class="product-price">$${cost.toFixed(2)}</p>
    `;

    return productCard;
}

// Populate product select dropdown
function populateProductSelect(products) {
    const select = document.getElementById('product-select');
    select.innerHTML = '<option value="">-- Choose a Dish or Buffet --</option>';
    
    products.forEach(product => {
        const option = document.createElement('option');
        option.value = product.ID;
        // Convert Cost to number if it's a string
        const cost = typeof product.Cost === 'string' ? parseFloat(product.Cost) : product.Cost;
        option.textContent = `${product.Name} - ${cost.toFixed(2)}`;
        option.dataset.name = product.Name;
        option.dataset.cost = cost;
        select.appendChild(option);
    });
}

// This function is now handled by the new addToCart() function above

// Update cart display
function updateCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalDiv = document.getElementById('cart-total');
    const orderActions = document.getElementById('order-actions');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; color: #666;">Your order is empty</p>';
        cartTotalDiv.innerHTML = '';
        orderActions.style.display = 'none';
        return;
    }
    
    // Display cart items
    cartItemsDiv.innerHTML = '';
    let subtotal = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.cost * item.quantity;
        subtotal += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        // Different display for buffet vs regular items
        if (item.isBuffet) {
            cartItem.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="flex: 1;">
                        <strong style="color: #8B4513; font-size: 1.1rem;">🍽️ ${item.name}</strong><br>
                        <span style="color: #666;">${item.people} ${item.people === 1 ? 'person' : 'people'} × $17.95 = ${itemTotal.toFixed(2)}</span>
                        ${item.instructions ? `<br><em style="color: #D2691E;">${item.instructions}</em>` : ''}
                    </div>
                    <button onclick="removeFromCart(${index})" style="background: #ff4444; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer;">Remove</button>
                </div>
            `;
        } else {
            cartItem.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="flex: 1;">
                        <strong style="color: #8B4513; font-size: 1.1rem;">${item.name}</strong> (#${item.id})<br>
                        <span style="color: #666;">Quantity: ${item.quantity} × ${item.cost.toFixed(2)} = ${itemTotal.toFixed(2)}</span>
                        ${item.instructions ? `<br><em style="color: #D2691E;">Note: ${item.instructions}</em>` : ''}
                    </div>
                    <button onclick="removeFromCart(${index})" style="background: #ff4444; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer;">Remove</button>
                </div>
            `;
        }
        
        cartItemsDiv.appendChild(cartItem);
    });
    
    // Calculate totals
    const tax = subtotal * 0.07;  // 7% tax
    const deliveryFee = subtotal * 0.01;  // 1% delivery/service fee
    const total = subtotal + tax + deliveryFee;
    
    // Display totals
    cartTotalDiv.innerHTML = `
        <div class="cart-total">
            <div class="total-row">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
            </div>
            <div class="total-row">
                <span>Tax (7%):</span>
                <span>${tax.toFixed(2)}</span>
            </div>
            <div class="total-row">
                <span>Service Fee (1%):</span>
                <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div class="total-row final">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
            </div>
        </div>
    `;
    
    // Show order actions
    orderActions.style.display = 'flex';
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    showNotification('Item removed from order');
}

// Clear entire cart
function clearCart() {
    if (confirm('Are you sure you want to clear your entire order?')) {
        cart = [];
        updateCart();
        showNotification('Order cleared');
    }
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your order is empty!');
        return;
    }
    
    // Calculate total
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.cost * item.quantity;
    });
    const tax = subtotal * 0.07;
    const deliveryFee = subtotal * 0.01;
    const total = subtotal + tax + deliveryFee;
    
    // Get order type
    const orderType = document.querySelector('input[name="orderType"]:checked').value;
    
    // Create order summary
    let orderSummary = `Order Type: ${orderType.toUpperCase()}\n\n`;
    orderSummary += 'Order Details:\n';
    orderSummary += '─────────────\n';
    
    cart.forEach(item => {
        if (item.isBuffet) {
            orderSummary += `🍽️ ${item.name} - $${(item.cost * item.quantity).toFixed(2)}\n`;
            orderSummary += `   ${item.people} ${item.people === 1 ? 'person' : 'people'} × $17.95\n`;
        } else {
            orderSummary += `${item.quantity}x ${item.name} - $${(item.cost * item.quantity).toFixed(2)}\n`;
        }
        if (item.instructions) {
            orderSummary += `   Special: ${item.instructions}\n`;
        }
    });
    
    orderSummary += '\n─────────────\n';
    orderSummary += `Subtotal: $${subtotal.toFixed(2)}\n`;
    orderSummary += `Tax: $${tax.toFixed(2)}\n`;
    orderSummary += `Service Fee: $${deliveryFee.toFixed(2)}\n`;
    orderSummary += `─────────────\n`;
    orderSummary += `TOTAL: $${total.toFixed(2)}\n\n`;
    
    if (orderType === 'delivery') {
        orderSummary += 'Estimated delivery time: 30-45 minutes\n';
    } else if (orderType === 'pickup') {
        orderSummary += 'Your order will be ready for pickup in 20-30 minutes\n';
    } else if (orderType === 'buffet') {
        const buffetItem = cart.find(item => item.isBuffet);
        if (buffetItem) {
            orderSummary += `Your buffet reservation has been confirmed for ${buffetItem.timing}.\n`;
            orderSummary += `Please arrive at your scheduled time with ${buffetItem.people} ${buffetItem.people === 1 ? 'person' : 'people'}.\n`;
        } else {
            orderSummary += 'Your buffet reservation has been confirmed. Please arrive at your scheduled time.\n';
        }
    } else {
        orderSummary += 'Please proceed to the host stand with your order confirmation\n';
    }
    
    // Show confirmation
    if (confirm('Please confirm your order:\n\n' + orderSummary)) {
        alert('Thank you for your order at Bombay House!\n\nOrder #' + Math.floor(Math.random() * 10000) + 
              '\n\nYou will receive a confirmation email shortly.');
        cart = [];
        updateCart();
    }
}

// Show notification
function showNotification(message) {
    // Create notification element if it doesn't exist
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #8B4513;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 10000;
            transition: opacity 0.3s;
            font-weight: bold;
        `;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.opacity = '1';
    notification.style.display = 'block';
    
    // Hide after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.style.display = 'none';
        }, 300);
    }, 3000);
}

// Setup category tab functionality
function setupCategoryTabs() {
    const categoryTabs = document.querySelectorAll('.category-tab');

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.dataset.category;

            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Update current category
            currentCategory = category;

            // Filter and display products
            filterProductsByCategory(category);
        });
    });
}

// Filter products by category
function filterProductsByCategory(category) {
    let filteredProducts;

    if (category === 'all') {
        filteredProducts = allProducts;
    } else {
        filteredProducts = allProducts.filter(product => product.ID.includes(category));
    }

    displayProducts(filteredProducts);
    populateProductSelect(filteredProducts);
}

// Get category display name and icon
function getCategoryInfo(categoryId) {
    const categories = {
        'APP': { name: 'Appetizers', icon: '🥟' },
        'CURRY': { name: 'Curries', icon: '🍛' },
        'BIRYANI': { name: 'Biryani', icon: '🍚' },
        'TANDOOR': { name: 'Tandoori', icon: '🍖' },
        'DESS': { name: 'Desserts', icon: '🍰' },
        'BEV': { name: 'Beverages', icon: '🥤' }
    };

    return categories[categoryId] || { name: 'Other', icon: '🍽️' };
}

// Setup order type change handlers
function setupOrderTypeHandlers() {
    const orderTypeRadios = document.querySelectorAll('input[name="orderType"]');
    const buffetFields = document.getElementById('buffet-fields');
    const productSelect = document.getElementById('product-select');
    const quantityInput = document.getElementById('quantity');

    orderTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'buffet') {
                // Show buffet fields and hide regular menu selection
                buffetFields.style.display = 'block';
                productSelect.style.display = 'none';
                quantityInput.style.display = 'none';
                productSelect.required = false;
                quantityInput.required = false;
                
                // Update buffet total when switching to buffet
                updateBuffetTotal();
            } else {
                // Hide buffet fields and show regular menu selection
                buffetFields.style.display = 'none';
                productSelect.style.display = 'block';
                quantityInput.style.display = 'block';
                productSelect.required = true;
                quantityInput.required = true;
            }
        });
    });
}

// Setup buffet-specific event handlers
function setupBuffetHandlers() {
    const buffetPeopleInput = document.getElementById('buffet-people');
    const buffetTimingSelect = document.getElementById('buffet-timing');

    // Update total when number of people changes
    if (buffetPeopleInput) {
        buffetPeopleInput.addEventListener('input', updateBuffetTotal);
    }

    // Update total when timing changes (in case we add timing-based pricing later)
    if (buffetTimingSelect) {
        buffetTimingSelect.addEventListener('change', updateBuffetTotal);
    }
}

// Update buffet total calculation
function updateBuffetTotal() {
    const buffetPeopleInput = document.getElementById('buffet-people');
    const buffetTotalDiv = document.getElementById('buffet-total');
    
    if (!buffetPeopleInput || !buffetTotalDiv) return;

    const numberOfPeople = parseInt(buffetPeopleInput.value) || 1;
    const buffetPrice = 17.95;
    const total = numberOfPeople * buffetPrice;

    buffetTotalDiv.textContent = `Total: $${total.toFixed(2)}`;
}

// Modified addToCart function to handle buffet reservations
function addToCart() {
    const orderType = document.querySelector('input[name="orderType"]:checked').value;
    
    if (orderType === 'buffet') {
        addBuffetToCart();
    } else {
        addRegularItemToCart();
    }
}

// Add buffet reservation to cart
function addBuffetToCart() {
    const buffetTiming = document.getElementById('buffet-timing').value;
    const buffetPeople = document.getElementById('buffet-people').value;
    const instructions = document.getElementById('special-instructions').value;

    // Validate buffet fields
    if (!buffetTiming) {
        alert('Please select a timing for your buffet reservation');
        return;
    }

    if (!buffetPeople || buffetPeople < 1) {
        alert('Please enter the number of people for the buffet');
        return;
    }

    const numberOfPeople = parseInt(buffetPeople);
    const buffetPrice = 17.95;
    const totalCost = numberOfPeople * buffetPrice;

    // Create buffet reservation object
    const buffetReservation = {
        id: 'BUFFET_RESERVATION',
        name: `Buffet Reservation (${numberOfPeople} ${numberOfPeople === 1 ? 'person' : 'people'})`,
        cost: totalCost,
        quantity: 1,
        instructions: `Timing: ${buffetTiming}${instructions ? ` | Special: ${instructions}` : ''}`,
        isBuffet: true,
        timing: buffetTiming,
        people: numberOfPeople
    };

    // Check if buffet already in cart
    const existingBuffet = cart.find(item => item.isBuffet);
    
    if (existingBuffet) {
        if (confirm('You already have a buffet reservation. Replace it with this new one?')) {
            // Remove existing buffet
            const index = cart.indexOf(existingBuffet);
            cart.splice(index, 1);
            cart.push(buffetReservation);
        } else {
            return; // User cancelled
        }
    } else {
        cart.push(buffetReservation);
    }

    updateCart();
    showNotification('Buffet reservation added to your order!');
    
    // Reset buffet form
    document.getElementById('buffet-timing').value = '';
    document.getElementById('buffet-people').value = '1';
    document.getElementById('special-instructions').value = '';
    updateBuffetTotal();
}

// Add regular menu item to cart (original functionality)
function addRegularItemToCart() {
    const select = document.getElementById('product-select');
    const quantityInput = document.getElementById('quantity');
    const instructionsInput = document.getElementById('special-instructions');
    
    if (!select.value) {
        alert('Please select a menu item');
        return;
    }
    
    const selectedOption = select.options[select.selectedIndex];
    const product = {
        id: select.value,
        name: selectedOption.dataset.name,
        cost: parseFloat(selectedOption.dataset.cost),
        quantity: parseInt(quantityInput.value),
        instructions: instructionsInput.value,
        isBuffet: false
    };
    
    // Check if product already in cart (with same instructions)
    const existingProduct = cart.find(item => 
        item.id === product.id && item.instructions === product.instructions && !item.isBuffet
    );
    
    if (existingProduct) {
        existingProduct.quantity += product.quantity;
    } else {
        cart.push(product);
    }
    
    updateCart();
    
    // Reset form
    select.value = '';
    quantityInput.value = 1;
    instructionsInput.value = '';
    
    // Show success message
    showNotification('Item added to your order!');
}