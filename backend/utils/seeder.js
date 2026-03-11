import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import connectDB from '../config/db.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@eshop.com',
    password: 'admin123',
    role: 'admin',
    phone: '1234567890',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'user',
    phone: '0987654321',
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'user',
    phone: '1122334455',
  },
];

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.',
    price: 199.99,
    discountPrice: 149.99,
    category: 'Electronics',
    images: [
      { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop' },
    ],
    stock: 50,
    brand: 'AudioTech',
    featured: true,
    reviews: [
      {
        name: 'John Doe',
        rating: 5,
        comment: 'Excellent sound quality and comfortable to wear for long periods!',
      },
    ],
  },
  {
    name: 'Smart Watch Pro',
    description: 'Advanced smartwatch with heart rate monitoring, GPS, fitness tracking, and 7-day battery life. Stay connected and track your fitness goals.',
    price: 299.99,
    discountPrice: 249.99,
    category: 'Electronics',
    images: [
      { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop' },
    ],
    stock: 30,
    brand: 'TechWear',
    featured: true,
    reviews: [
      {
        name: 'Jane Smith',
        rating: 4,
        comment: 'Great features but battery could be better.',
      },
    ],
  },
  {
    name: 'Premium Cotton T-Shirt',
    description: '100% organic cotton t-shirt with a comfortable fit. Available in multiple colors. Perfect for casual wear.',
    price: 39.99,
    discountPrice: 29.99,
    category: 'Clothing',
    images: [
      { url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop' },
    ],
    stock: 100,
    brand: 'ComfortWear',
    featured: true,
  },
  {
    name: 'Running Shoes Elite',
    description: 'Lightweight running shoes with advanced cushioning technology. Designed for professional athletes and running enthusiasts.',
    price: 159.99,
    discountPrice: 129.99,
    category: 'Sports',
    images: [
      { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop' },
    ],
    stock: 45,
    brand: 'SportMax',
    featured: true,
    reviews: [
      {
        name: 'Mike Johnson',
        rating: 5,
        comment: 'Best running shoes I have ever owned!',
      },
    ],
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Eco-friendly insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof design.',
    price: 34.99,
    discountPrice: 24.99,
    category: 'Sports',
    images: [
      { url: 'https://images.unsplash.com/photo-1602143407151-011141951e7a?w=500&h=500&fit=crop' },
    ],
    stock: 80,
    brand: 'EcoLife',
    featured: false,
  },
  {
    name: 'Laptop Stand Adjustable',
    description: 'Ergonomic aluminum laptop stand with adjustable height and angle. Improves posture and reduces neck strain.',
    price: 59.99,
    discountPrice: 44.99,
    category: 'Electronics',
    images: [
      { url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop' },
    ],
    stock: 60,
    brand: 'ErgoDesk',
    featured: false,
  },
  {
    name: 'The Great Gatsby - Classic Novel',
    description: 'F. Scott Fitzgerald\'s masterpiece about the American Dream. A timeless classic that continues to captivate readers.',
    price: 14.99,
    discountPrice: 9.99,
    category: 'Books',
    images: [
      { url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop' },
    ],
    stock: 200,
    brand: 'Classic Books',
    featured: false,
  },
  {
    name: 'Organic Face Cream',
    description: 'Natural and organic face cream with SPF 30. Hydrates and protects your skin from harmful UV rays.',
    price: 49.99,
    discountPrice: 39.99,
    category: 'Beauty',
    images: [
      { url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop' },
    ],
    stock: 70,
    brand: 'NaturalGlow',
    featured: true,
  },
  {
    name: 'Modern Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and color temperature. USB charging port and touch control.',
    price: 69.99,
    discountPrice: 54.99,
    category: 'Home & Kitchen',
    images: [
      { url: 'https://images.unsplash.com/photo-1534073828943-f801091a7d58?w=500&h=500&fit=crop' },
    ],
    stock: 40,
    brand: 'BrightHome',
    featured: false,
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Extra thick yoga mat with non-slip surface. Includes carrying strap. Perfect for yoga, pilates, and floor exercises.',
    price: 44.99,
    discountPrice: 34.99,
    category: 'Sports',
    images: [
      { url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop' },
    ],
    stock: 55,
    brand: 'FitLife',
    featured: false,
  },
  {
    name: 'Wireless Gaming Mouse',
    description: 'High-precision wireless gaming mouse with RGB lighting, programmable buttons, and 70-hour battery life.',
    price: 79.99,
    discountPrice: 59.99,
    category: 'Electronics',
    images: [
      { url: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop' },
    ],
    stock: 35,
    brand: 'GamePro',
    featured: true,
  },
  {
    name: 'Denim Jacket Classic',
    description: 'Timeless denim jacket with a modern fit. Made from premium denim for durability and comfort.',
    price: 89.99,
    discountPrice: 69.99,
    category: 'Clothing',
    images: [
      { url: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&h=500&fit=crop' },
    ],
    stock: 25,
    brand: 'UrbanStyle',
    featured: false,
  },
];

// Import data function
const importData = async () => {
  try {
    // Clear existing data
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // Create users
    const createdUsers = await User.insertMany(users);
    console.log('✅ Users imported successfully');

    // Create products
    await Product.insertMany(products);
    console.log('✅ Products imported successfully');

    console.log('🎉 Data imported successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error importing data:', error);
    process.exit(1);
  }
};

// Destroy data function
const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('🗑️  Data destroyed successfully');
    process.exit();
  } catch (error) {
    console.error('❌ Error destroying data:', error);
    process.exit(1);
  }
};

// Check command line arguments
if (process.argv[2] === '--destroy') {
  destroyData();
} else {
  importData();
}
