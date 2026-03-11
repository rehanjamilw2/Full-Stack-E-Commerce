import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import connectDB from '../config/db.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const checkAdmin = async () => {
  try {
    console.log('\n🔍 Checking for admin users...\n');

    // Find all admins
    const admins = await User.find({ role: 'admin' });

    if (admins.length === 0) {
      console.log('❌ No admin users found in database!');
      console.log('\n📝 Creating default admin...\n');

      // Create default admin
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@eshop.com',
        password: hashedPassword,
        phone: '1234567890',
        role: 'admin',
        isVerified: true,
        isBanned: false,
      });

      console.log('✅ Admin created successfully!');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('📧 Email:', admin.email);
      console.log('🔑 Password: admin123');
      console.log('👤 Name:', admin.name);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    } else {
      console.log('✅ Found', admins.length, 'admin user(s):\n');
      admins.forEach((admin, index) => {
        console.log(`${index + 1}. Name: ${admin.name}`);
        console.log(`   Email: ${admin.email}`);
        console.log(`   Role: ${admin.role}`);
        console.log(`   Verified: ${admin.isVerified}`);
        console.log('   ───────────────────────────────');
      });
      console.log('\n💡 You can login with any of these admin accounts.');
      console.log('   Default password: admin123\n');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
};

checkAdmin();
