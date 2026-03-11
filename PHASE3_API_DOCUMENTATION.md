# 📚 Complete API Documentation - Phase 3

## Backend Features Overview

### ✅ Implemented Features:
- 🔐 **Authentication** - Login/Signup API with JWT
- 🗄 **Database (MongoDB)** - Users, Products, Orders, Messages collections
- 📧 **Contact System** - Message submission and management
- 🛍️ **Product Management** - Full CRUD operations
- 📦 **Order Management** - Order creation and tracking
- 👥 **User Management** - Admin user controls

---

## 🔐 Authentication APIs

### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"  // Optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "jwt_token_here"
  }
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "jwt_token_here"
  }
}
```

### Get Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer {token}
```

### Update Profile (Protected)
```http
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "9876543210",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}
```

### Change Password (Protected)
```http
PUT /api/auth/change-password
Authorization: Bearer {token}
Content-Type: application/json

{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword123"
}
```

---

## 📦 Product APIs

### Get All Products (With Filters)
```http
GET /api/products?category=Electronics&search=laptop&minPrice=100&maxPrice=1000&sort=price-low&page=1&limit=12
```

**Query Parameters:**
- `category` - Filter by category
- `search` - Search in name, description, brand
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `minRating` - Minimum rating filter
- `sort` - Sort by: price-low, price-high, rating, newest, popular
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)

**Response:**
```json
{
  "success": true,
  "count": 12,
  "total": 100,
  "page": 1,
  "totalPages": 9,
  "data": [
    {
      "_id": "product_id",
      "name": "Product Name",
      "description": "Product description",
      "price": 99.99,
      "discountPrice": 79.99,
      "category": "Electronics",
      "images": [{"url": "image_url", "publicId": "image_id"}],
      "stock": 50,
      "averageRating": 4.5,
      "numReviews": 10,
      "brand": "Brand Name"
    }
  ]
}
```

### Get Product by ID
```http
GET /api/products/:id
```

### Get Categories
```http
GET /api/products/categories
```

**Response:**
```json
{
  "success": true,
  "count": 9,
  "data": ["Electronics", "Clothing", "Books", "Home & Kitchen", ...]
}
```

### Get Featured Products
```http
GET /api/products/featured
```

### Add Review (Protected)
```http
POST /api/products/:id/reviews
Authorization: Bearer {token}
Content-Type: application/json

{
  "rating": 5,
  "comment": "Great product!"
}
```

---

## 🛒 Order APIs

### Create Order (Protected)
```http
POST /api/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "orderItems": [
    {
      "name": "Product Name",
      "quantity": 2,
      "image": "image_url",
      "price": 99.99,
      "product": "product_id"
    }
  ],
  "shippingAddress": {
    "fullName": "John Doe",
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phone": "1234567890"
  },
  "paymentMethod": "COD"  // COD, Stripe, PayPal, Card
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "_id": "order_id",
    "orderItems": [...],
    "shippingAddress": {...},
    "itemsPrice": 199.98,
    "shippingPrice": 0,
    "taxPrice": 19.998,
    "totalPrice": 219.978,
    "orderStatus": "Pending",
    "isPaid": false
  }
}
```

### Get My Orders (Protected)
```http
GET /api/orders
Authorization: Bearer {token}
```

### Get Order by ID (Protected)
```http
GET /api/orders/:id
Authorization: Bearer {token}
```

### Cancel Order (Protected)
```http
PUT /api/orders/:id/cancel
Authorization: Bearer {token}
```

### Mark Order as Paid (Protected)
```http
PUT /api/orders/:id/pay
Authorization: Bearer {token}
Content-Type: application/json

{
  "id": "payment_id",
  "status": "COMPLETED",
  "updateTime": "2024-01-01T00:00:00Z",
  "emailAddress": "john@example.com"
}
```

---

## 📧 Contact/Message APIs

### Submit Contact Message (Public)
```http
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",  // Optional
  "subject": "Product Inquiry",
  "message": "I have a question about..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Your message has been sent successfully! We will get back to you soon.",
  "data": {
    "_id": "message_id",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Product Inquiry",
    "message": "I have a question about...",
    "status": "new",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

### Get All Messages (Admin Only)
```http
GET /api/contact?status=new&search=john&page=1&limit=10
Authorization: Bearer {admin_token}
```

**Query Parameters:**
- `status` - Filter by: new, read, replied, archived
- `search` - Search in name, email, subject
- `page` - Page number
- `limit` - Items per page

### Get Message by ID (Admin Only)
```http
GET /api/contact/:id
Authorization: Bearer {admin_token}
```

### Reply to Message (Admin Only)
```http
PUT /api/contact/:id/reply
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "adminReply": "Thank you for your message. We will..."
}
```

### Update Message Status (Admin Only)
```http
PUT /api/contact/:id/status
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "status": "replied"  // new, read, replied, archived
}
```

### Delete Message (Admin Only)
```http
DELETE /api/contact/:id
Authorization: Bearer {admin_token}
```

### Get Contact Statistics (Admin Only)
```http
GET /api/contact/stats/overview
Authorization: Bearer {admin_token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalMessages": 150,
    "newMessages": 10,
    "readMessages": 20,
    "repliedMessages": 100,
    "archivedMessages": 20,
    "monthlyMessages": 45
  }
}
```

---

## 👥 Admin APIs

### Get Dashboard Statistics (Admin Only)
```http
GET /api/admin/stats
Authorization: Bearer {admin_token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 500,
    "totalProducts": 150,
    "totalOrders": 1200,
    "totalRevenue": "125000.00",
    "monthlyOrders": 85,
    "monthlyRevenue": "15000.00",
    "recentOrders": [...],
    "lowStockProducts": [...],
    "ordersByStatus": [
      {"_id": "Pending", "count": 10},
      {"_id": "Processing", "count": 25},
      ...
    ]
  }
}
```

### Get All Users (Admin Only)
```http
GET /api/admin/users?role=user&search=john&page=1&limit=10
Authorization: Bearer {admin_token}
```

### Update User (Admin Only)
```http
PUT /api/admin/users/:id
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "Updated Name",
  "role": "admin",  // user or admin
  "isVerified": true,
  "phone": "9876543210",
  "address": {...}
}
```

### Ban/Unban User (Admin Only)
```http
PUT /api/admin/users/:id/ban
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "isBanned": true  // true to ban, false to unban
}
```

### Delete User (Admin Only)
```http
DELETE /api/admin/users/:id
Authorization: Bearer {admin_token}
```

---

## 🛍️ Admin Product APIs

### Get All Products (Admin View)
```http
GET /api/admin/products?search=laptop&category=Electronics&status=active&page=1&limit=10
Authorization: Bearer {admin_token}
```

### Create Product (Admin Only)
```http
POST /api/admin/products
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "price": 99.99,
  "discountPrice": 79.99,
  "category": "Electronics",
  "stock": 50,
  "brand": "Brand Name",
  "featured": true,
  "isActive": true,
  "images": [
    {"url": "/uploads/image1.jpg", "publicId": "image1.jpg"}
  ]
}
```

### Update Product (Admin Only)
```http
PUT /api/admin/products/:id
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "Updated Product Name",
  "price": 89.99,
  "stock": 100,
  "featured": false
}
```

### Delete Product (Admin Only)
```http
DELETE /api/admin/products/:id
Authorization: Bearer {admin_token}
```

### Upload Product Image (Admin Only)
```http
POST /api/admin/products/upload
Authorization: Bearer {admin_token}
Content-Type: multipart/form-data

FormData:
- image: [file]
```

**Response:**
```json
{
  "success": true,
  "data": {
    "url": "/uploads/image-1234567890.jpg",
    "publicId": "image-1234567890.jpg"
  }
}
```

---

## 📊 Database Collections

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, lowercase),
  password: String (hashed),
  phone: String,
  avatar: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  role: String (user/admin),
  isVerified: Boolean,
  isBanned: Boolean,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  discountPrice: Number,
  category: String,
  images: [{
    url: String,
    publicId: String
  }],
  stock: Number,
  sold: Number,
  reviews: [{
    user: ObjectId (ref: User),
    name: String,
    rating: Number (1-5),
    comment: String,
    createdAt: Date
  }],
  averageRating: Number (0-5),
  numReviews: Number,
  brand: String,
  sku: String (unique),
  isActive: Boolean,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  orderItems: [{
    name: String,
    quantity: Number,
    image: String,
    price: Number,
    product: ObjectId (ref: Product)
  }],
  shippingAddress: {
    fullName: String,
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    phone: String
  },
  paymentMethod: String (COD/Stripe/PayPal/Card),
  paymentResult: {
    id: String,
    status: String,
    updateTime: String,
    emailAddress: String
  },
  itemsPrice: Number,
  taxPrice: Number,
  shippingPrice: Number,
  totalPrice: Number,
  orderStatus: String (Pending/Processing/Shipped/Delivered/Cancelled),
  isPaid: Boolean,
  paidAt: Date,
  isDelivered: Boolean,
  deliveredAt: Date,
  trackingNumber: String,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Messages Collection (NEW!)
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  status: String (new/read/replied/archived),
  adminReply: String,
  repliedAt: Date,
  repliedBy: ObjectId (ref: User),
  ipAddress: String,
  userAgent: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔒 Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Token Expiry:
- Default: 30 days
- Configured via `JWT_EXPIRE` environment variable

### Admin Endpoints:
Require admin role in addition to valid JWT token.

---

## 📝 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized, token failed"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Not authorized as admin"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## 🚀 Rate Limiting

- **Window:** 15 minutes
- **Max Requests:** 100 per IP
- **Endpoint:** `/api/*`

---

## 📧 Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=30d

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Payment (Optional)
STRIPE_SECRET_KEY=your_stripe_key
```

---

## 🎯 API Testing Examples

### Using cURL:

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Get Products:**
```bash
curl http://localhost:5000/api/products
```

**Submit Contact Message:**
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","subject":"Inquiry","message":"Hello!"}'
```

---

**Phase 3 Complete! All backend features are implemented and documented!** 🎉
