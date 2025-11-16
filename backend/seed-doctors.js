import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { addUser, findUserByEmail } from './data/stores.js';

// Seed doctors
async function seedDoctors() {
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

  console.log('\n🏥 Seeding Doctor Accounts...\n');

  for (const doctorData of doctors) {
    // Check if doctor already exists
    const existing = findUserByEmail(doctorData.email);
    if (existing) {
      console.log(`⚠️  Doctor already exists: ${doctorData.email}`);
      console.log(`   Name: ${existing.name}`);
      console.log(`   ID: ${existing.id}\n`);
      continue;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(doctorData.password, 10);

    // Create doctor user
    const doctor = {
      id: uuidv4(),
      email: doctorData.email,
      password: hashedPassword,
      role: 'doctor',
      name: doctorData.name,
      specialization: doctorData.specialization,
      hospital: doctorData.hospital,
      phone: doctorData.phone,
      bio: doctorData.bio,
      createdAt: new Date()
    };

    addUser(doctor);

    console.log(`✅ Doctor created successfully!`);
    console.log(`   Email: ${doctor.email}`);
    console.log(`   Password: ${doctorData.password}`);
    console.log(`   Name: ${doctor.name}`);
    console.log(`   Specialization: ${doctor.specialization}`);
    console.log(`   Hospital: ${doctor.hospital}`);
    console.log(`   ID: ${doctor.id}\n`);
  }

  console.log('✨ Doctor seeding completed!\n');
  console.log('📋 Login Credentials:');
  console.log('   Doctor 1: shivamgupta1046@gmail.com / Doctor@123');
  console.log('   Doctor 2: riyakumari147369@gmail.com / Doctor@123\n');
}

export default seedDoctors;
