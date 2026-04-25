# 🎂 Sweet Cake Shop - Getting Started Guide

## ✅ Project Complete! Here's How to Run It

---

## 🚀 Step 1: Start the Server

### Open Terminal and Run:
```bash
cd demo-project
npm start
```

### You Should See:
```
Server running on http://localhost:3000
```

---

## 🌐 Step 2: Open in Browser

Go to: **http://localhost:3000**

---

## 👤 Step 3: Create Your First Account

1. Click **"Sign Up"** button
2. Fill in the form:
   - **Full Name:** Your name (e.g., "Shalini")
   - **Email:** Your email (e.g., "shalini@example.com")
   - **Password:** At least 6 characters (e.g., "password123")
   - **Confirm Password:** Must match password field
3. Click **"Sign Up"** button
4. You'll be automatically logged in and see the cake shop!

---

## 🛍️ Step 4: Shop for Cakes

### Browse Products
- You'll see **8 delicious cakes** displayed as cards
- Each card shows:
  - Cake name
  - Description
  - Price in ₹ (Indian Rupees)
  - Emoji placeholder for image

### Add to Cart
1. Choose **quantity** (or leave as 1)
2. Click **"Add to Cart"** button
3. Green notification shows: "✓ Added X item(s) to cart!"
4. Cart count in navbar increases

### Add Multiple Items
- Try adding different cakes
- Notice the cart count keeps increasing
- Each item goes to your personal cart

---

## 🛒 Step 5: View Your Cart

1. Click **🛒 Cart (X)** button in top right
2. You'll see your shopping cart page with:
   - Table of all items
   - Price per item
   - Quantity (can edit directly)
   - Total price for each item
   - **Grand Total** at bottom

### Manage Your Cart
- **Change Quantity:** Type new number in quantity field
- **Remove Item:** Click "Remove" button
- **Clear Cart:** Click "Clear Cart" button to empty everything
- **Checkout:** Click "Proceed to Checkout" (demo version, shows thank you message)

---

## 🔑 Step 6: Logout and Login Again

### Logout
1. Click **"Logout"** button in top right
2. You'll go back to home page
3. Now you see "Login" and "Sign Up" buttons again

### Login with Same Account
1. Click **"Login"** button
2. Enter your email and password
3. Click **"Login"** button
4. You're back in the shop!

---

## 📊 Complete Product List

Here are all 8 cakes in the shop:

```
🍰 Chocolate Cake                      ₹450
🍰 Vanilla Cake                        ₹350
🍰 Strawberry Cake                     ₹500
🍰 Red Velvet Cake                     ₹550
🍰 Black Forest Cake                   ₹600
🍰 Carrot Cake                         ₹400
🍰 Cheesecake                          ₹650
🧁 Chocolate Cupcakes (Pack of 6)      ₹200
```

---

## 💡 Example Shopping Scenarios

### Scenario 1: Simple Shopping
```
1. Sign up with email: john@test.com, password: test123
2. Add 1 Chocolate Cake (₹450)
3. Go to cart - Total: ₹450
4. Checkout
5. Logout
```

### Scenario 2: Multiple Items
```
1. Login with your account
2. Add 2x Chocolate Cake = ₹900
3. Add 1x Cheesecake = ₹650
4. Go to cart - Total: ₹1550
5. Change Cheesecake quantity to 2 = ₹1300 + ₹900 = ₹2200
6. Remove Cheesecake
7. Final cart: 2x Chocolate Cake = ₹900
```

### Scenario 3: Test Persistent Login
```
1. Login and add items to cart
2. Logout
3. Login again
4. Your cart still has the items!
5. Add more items
```

---

## ⚙️ What's Running Behind the Scenes?

### When You Sign Up:
- ✅ Your information is saved securely
- ✅ Password is encrypted with bcryptjs
- ✅ Session is created to keep you logged in

### When You Add to Cart:
- ✅ Item is saved in your session
- ✅ Cart count updates instantly
- ✅ Multiple items can be added

### When You Login:
- ✅ Your email and password are verified
- ✅ Your session is restored
- ✅ Your previous cart is loaded

---

## 🎨 Features You Can See

### User Interface
- ✅ Pink and vibrant color theme
- ✅ Responsive design (works on phone/tablet/desktop)
- ✅ Smooth hover effects on buttons
- ✅ Real-time notifications
- ✅ User greeting after login
- ✅ Beautiful navigation bar

### Functionality
- ✅ Sign up validation (password match, minimum length)
- ✅ Login authentication
- ✅ Session persistence
- ✅ Add/remove/update cart
- ✅ Automatic cart count update
- ✅ Responsive product grid
- ✅ Mobile-friendly design

---

## 🐛 Common Questions

### Q: Why does my cart clear when I refresh?
**A:** This is the demo version. In production, we'd use a database to save carts.

### Q: How is my password kept safe?
**A:** Passwords are encrypted using bcryptjs. Even we can't see them!

### Q: Can I use the same email to sign up twice?
**A:** No! Each email can only have one account. You'll get an error if you try.

### Q: What if I forget my password?
**A:** In this demo, you can't reset it. Create a new account with different email.

### Q: How many items can I add?
**A:** As many as you want! No limit in this demo.

### Q: Can multiple people use this?
**A:** Yes! Each person needs their own account with unique email.

---

## 🔍 Troubleshooting

### Server won't start
```bash
# Make sure you're in the right directory
cd demo-project

# Install dependencies
npm install

# Try again
npm start
```

### Port 3000 already in use
```bash
# Use a different port
set PORT=3001
npm start

# Then open http://localhost:3001
```

### Can't login
- Check your email and password are correct
- Make sure you signed up first
- Clear browser cookies and try again

### Cart is empty
- You must be logged in to use cart
- If logged out, items won't be saved
- This is normal for demo version

### Products not showing
- Wait a few seconds for page to load
- Try refreshing the page (F5)
- Check browser console for errors (F12)

---

## 📚 Project Files Explained

### Important Files to Know:

**server.js** - Main application
- Starts the web server
- Sets up routes
- Manages sessions

**views/home.ejs** - Product page
- Displays all cakes
- Where you add to cart
- Shows product list

**views/signup.ejs** - Registration page
- Form to create account
- Password validation
- Email collection

**views/login.ejs** - Login page
- Form to log in
- Email and password fields
- Link to sign up

**views/cart.ejs** - Shopping cart page
- Shows cart items
- Edit quantities
- Remove items
- Show total price

**routes/auth.js** - Authentication logic
- Sign up logic
- Login logic
- Logout logic

**routes/cart.js** - Cart operations
- Add to cart
- Remove from cart
- Update quantities
- Get cart items

**models/products.js** - Product list
- All 8 cakes defined here
- Prices, names, descriptions

**models/User.js** - User management
- Create user account
- Verify login
- Password hashing

**public/styles.css** - Styling
- All colors and layouts
- Responsive design
- Animations

**public/app.js** - Frontend code
- Load products
- Add to cart
- Show notifications

---

## 🎯 What You Learned

By using this application, you can learn:

1. **Full-Stack Web Development** - Frontend + Backend working together
2. **Authentication** - How sign up and login work
3. **Session Management** - Keeping users logged in
4. **Shopping Cart Logic** - Adding, updating, removing items
5. **Responsive Design** - Making sites work on any device
6. **REST APIs** - Communication between frontend and backend
7. **Database Concepts** - How data is stored and retrieved
8. **Security** - Password hashing and data protection

---

## 🚀 Next Steps to Learn

### To Enhance This Project:

1. **Add Payment Gateway**
   - Integrate Razorpay or Stripe
   - Process real payments

2. **Connect Real Database**
   - Use MongoDB or PostgreSQL
   - Save data permanently

3. **Add More Features**
   - Product search
   - Product filters
   - User reviews
   - Order history

4. **Deploy to Internet**
   - Host on Heroku or Replit
   - Share with friends
   - Get real users

5. **Mobile App**
   - Create React Native version
   - Android and iOS apps

---

## 📖 Documentation

### Available Guides:
- **README_SETUP.md** - Detailed setup instructions
- **QUICKSTART.md** - Quick reference
- **PROJECT_SUMMARY.md** - Architecture overview
- **This file** - Getting started guide

---

## 🎉 You're All Set!

Your **Sweet Cake Shop** is ready to use. Start with these steps:

1. ✅ Open terminal
2. ✅ Run `npm start`
3. ✅ Go to http://localhost:3000
4. ✅ Sign up with your email
5. ✅ Start shopping!

---

**Happy Cake Shopping! 🍰🎂🧁**

*Made with ❤️ for your learning*
