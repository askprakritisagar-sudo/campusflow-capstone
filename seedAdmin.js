import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';

try {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 8) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 8 characters) in backend/.env before running the seed command.');
  }
  await connectDB();
  const email = process.env.ADMIN_EMAIL.toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = 'admin';
    existing.name = process.env.ADMIN_NAME || existing.name;
    existing.password = process.env.ADMIN_PASSWORD;
    await existing.save();
    console.log(`Updated admin account: ${email}`);
  } else {
    await User.create({ name: process.env.ADMIN_NAME || 'Campus Administrator', email, password: process.env.ADMIN_PASSWORD, role: 'admin' });
    console.log(`Created admin account: ${email}`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
