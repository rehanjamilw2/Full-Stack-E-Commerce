# 🛒 Full Stack E-Commerce - Complete (Phase 1 + Phase 2 + Phase 3)

A complete MERN stack e-commerce website with **Customer Panel**, **Admin Panel**, and **Complete Backend APIs** built with MongoDB, Express.js, React, and Node.js.

## 🎉 All Phases Complete!

### ✅ Phase 1 - Customer Side
- User Authentication
- Product Browsing
- Shopping Cart
- Checkout
- Order Management

### ✅ Phase 2 - Admin Panel
- Product Management (CRUD + Images)
- Order Management
- User Management
- Dashboard Analytics
- Settings

### ✅ Phase 3 - Backend Features
- Authentication APIs
- MongoDB Collections
- Contact/Message System
- Complete API Documentation
- JWT Security
- Protected Routes

---

## ✨ Features

### 👤 Customer Side (Phase 1)
- ✅ User Registration & Login
- ✅ Profile Management
- ✅ Password Change
- ✅ Product Listing with Pagination
- ✅ Product Categories
- ✅ Search Functionality
- ✅ Advanced Filtering (Price, Category, Rating)
- ✅ Sorting Options
- ✅ Product Details with Image Gallery
- ✅ Reviews & Ratings
- ✅ Shopping Cart
- ✅ Checkout System (COD, Card, PayPal)
- ✅ Order Management & Tracking

### 🔧 Admin Panel (Phase 2)
- ✅ Complete Admin Dashboard
- ✅ Product Management (CRUD)
- ✅ Multiple Image Upload
- ✅ Order Management
- ✅ Order Status Updates
- ✅ User Management
- ✅ Ban/Unban Users
- ✅ Dashboard Analytics
- ✅ Low Stock Alerts
- ✅ Revenue Tracking
- ✅ Settings Management

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router v6
- Context API for State Management
- Bootstrap 5
- React Icons
- Formik & Yup for Form Validation
- React Toastify for Notifications
- Axios for API Calls

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for Authentication
- Bcrypt.js for Password Hashing
- Express Validator for Validation

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (v6+)

### Installation

1. **Clone or navigate to the project:**
```bash
cd "C:\Users\rehan\Projects\Full Stack E-Commerce"
```

2. **Install dependencies:**
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
cd ..
```

3. **Seed the database (optional):**
```bash
cd backend
npm run seed
cd ..
```

4. **Run the application:**
```bash
# From root directory
npm run dev
```

Or run separately:
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

5. **Access the application:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## 📝 Default Credentials

After seeding the database:

**Admin:**
- Email: `admin@eshop.com`
- Password: `admin123`

**Test User:**
- Email: `john@example.com`
- Password: `password123`

## 📁 Project Structure

```
Full Stack E-Commerce/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── error.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── utils/
│   │   └── seeder.js
│   ├── .env
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Orders.jsx
│   │   │   └── OrderDetails.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── index.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── package.json
├── README.md
└── INSTALLATION.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/categories` - Get all categories
- `GET /api/products/featured` - Get featured products
- `POST /api/products/:id/reviews` - Add review (Protected)
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `POST /api/orders` - Create new order (Protected)
- `PUT /api/orders/:id/cancel` - Cancel order (Protected)
- `PUT /api/orders/:id/pay` - Mark as paid (Protected)
- `PUT /api/orders/:id/status` - Update status (Admin)
- `GET /api/orders/admin` - Get all orders (Admin)

## 📸 Screenshots

The application includes:
- Modern, responsive design
- Beautiful hero section
- Product cards with hover effects
- Intuitive navigation
- Mobile-friendly layout

## 🎯 Features in Detail

### Authentication
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes
- Persistent login with localStorage

### Product Features
- Advanced filtering by category, price, and rating
- Search functionality
- Multiple sorting options
- Pagination for better performance
- Product reviews and ratings

### Shopping Cart
- Persistent cart using localStorage
- Real-time price calculation
- Quantity management
- Stock validation

### Checkout
- Multiple payment method options
- Shipping address management
- Order summary
- Free shipping on orders over $100

### Order Management
- Complete order tracking
- Status updates
- Order history
- Detailed order view

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation
- XSS protection
- CORS enabled

## 📝 Notes

- Payment gateway integration (Stripe/PayPal) is ready for Phase 2
- Image upload functionality can be added using Multer
- Email notifications can be integrated using Nodemailer
- Admin dashboard is planned for Phase 2

## 🤝 Contributing

This is a learning project. Feel free to:
- Fork the repository
- Create new features
- Fix bugs
- Improve the code

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 👨‍💻 Author

Created as part of a full-stack development learning journey.

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Happy Coding! 🚀**
