const API_URL = 'http://localhost:3000/api';

const doctors = [
  {
    email: 'shivamgupta1046@gmail.com',
    password: 'Doctor@123',
    name: 'Dr. Shivam Gupta',
    specialization: 'General Physician',
    hospital: 'City Hospital',
    phone: '+91-9876543210',
    bio: 'Experienced general physician with 10+ years of practice'
  },
  {
    email: 'riyakumari147369@gmail.com',
    password: 'Doctor@123',
    name: 'Dr. Riya Kumari',
    specialization: 'Cardiologist',
    hospital: 'Heart Care Center',
    phone: '+91-9876543211',
    bio: 'Specialist in cardiovascular diseases and heart health'
  }
];

async function registerDoctors() {
  console.log('\n🏥 Registering Doctor Accounts via API...\n');

  for (const doctor of doctors) {
    try {
      const response = await fetch(`${API_URL}/auth/register/doctor`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: doctor.email,
          password: doctor.password,
          name: doctor.name,
          specialization: doctor.specialization,
          hospital: doctor.hospital,
          phone: doctor.phone,
          bio: doctor.bio
        })
      });

      const data = await response.json();

      if (response.ok) {
        console.log(`✅ Doctor registered successfully!`);
        console.log(`   Email: ${doctor.email}`);
        console.log(`   Password: ${doctor.password}`);
        console.log(`   Name: ${doctor.name}`);
        console.log(`   ID: ${data.user.id}`);
        console.log(`   Specialization: ${doctor.specialization}\n`);
      } else {
        if (data.code === 'USER_EXISTS') {
          console.log(`⚠️  Doctor already exists: ${doctor.email}`);
          console.log(`   You can login with this account\n`);
        } else {
          console.log(`❌ Failed to register ${doctor.email}`);
          console.log(`   Error: ${data.error}\n`);
        }
      }
    } catch (error) {
      console.log(`❌ Error registering ${doctor.email}`);
      console.log(`   ${error.message}`);
      console.log(`   Make sure the backend server is running!\n`);
    }
  }

  console.log('✨ Registration process completed!\n');
  console.log('📋 Login Credentials:');
  console.log('   Doctor 1: shivamgupta1046@gmail.com / Doctor@123');
  console.log('   Doctor 2: riyakumari147369@gmail.com / Doctor@123\n');
  console.log('🌐 Login at: http://localhost:5173\n');
}

registerDoctors();
