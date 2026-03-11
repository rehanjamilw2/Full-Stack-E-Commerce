const testAdminLogin = async () => {
  try {
    console.log('\n🔐 Testing Admin Login...\n');
    
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'rehan@gmail.com',
        password: 'admin123'
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    console.log('✅ Login Successful!\n');
    console.log('Response:', JSON.stringify(data, null, 2));
    console.log('\n📧 Email:', data.data.email);
    console.log('👤 Name:', data.data.name);
    console.log('🔑 Role:', data.data.role);
    console.log('🎫 Token:', data.data.token.substring(0, 50) + '...');
    console.log('\n✅ Admin login is working correctly!\n');
    console.log('📝 You can now login at: http://localhost:5173/login\n');
    console.log('   Email: rehan@gmail.com');
    console.log('   Password: admin123\n');
    
  } catch (error) {
    console.error('❌ Login Failed!\n');
    console.error('Error:', error.message);
    console.error('\n💡 Make sure backend is running on port 5000');
    console.error('   Run: npm run dev\n');
  }
};

testAdminLogin();
