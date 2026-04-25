const express = require('express');
const router = express.Router();
const ProductManager = require('../models/products');

// Get all products
router.get('/', (req, res) => {
  const products = ProductManager.getAllProducts();
  res.json(products);
});

// Get single product
router.get('/:id', (req, res) => {
  const product = ProductManager.getProductById(req.params.id);
  
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  res.json(product);
});

// Get products by category
router.get('/category/:category', (req, res) => {
  const products = ProductManager.getProductsByCategory(req.params.category);
  res.json(products);
});

module.exports = router;
