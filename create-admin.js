// Script tạo tài khoản admin cho AdminDashboardPage
// Chạy: node create-admin.js

import mongoose from "mongoose";

// User Schema (giống với model trong dự án)
const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Please provide an email.'],
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'Please provide a password.'],
  },
  username: {
    type: String,
    required: [true, 'Please provide a username.'],
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function createAdminUser() {
  try {
    console.log('🔗 Đang kết nối database...');
    
    // Kết nối database (thay đổi URI theo database của bạn)
    await mongoose.connect("mongodb+srv://tranduc2020tr_db_user:FSjYVppRAvNQ6xjY@cluster0.o329d2f.mongodb.net/dev?retryWrites=true&w=majority&appName=Cluster0");
    
    console.log('✅ Kết nối database thành công!');
    
    // Kiểm tra xem admin đã tồn tại chưa
    const existingAdmin = await User.findOne({ email: 'admin@phim.com' });
    
    if (existingAdmin) {
      console.log('⚠️  Tài khoản admin đã tồn tại!');
      console.log('📧 Email:', existingAdmin.email);
      console.log('👤 Username:', existingAdmin.username);
      console.log('🔑 Role:', existingAdmin.role);
      return;
    }
    
    // Tạo admin user mới
    const adminUser = new User({
      email: 'admin@phim.com',
      password: 'admin123456', // Mật khẩu đơn giản để test
      username: 'Admin Phim',
      role: 'admin'
    });
    
    await adminUser.save();
    
    console.log('🎉 Tạo tài khoản admin thành công!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📧 Email:    admin@phim.com');
    console.log('🔑 Password: admin123456');
    console.log('👤 Username: Admin Phim');
    console.log('🔐 Role:     admin');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('💡 Bạn có thể đăng nhập vào AdminDashboardPage với thông tin trên');
    
  } catch (error) {
    if (error.code === 11000) {
      console.log('❌ Tài khoản admin đã tồn tại với email này!');
    } else {
      console.error('❌ Lỗi khi tạo admin:', error.message);
    }
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Đã ngắt kết nối database');
  }
}

// Chạy script
createAdminUser();
