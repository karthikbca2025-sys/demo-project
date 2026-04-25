const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Sign up route
router.post('/signup', async (req, res) => {
  try {
    const { email, password, confirmPassword, name } = req.body;

    // Validation
    if (!email || !password || !name) {
      return res.status(400).render('signup', { error: 'All fields are required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).render('signup', { error: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).render('signup', { error: 'Password must be at least 6 characters' });
    }

    // Create user
    const user = await User.create(email, password, name);
    req.session.user = user;
    
    res.redirect('/');
  } catch (error) {
    res.status(400).render('signup', { error: error.message });
  }
});

// Login route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).render('login', { error: 'Email and password are required' });
    }

    const user = await User.authenticate(email, password);
    req.session.user = user;
    
    res.redirect('/');
  } catch (error) {
    res.status(400).render('login', { error: error.message });
  }
});

// Logout route
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send('Error logging out');
    }
    res.redirect('/');
  });
});

// Signup page
router.get('/signup', (req, res) => {
  if (req.session.user) {
    return res.redirect('/');
  }
  res.render('signup', { error: null });
});

// Login page
router.get('/login', (req, res) => {
  if (req.session.user) {
    return res.redirect('/');
  }
  res.render('login', { error: null });
});

module.exports = router;
