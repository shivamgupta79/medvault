// Test script to verify doctor login
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

async function testDoctorLogin() {
  console.log('\n🧪 Testing Doctor Login Flow...\n');
  
  try {
    // Test 1: Login as doctor
    console.log('1️⃣ Attempting to login as doctor...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: 'shivamgupta1046@gmail.com',
      password: 'Doctor@123',
      role: 'doctor'
    });
    
    console.log('✅ Login successful!');
    console.log('Response data:', JSON.stringify(loginResponse.data, null, 2));
    console.log('\n📋 User Details:');
    console.log('   Token:', loginResponse.data.token ? '✓ Present' : '✗ Missing');
    console.log('   ID:', loginResponse.data.id);
    console.log('   Role:', loginResponse.data.role);
    console.log('   User Object:', JSON.stringify(loginResponse.data.user, null, 2));
    
    // Test 2: Verify role is 'doctor'
    console.log('\n2️⃣ Verifying role...');
    if (loginResponse.data.role === 'doctor') {
      console.log('✅ Role is correctly set to "doctor"');
    } else if (loginResponse.data.user?.role === 'doctor') {
      console.log('⚠️  Role is in user object, not at top level');
      console.log('   This might cause issues in frontend!');
    } else {
      console.log('❌ Role is NOT "doctor"!');
      console.log('   Actual role:', loginResponse.data.role || loginResponse.data.user?.role);
    }
    
    // Test 3: Try to access records with token
    console.log('\n3️⃣ Testing authenticated request...');
    const recordsResponse = await axios.get(`${API_URL}/records`, {
      headers: {
        'Authorization': `Bearer ${loginResponse.data.token}`
      }
    });
    console.log('✅ Authenticated request successful!');
    console.log('   Records count:', recordsResponse.data.records?.length || 0);
    
    console.log('\n✨ All tests passed!\n');
    
  } catch (error) {
    console.error('\n❌ Test failed!');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Error:', error.response.data);
    } else {
      console.error('Error:', error.message);
    }
    console.log('\n');
  }
}

testDoctorLogin();
