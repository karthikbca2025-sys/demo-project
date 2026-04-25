# 🚀 Quick Start Guide - Sweet Cake Shop

## Installation (First Time)

```bash
# Navigate to project directory
cd demo-project

# Install dependencies
npm install

# Start the server
npm start
```

Server will run on: **http://localhost:3000**

## What You Can Do Right Now

### 1️⃣ Create a New Account
- Click **"Sign Up"** button
- Enter your details:
  - Full Name: e.g., "John Doe"
  - Email: e.g., "john@example.com"
  - Password: minimum 6 characters
  - Confirm Password: must match
- Click **Sign Up**

### 2️⃣ Browse & Shop
- After login, you'll see all available cakes
- Each cake has:
  - Name and description
  - Price in INR (₹)
  - Quantity selector
  - "Add to Cart" button

### 3️⃣ Add Items to Cart
- Choose quantity (default is 1)
- Click "Add to Cart"
- See the cart count increase in navbar
- Green success notification appears

### 4️⃣ View Your Cart
- Click 🛒 Cart button in top right
- See all items with:
  - Product name
  - Unit price
  - Quantity (editable)
  - Total price for each item
  - Grand total at bottom
- Options to:
  - Change quantity
  - Remove items
  - Clear entire cart
  - Proceed to checkout (demo only)

### 5️⃣ Logout
- Click "Logout" button
- You'll be back on home page

## Available Test Cakes (8 products)

| Cake | Price |
|------|-------|
| Chocolate Cake | ₹450 |
| Vanilla Cake | ₹350 |
| Strawberry Cake | ₹500 |
| Red Velvet Cake | ₹550 |
| Black Forest Cake | ₹600 |
| Carrot Cake | ₹400 |
| Cheesecake | ₹650 |
| Chocolate Cupcakes (Pack of 6) | ₹200 |

## Project File Structure

```
demo-project/
├── public/              # Website styling and client code
│   ├── styles.css      # All CSS styling
│   └── app.js          # JavaScript for product display
├── views/              # Web pages (HTML-like templates)
│   ├── home.ejs        # Shopping page
│   ├── signup.ejs      # Registration page
│   ├── login.ejs       # Login page
│   └── cart.ejs        # Shopping cart page
├── models/             # Data management
│   ├── User.js         # User accounts & passwords
│   └── products.js     # Cake product list
├── routes/             # Web application logic
│   ├── auth.js         # Sign up and login logic
│   ├── products.js     # Cake information API
│   └── cart.js         # Shopping cart logic
├── server.js           # Main application file
├── package.json        # Project settings
├── .env                # Configuration
└── README_SETUP.md     # Detailed setup guide
```

## Keyboard Shortcuts

- `Ctrl + R` - Refresh page
- `F5` - Refresh page
- `Ctrl + Shift + Delete` - Clear browser cookies (if you get logged out issues)

## Troubleshooting

**"Cannot find module 'express'"**
```bash
npm install
```

**"Port 3000 already in use"**
```bash
# Try different port
set PORT=3001
npm start
```

**"Nothing loads or shows errors"**
1. Check console: Press F12 → Console tab
2. Check terminal where npm start is running
3. Make sure you're at http://localhost:3000 (not localhost:3000)

**Session/Login not working**
- Clear browser cookies
- Make sure cookies are enabled
- Try a different browser

## API Endpoints for Developers

### Authentication
```
POST /auth/signup      - Create account
POST /auth/login       - Login
GET  /auth/logout      - Logout
GET  /auth/signup      - Signup form
GET  /auth/login       - Login form
```

### Products
```
GET /products          - All cakes
GET /products/:id      - One cake by ID
```

### Shopping Cart
```
POST /cart/add         - Add item to cart
GET  /cart             - View cart items
POST /cart/remove/:id  - Remove item
POST /cart/update/:id  - Update quantity
POST /cart/clear       - Empty cart
```

## Next Steps (for Enhancement)

### To Add More Features:
1. **Real Payment**: Integrate Razorpay or Stripe
2. **Database**: Connect MongoDB or PostgreSQL
3. **Email**: Send order confirmations
4. **Search**: Add product search feature
5. **Reviews**: Let customers rate cakes
6. **Admin Panel**: Manage products and orders

### To Deploy:
1. Use Heroku, Netlify, or Vercel
2. Set up proper database
3. Update session storage
4. Add HTTPS/SSL
5. Set secure cookies

## Need Help?

- Check `README_SETUP.md` for detailed information
- Look at `server.js` to understand the flow
- Check browser console (F12) for JavaScript errors
- Check terminal for server errors

---

Enjoy your virtual cake shop! 🎂🍰
