// Product emoji mapping for visual appeal
const productEmojis = {
  1: '🍫', // Chocolate
  2: '🟨', // Vanilla
  3: '🍓', // Strawberry
  4: '❤️',  // Red Velvet
  5: '🌲', // Black Forest
  6: '🥕', // Carrot
  7: '🧀', // Cheesecake
  8: '🧁'  // Cupcakes
};

// Load and display products
async function loadProducts() {
  try {
    const response = await fetch('/products');
    const products = await response.json();
    
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = '';
    
    products.forEach(product => {
      const emoji = productEmojis[product.id] || '🍰';
      const productCard = document.createElement('div');
      productCard.className = 'product-card';
      productCard.style.animationDelay = `${product.id * 0.1}s`;
      productCard.innerHTML = `
        <div class="product-image" style="font-size: 4rem;">
          ${emoji}
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <p class="product-price">₹${product.price}</p>
          <div class="product-actions">
            <input type="number" min="1" value="1" class="quantity-input" id="qty-${product.id}" title="Select quantity">
            <button class="btn-add-cart" onclick="addToCart(${product.id})" title="Add to your cart">🛒 Add</button>
          </div>
        </div>
      `;
      productsList.appendChild(productCard);
    });
  } catch (error) {
    console.error('Error loading products:', error);
    document.getElementById('productsList').innerHTML = '<p style="color: red;">Error loading products. Please refresh the page.</p>';
  }
}

// Add to cart function
async function addToCart(productId) {
  try {
    const quantityInput = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(quantityInput.value);
    
    const response = await fetch('/cart/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        productId: productId,
        quantity: quantity
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      updateCartCount();
      showNotification(`Added ${quantity} item(s) to cart!`);
      quantityInput.value = 1; // Reset quantity
    } else {
      alert(data.error || 'Error adding to cart');
      window.location.href = '/auth/login';
    }
  } catch (error) {
    console.error('Error adding to cart:', error);
  }
}

// Update cart count in navbar
async function updateCartCount() {
  try {
    const response = await fetch('/cart');
    
    if (response.ok) {
      const cart = await response.json();
      const cartCount = document.getElementById('cartCount');
      if (cartCount) {
        cartCount.textContent = cart.length;
      }
    }
  } catch (error) {
    console.error('Error updating cart count:', error);
  }
}

// Show notification message
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: linear-gradient(135deg, #27ae60, #2ecc71);
    color: white;
    padding: 1.2rem 1.8rem;
    border-radius: 12px;
    box-shadow: 0 6px 20px rgba(46, 204, 113, 0.3);
    z-index: 1000;
    font-weight: 700;
    animation: slideIn 0.4s ease-out;
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3500);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  updateCartCount();
});

// Add animation for slide-in
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);
