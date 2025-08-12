// Cart data storage
let cartItems = [];
let totalPrice = 0;

// Function to add items to cart
function addToCart(productName, price) {
    // Add to cart array
    cartItems.push({ name: productName, price: price });

    // Update total
    totalPrice += price;

    // Render cart
    updateCart();
}

// Function to update cart UI
function updateCart() {
    const cartList = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total-price');

    // Clear current list
    cartList.innerHTML = '';

    // Re-render all cart items
    cartItems.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${item.name} - RM ${item.price.toFixed(2)}
            <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
        `;
        cartList.appendChild(li);
    });

    // Update total
    totalSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove items from cart
function removeFromCart(index) {
    totalPrice -= cartItems[index].price;
    cartItems.splice(index, 1);
    updateCart();
}

// Function to create and show payment popup
function showPaymentPopup() {
    // Check if cart is empty
    if (cartItems.length === 0) {
        alert('Your cart is empty. Please add some items before proceeding to payment.');
        return;
    }

    // Create popup overlay
    const overlay = document.createElement('div');
    overlay.id = 'payment-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 1000;
        display: flex;
        justify-content: center;
        align-items: center;
    `;

    // Create popup content
    const popup = document.createElement('div');
    popup.id = 'payment-popup';
    popup.style.cssText = `
        background-color: white;
        padding: 30px;
        border-radius: 15px;
        width: 90%;
        max-width: 500px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;

    // Generate order summary
    let orderSummary = '';
    cartItems.forEach(item => {
        orderSummary += `<div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span>${item.name}</span>
            <span>RM ${item.price.toFixed(2)}</span>
        </div>`;
    });

    popup.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #4e0101; margin-bottom: 10px;">Complete Your Order</h2>
            <p style="color: #666;">Please fill in your details to proceed with payment</p>
        </div>

        <!-- Order Summary -->
        <div style="background-color: #f9f9f9; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h3 style="color: #4e0101; margin-bottom: 15px; text-align: center;">Order Summary</h3>
            ${orderSummary}
            <hr style="margin: 15px 0; border: none; border-top: 2px solid #4e0101;">
            <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; color: #4e0101;">
                <span>Total:</span>
                <span>RM ${totalPrice.toFixed(2)}</span>
            </div>
        </div>

        <!-- Customer Details Form -->
        <form id="payment-form" style="margin-bottom: 20px;">
            <div style="margin-bottom: 15px;">
                <label for="customer-name" style="display: block; margin-bottom: 5px; font-weight: bold; color: #333;">Full Name *</label>
                <input type="text" id="customer-name" required style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px; font-size: 16px;" placeholder="Enter your full name">
            </div>

            <div style="margin-bottom: 15px;">
                <label for="customer-email" style="display: block; margin-bottom: 5px; font-weight: bold; color: #333;">Email Address *</label>
                <input type="email" id="customer-email" required style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px; font-size: 16px;" placeholder="Enter your email">
            </div>

            <div style="margin-bottom: 15px;">
                <label for="customer-phone" style="display: block; margin-bottom: 5px; font-weight: bold; color: #333;">Phone Number *</label>
                <input type="tel" id="customer-phone" required style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px; font-size: 16px;" placeholder="Enter your phone number">
            </div>

            <div style="margin-bottom: 15px;">
                <label for="customer-address" style="display: block; margin-bottom: 5px; font-weight: bold; color: #333;">Shipping Address *</label>
                <textarea id="customer-address" required rows="3" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px; font-size: 16px; resize: vertical;" placeholder="Enter your complete shipping address"></textarea>
            </div>

            <div style="margin-bottom: 20px;">
                <label for="payment-method" style="display: block; margin-bottom: 5px; font-weight: bold; color: #333;">Payment Method *</label>
                <select id="payment-method" required style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px; font-size: 16px;">
                    <option value="">Select Payment Method</option>
                    <option value="credit-card">Credit Card</option>
                    <option value="debit-card">Debit Card</option>
                    <option value="online-banking">Online Banking</option>
                    <option value="e-wallet">E-Wallet (GrabPay, Touch 'n Go, etc.)</option>
                    <option value="cash-on-delivery">Cash on Delivery</option>
                </select>
            </div>

            <div style="margin-bottom: 20px;">
                <label for="special-notes" style="display: block; margin-bottom: 5px; font-weight: bold; color: #333;">Special Instructions (Optional)</label>
                <textarea id="special-notes" rows="2" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px; font-size: 16px; resize: vertical;" placeholder="Any special delivery instructions or notes"></textarea>
            </div>
        </form>

        <!-- Action Buttons -->
        <div style="display: flex; gap: 10px; justify-content: space-between;">
            <button type="button" onclick="closePaymentPopup()" style="flex: 1; padding: 12px; background-color: #ccc; color: #333; border: none; border-radius: 8px; font-size: 16px; cursor: pointer; transition: background-color 0.3s;">
                Cancel
            </button>
            <button type="button" onclick="processPayment()" style="flex: 2; padding: 12px; background-color: #4e0101; color: white; border: none; border-radius: 8px; font-size: 16px; cursor: pointer; transition: background-color 0.3s;">
                Confirm & Pay RM ${totalPrice.toFixed(2)}
            </button>
        </div>
    `;

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // Add hover effects
    const cancelBtn = popup.querySelector('button[onclick="closePaymentPopup()"]');
    const confirmBtn = popup.querySelector('button[onclick="processPayment()"]');
    
    cancelBtn.onmouseover = () => cancelBtn.style.backgroundColor = '#bbb';
    cancelBtn.onmouseout = () => cancelBtn.style.backgroundColor = '#ccc';
    
    confirmBtn.onmouseover = () => confirmBtn.style.backgroundColor = '#860303';
    confirmBtn.onmouseout = () => confirmBtn.style.backgroundColor = '#4e0101';

    // Close popup when clicking outside
    overlay.onclick = (e) => {
        if (e.target === overlay) {
            closePaymentPopup();
        }
    };
}

// Function to close payment popup
function closePaymentPopup() {
    const overlay = document.getElementById('payment-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// Function to process payment
function processPayment() {
    const name = document.getElementById('customer-name').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    const paymentMethod = document.getElementById('payment-method').value;
    const specialNotes = document.getElementById('special-notes').value.trim();

    // Validate required fields
    if (!name || !email || !phone || !address || !paymentMethod) {
        alert('Please fill in all required fields marked with *');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
    if (!phoneRegex.test(phone)) {
        alert('Please enter a valid phone number');
        return;
    }

    // Create order summary for confirmation
    const orderDetails = {
        customerName: name,
        email: email,
        phone: phone,
        address: address,
        paymentMethod: paymentMethod,
        specialNotes: specialNotes,
        items: cartItems,
        total: totalPrice,
        orderDate: new Date().toLocaleString()
    };

    // Show confirmation
    const confirmationMessage = `
Order Confirmed! 🎉

Customer: ${name}
Email: ${email}
Phone: ${phone}
Payment Method: ${paymentMethod}
Total Amount: RM ${totalPrice.toFixed(2)}

Your order will be processed shortly. A confirmation email will be sent to ${email}.

Thank you for shopping with OnePlusThree Apparel!
    `;

    alert(confirmationMessage);

    // Here you would typically send the order data to your backend server
    console.log('Order Details:', orderDetails);

    // Clear cart and close popup
    cartItems = [];
    totalPrice = 0;
    updateCart();
    closePaymentPopup();
}

// Update the pay now button event listener
document.addEventListener('DOMContentLoaded', function() {
    const payNowBtn = document.getElementById('pay-now-btn');
    if (payNowBtn) {
        payNowBtn.addEventListener('click', showPaymentPopup);
    }
});
