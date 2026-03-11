# Full Stack E-Commerce - Phase 1 Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** (optional) - [Download](https://git-scm.com/)

## Installation Steps

### 1. Install MongoDB

#### Windows:
1. Download MongoDB Community Server from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the setup wizard
3. MongoDB will run as a Windows Service automatically

#### Verify MongoDB is running:
```bash
mongosh
```

### 2. Install Project Dependencies

Open a terminal/command prompt in the project root directory:

```bash
cd "C:\Users\rehan\Projects\Full Stack E-Commerce"
```

#### Install root dependencies:
```bash
npm install
```

#### Install backend dependencies:
```bash
cd backend
npm install
cd ..
```

#### Install frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

### 3. Setup Environment Variables

The `.env` files have already been created with default values. You can modify them if needed:

**Backend (.env):**
- `PORT=5000` - Backend server port
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV=development` - Environment mode

**Frontend (.env):**
- `VITE_API_URL` - Backend API URL

### 4. Seed the Database (Optional)

To populate the database with sample products and users:

```bash
cd backend
npm run seed
cd ..
```

This will create:
- **Admin User:** admin@eshop.com / admin123
- **Test User:** john@example.com / password123
- **12 Sample Products** across various categories

### 5. Run the Application

#### Option A: Run Both (Backend + Frontend) Together

From the root directory:
```bash
npm run dev
```

#### Option B: Run Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Backend will run on: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Frontend will run on: http://localhost:5173

## Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api
- **API Health Check:** http://localhost:5000/api/health

## Default Login Credentials

If you seeded the database:

### Admin Account:
- **Email:** admin@eshop.com
- **Password:** admin123

### Test User Account:
- **Email:** john@example.com
- **Password:** password123

### Or Create a New Account:
1. Click "Sign Up" on the navigation bar
2. Fill in your details
3. Start shopping!

## Features Implemented

✅ User Authentication (Signup/Login/Profile/Password Change)
✅ Product Browsing (List/Categories/Search/Filter)
✅ Product Details (Images/Description/Reviews/Ratings)
✅ Shopping Cart (Add/Remove/Update Quantity)
✅ Checkout System (Shipping Address/Payment Methods)
✅ Order Management (View Orders/Order Details/Status Tracking)

## Troubleshooting

### MongoDB Connection Error:
- Make sure MongoDB is running
- Check the `MONGODB_URI` in backend/.env

### Port Already in Use:
- Change the `PORT` in backend/.env
- Change the port in frontend/vite.config.js if needed

### Dependencies Installation Failed:
- Delete `node_modules` folders and `package-lock.json`
- Run `npm install` again

### Frontend Can't Connect to Backend:
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend/.env

## Project Structure

```
Full Stack E-Commerce/
├── backend/
│   ├── config/         # Database configuration
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware (auth, error)
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── utils/          # Utility functions
│   ├── .env            # Environment variables
│   └── server.js       # Entry point
├── frontend/
│   ├── public/         # Static assets
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── context/    # React context (Auth, Cart)
│   │   ├── pages/      # Page components
│   │   ├── services/   # API services
│   │   └── App.jsx     # Main app component
│   ├── .env            # Environment variables
│   └── package.json
└── README.md
```

## Next Steps (Phase 2)

- Admin Dashboard
- Payment Gateway Integration (Stripe/PayPal)
- Image Upload Functionality
- Email Notifications
- Wishlist Feature
- Product Recommendations
- Advanced Search & Filters

## Support

If you encounter any issues, please check:
1. All prerequisites are installed
2. MongoDB is running
3. Environment variables are set correctly
4. All dependencies are installed

For additional help, review the error messages in the console and check the MongoDB logs.
