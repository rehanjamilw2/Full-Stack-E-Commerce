import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import connectDB from '../config/db.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const fixAdminPassword = async () => {
  try {
    console.log('\n🔐 Fixing Admin Password...\n');

    // Find admin
    const admin = await User.findOne({ role: 'admin' });

    if (!admin) {
      console.log('❌ No admin user found!');
      console.log('Run: npm run create-admin\n');
      process.exit(1);
    }

    console.log('Found admin:', admin.email);

    // Create new password hash
    const newPassword = 'admin123';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    console.log('\n📝 Updating password...');

    // Update password directly in database
    await User.updateOne(
      { _id: admin._id },
      { $set: { password: hashedPassword } }
    );

    console.log('\n✅ Admin password fixed successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📧 Email:', admin.email);
    console.log('🔑 Password: admin123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.log('💡 Now you can login with this password.\n');
    console.log('🌐 Go to: http://localhost:5173/login\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
};

fixAdminPassword();
