# 🚀 Quick Start Guide - E-Commerce Website

## Prerequisites

Make sure you have installed:
- **Node.js** (v18 or higher)
- **MongoDB** (v6 or higher)

## Installation (Quick Steps)

### 1. Install Dependencies
```bash
# Open terminal in project root
cd "C:\Users\rehan\Projects\Full Stack E-Commerce"

# Install all dependencies (root + backend + frontend)
npm install
cd backend && npm install
cd ../frontend && npm install
cd ../..
```

### 2. Seed Database (First Time Only)
```bash
cd backend
npm run seed
cd ..
```

This creates:
- **Admin:** admin@eshop.com / admin123
- **Test User:** john@example.com / password123
- **12 Sample Products**

### 3. Run the Application
```bash
# From root directory - runs both backend & frontend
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

## Access the Application

### Customer Side:
- **Website:** http://localhost:5173
- **Login:** http://localhost:5173/login
- **Products:** http://localhost:5173/products
- **Cart:** http://localhost:5173/cart

### Admin Panel:
- **Dashboard:** http://localhost:5173/admin/dashboard
- **Products:** http://localhost:5173/admin/products
- **Orders:** http://localhost:5173/admin/orders
- **Users:** http://localhost:5173/admin/users

## Default Login Credentials

### Admin Account:
```
Email: admin@eshop.com
Password: admin123
```

### Test User Account:
```
Email: john@example.com
Password: password123
```

## Testing Features

### As a Customer:
1. Register new account or login
2. Browse products
3. Add items to cart
4. Complete checkout
5. View orders

### As an Admin:
1. Login with admin credentials
2. Navigate to /admin/dashboard
3. Manage products (add, edit, delete)
4. Upload product images
5. Update order statuses
6. Manage users

## Troubleshooting

### MongoDB Connection Error:
```bash
# Make sure MongoDB is running
mongosh
```

### Port Already in Use:
- Backend (5000): Change PORT in backend/.env
- Frontend (5173): Change port in frontend/vite.config.js

### Dependencies Issue:
```bash
# Delete node_modules and reinstall
rm -rf backend/node_modules frontend/node_modules node_modules
npm install
cd backend && npm install
cd ../frontend && npm install
```

## Project Structure

```
Full Stack E-Commerce/
├── backend/              # Express API Server
│   ├── controllers/      # Business logic
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth, upload, error
│   ├── uploads/         # Product images
│   └── server.js        # Entry point
├── frontend/            # React App
│   └── src/
│       ├── components/  # Reusable UI
│       ├── pages/       # All pages
│       ├── context/     # State management
│       └── services/    # API calls
└── Documentation files
```

## API Endpoints

### Customer APIs:
```
POST   /api/auth/register       # Register
POST   /api/auth/login          # Login
GET    /api/products            # Get products
GET    /api/products/:id        # Get product
POST   /api/orders              # Create order
GET    /api/orders              # Get my orders
```

### Admin APIs:
```
GET    /api/admin/stats              # Dashboard stats
GET    /api/admin/users              # Get all users
PUT    /api/admin/users/:id/ban      # Ban user
GET    /api/admin/products           # Get products (admin)
POST   /api/admin/products           # Create product
PUT    /api/admin/products/:id       # Update product
DELETE /api/admin/products/:id       # Delete product
POST   /api/admin/products/upload    # Upload image
```

## Features Checklist

### Phase 1 (Customer Side) ✅
- [x] User Authentication
- [x] Product Browsing
- [x] Product Details
- [x] Shopping Cart
- [x] Checkout
- [x] Order Management

### Phase 2 (Admin Panel) ✅
- [x] Admin Dashboard
- [x] Product Management
- [x] Order Management
- [x] User Management
- [x] Image Upload
- [x] Analytics

## Next Steps

After running the application:

1. **Test Customer Features:**
   - Register new account
   - Browse products
   - Add to cart
   - Place order

2. **Test Admin Features:**
   - Login as admin
   - View dashboard
   - Add new product
   - Upload images
   - Update order status

3. **Customize:**
   - Change store name in settings
   - Update colors
   - Add your products
   - Configure payment gateways

## Support

For issues:
1. Check console logs
2. Verify MongoDB connection
3. Ensure .env files are correct
4. Review API responses in Network tab

---

**Happy Coding! 🎉**
