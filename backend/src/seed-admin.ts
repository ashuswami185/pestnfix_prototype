import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectMongo } from './lib/mongo.js';
import { AdminModel } from './models/Admin.js';

async function seedAdmin() {
  try {
    await connectMongo();
    console.log('Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await AdminModel.findOne({ email: 'admin@pestnfix.com' });
    
    if (existingAdmin) {
      console.log('Admin already exists!');
      console.log('Email: admin@pestnfix.com');
      process.exit(0);
    }

    // Create admin
    const passwordHash = await bcrypt.hash('admin123456', 10);
    
    await AdminModel.create({
      email: 'admin@pestnfix.com',
      passwordHash,
      name: 'Admin User',
      role: 'super_admin',
      isActive: true,
    });

    console.log('✅ Admin created successfully!');
    console.log('Email: admin@pestnfix.com');
    console.log('Password: admin123456');
    console.log('\n⚠️  IMPORTANT: Please change the password after first login!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
}

seedAdmin();

