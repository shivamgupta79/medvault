const API_URL = 'http://localhost:3000/api';

async function checkDoctors() {
  console.log('\n🔍 Checking Doctor Accounts...\n');

  // First, try to login to get a token
  const testLogin = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
          role: 'doctor'
        })
      });

      const data = await response.json();

      if (response.ok) {
        console.log(`✅ Login successful for: ${email}`);
        console.log(`   Name: ${data.user.name}`);
        console.log(`   ID: ${data.user.id}`);
        console.log(`   Role: ${data.user.role}`);
        console.log(`   Token: ${data.token.substring(0, 20)}...\n`);
        return data.token;
      } else {
        console.log(`❌ Login failed for: ${email}`);
        console.log(`   Error: ${data.error}`);
        console.log(`   Code: ${data.code}\n`);
        return null;
      }
    } catch (error) {
      console.log(`❌ Error checking ${email}`);
      console.log(`   ${error.message}`);
      console.log(`   Make sure the backend server is running!\n`);
      return null;
    }
  };

  // Test both doctors
  const doctor1Token = await testLogin('shivamgupta1046@gmail.com', 'Doctor@123');
  const doctor2Token = await testLogin('riyakumari147369@gmail.com', 'Doctor@123');

  // If we got a token, fetch all doctors
  if (doctor1Token || doctor2Token) {
    const token = doctor1Token || doctor2Token;
    try {
      const response = await fetch(`${API_URL}/users/doctors`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        console.log(`📋 All Doctors in System (${data.count} total):\n`);
        data.doctors.forEach((doc, index) => {
          console.log(`Doctor ${index + 1}:`);
          console.log(`   ID: ${doc.id}`);
          console.log(`   Name: ${doc.name}`);
          console.log(`   Email: ${doc.email}`);
          console.log(`   Specialization: ${doc.specialization}`);
          console.log(`   Hospital: ${doc.hospital}`);
          console.log(`   Phone: ${doc.phone}\n`);
        });
      }
    } catch (error) {
      console.log(`❌ Error fetching doctors list: ${error.message}\n`);
    }
  }

  console.log('✨ Check completed!\n');
}

checkDoctors();
