const express = require('express');
const router = express.Router();

// Cart storage (per session)
function getCart(session) {
  if (!session.cart) {
    session.cart = [];
  }
  return session.cart;
}

// Add to cart
router.post('/add', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Please login first' });
  }

  const { productId, quantity } = req.body;
  const cart = getCart(req.session);
  
  const existingItem = cart.find(item => item.productId === parseInt(productId));
  
  if (existingItem) {
    existingItem.quantity += parseInt(quantity) || 1;
  } else {
    cart.push({
      productId: parseInt(productId),
      quantity: parseInt(quantity) || 1
    });
  }
  
  res.json({ success: true, cartSize: cart.length });
});

// Get cart
router.get('/', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Please login first' });
  }

  const cart = getCart(req.session);
  res.json(cart);
});

// Remove from cart
router.post('/remove/:productId', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Please login first' });
  }

  const cart = getCart(req.session);
  const productId = parseInt(req.params.productId);
  
  req.session.cart = cart.filter(item => item.productId !== productId);
  
  res.json({ success: true, cartSize: req.session.cart.length });
});

// Update cart item quantity
router.post('/update/:productId', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Please login first' });
  }

  const { quantity } = req.body;
  const cart = getCart(req.session);
  const item = cart.find(item => item.productId === parseInt(req.params.productId));
  
  if (item) {
    item.quantity = parseInt(quantity);
  }
  
  res.json({ success: true });
});

// Clear cart
router.post('/clear', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Please login first' });
  }

  req.session.cart = [];
  res.json({ success: true });
});

module.exports = router;
