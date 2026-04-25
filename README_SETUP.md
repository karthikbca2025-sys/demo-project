# 🎂 Sweet Cake Shop - Online Shopping Cart Application

A full-stack web application for an online cake shop with user authentication and shopping cart functionality.

## Features

✨ **User Management**
- Sign up with email and password
- Secure login with bcrypt password hashing
- Session-based authentication
- Logout functionality

🛒 **Shopping Cart**
- Browse all available cakes and pastries
- Add items to cart with custom quantity
- Update cart quantities
- Remove items from cart
- Real-time cart count display

🎂 **Products**
- Beautiful product cards with images, descriptions, and prices
- 8 different types of cakes available
- Organized product catalog
- Price in INR (₹)

## Project Structure

```
demo-project/
├── public/                 # Static files (CSS, JS)
│   ├── styles.css         # Main stylesheet
│   └── app.js             # Client-side JavaScript
├── views/                 # EJS templates
│   ├── home.ejs          # Home page with products
│   ├── signup.ejs        # Sign up page
│   └── login.ejs         # Login page
├── models/               # Data models
│   ├── User.js           # User model with auth
│   └── products.js       # Product database
├── routes/               # API routes
│   ├── auth.js           # Authentication routes
│   ├── products.js       # Product routes
│   └── cart.js           # Shopping cart routes
├── middleware/           # Custom middleware (for future use)
├── server.js             # Main Express server
├── package.json          # Dependencies
└── README.md             # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Navigate to project directory:**
   ```bash
   cd demo-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Usage

### 1. Sign Up
- Click "Sign Up" in the navbar
- Fill in your full name, email, and password
- Password must be at least 6 characters
- Passwords must match
- Click "Sign Up" button

### 2. Login
- Click "Login" in the navbar
- Enter your email and password
- Click "Login" button

### 3. Browse Products
- After login, you'll see all available cakes
- Each cake shows name, description, price, and an image placeholder

### 4. Add to Cart
- Select quantity (default: 1)
- Click "Add to Cart" button
- You'll see a success notification
- Cart count in navbar updates automatically

### 5. View Cart
- Click the cart icon in navbar (🛒 Cart)
- See all items in your cart
- Update quantities or remove items

### 6. Logout
- Click "Logout" button in navbar
- You'll be redirected to home page

## Available Products

1. **Chocolate Cake** - ₹450
2. **Vanilla Cake** - ₹350
3. **Strawberry Cake** - ₹500
4. **Red Velvet Cake** - ₹550
5. **Black Forest Cake** - ₹600
6. **Carrot Cake** - ₹400
7. **Cheesecake** - ₹650
8. **Chocolate Cupcakes** - ₹200

## API Endpoints

### Authentication
- `POST /auth/signup` - Create new user account
- `POST /auth/login` - Login user
- `GET /auth/logout` - Logout user
- `GET /auth/signup` - Signup page
- `GET /auth/login` - Login page

### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get single product
- `GET /products/category/:category` - Get products by category

### Shopping Cart
- `POST /cart/add` - Add item to cart
- `GET /cart` - Get cart items
- `POST /cart/remove/:productId` - Remove item from cart
- `POST /cart/update/:productId` - Update item quantity
- `POST /cart/clear` - Clear entire cart

## Security Notes

⚠️ **Important**: This is a learning/demo application. For production use:
- Use a real database (MongoDB, PostgreSQL, MySQL)
- Store sensitive data in environment variables
- Enable HTTPS/SSL
- Implement CSRF protection
- Add rate limiting
- Use secure session storage
- Implement proper password reset functionality

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Templating**: EJS
- **Authentication**: bcryptjs, express-session
- **Database**: In-memory (JSON) - Replace with real DB for production

## Future Enhancements

- [ ] Real database integration (MongoDB/PostgreSQL)
- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Order tracking
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Product reviews and ratings
- [ ] Wishlist feature
- [ ] Inventory management
- [ ] Multiple address support
- [ ] Coupon/discount codes

## Testing

### Test Account
You can create a test account or use these credentials after creating:
- Email: test@example.com
- Password: password123

### Manual Testing Checklist
- [ ] Sign up with new account
- [ ] Login with created account
- [ ] Browse products
- [ ] Add items to cart
- [ ] View cart items
- [ ] Update cart quantities
- [ ] Remove from cart
- [ ] Logout and login again to verify session persistence

## Troubleshooting

**Port already in use:**
```bash
# Change port in server.js or set environment variable
set PORT=3001
npm start
```

**Dependencies not installing:**
```bash
# Clear npm cache
npm cache clean --force
npm install
```

**Session not persisting:**
- Make sure cookies are enabled in browser
- Check browser's cookie settings

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please create an issue in the repository.

---

Happy Cake Shopping! 🍰
