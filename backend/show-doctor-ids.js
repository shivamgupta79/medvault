import { users } from './data/stores.js';

console.log('\n🔍 Checking Doctor Accounts in Database...\n');

const doctors = users.filter(u => u.role === 'doctor');

if (doctors.length === 0) {
  console.log('❌ No doctors found in database!');
  console.log('\n💡 Solution:');
  console.log('   1. Start the backend server: npm start');
  console.log('   2. The doctors will be created automatically');
  console.log('   3. Check the console output for their IDs\n');
} else {
  console.log(`✅ Found ${doctors.length} doctor(s) in database:\n`);
  
  doctors.forEach((doctor, index) => {
    console.log(`Doctor ${index + 1}:`);
    console.log(`   ID:             ${doctor.id}`);
    console.log(`   Name:           ${doctor.name}`);
    console.log(`   Email:          ${doctor.email}`);
    console.log(`   Specialization: ${doctor.specialization || 'N/A'}`);
    console.log(`   Hospital:       ${doctor.hospital || 'N/A'}`);
    console.log(`   Phone:          ${doctor.phone || 'N/A'}`);
    console.log(`   Created:        ${doctor.createdAt}\n`);
  });

  console.log('📋 Login Credentials:\n');
  doctors.forEach((doctor, index) => {
    console.log(`Doctor ${index + 1}: ${doctor.email} / Doctor@123`);
  });
  console.log('\n🌐 Login at: http://localhost:5173\n');
}

console.log('✨ Check completed!\n');
