# Pre-Configured Doctor Accounts

## 🏥 Doctor Accounts

The system automatically creates two doctor accounts when the backend server starts.

### Doctor 1: Dr. Shivam Gupta
```
Email:          shivamgupta1046@gmail.com
Password:       Doctor@123
Name:           Dr. Shivam Gupta
Specialization: General Physician
Hospital:       City Hospital
Phone:          +91-9876543210
Bio:            Experienced general physician with 10+ years of practice
```

### Doctor 2: Dr. Riya Kumari
```
Email:          riyakumari147369@gmail.com
Password:       Doctor@123
Name:           Dr. Riya Kumari
Specialization: Cardiologist
Hospital:       Heart Care Center
Phone:          +91-9876543211
Bio:            Specialist in cardiovascular diseases and heart health
```

---

## 🚀 How to Use

### 1. Start the Backend Server
```bash
cd backend
npm start
```

The doctors will be automatically created on server startup. You'll see:
```
✅ Doctor created successfully!
   Email: shivamgupta1046@gmail.com
   Password: Doctor@123
   Name: Dr. Shivam Gupta
   ...
```

### 2. Login as Doctor
- Go to `http://localhost:5173`
- Click "Login"
- Select "Doctor" role
- Enter email and password
- Click "Login"

### 3. Test Patient Connection
1. Register a patient account
2. Login as patient
3. Go to "Find Doctors"
4. You'll see both doctors listed
5. Click "Grant Access" to connect

---

## 🔄 Re-seeding

If you restart the server, the seed script will check if doctors already exist:
- ✅ If they exist: Shows existing doctor info
- ✅ If they don't exist: Creates them

This prevents duplicate accounts.

---

## 🔐 Security Notes

**Important**: These are test accounts with default passwords.

For production:
1. Change the passwords
2. Use environment variables for credentials
3. Implement proper password policies
4. Add email verification

---

## 📝 Customization

To modify doctor details, edit `backend/seed-doctors.js`:

```javascript
const doctors = [
  {
    email: 'your-email@example.com',
    password: 'YourPassword123',
    name: 'Dr. Your Name',
    specialization: 'Your Specialty',
    hospital: 'Your Hospital',
    phone: '+91-1234567890',
    bio: 'Your bio here'
  }
];
```

Then restart the server.

---

## 🧪 Testing Workflow

### Complete Test Flow:

1. **Start Backend**
   ```bash
   cd backend
   npm start
   ```
   ✅ Doctors are auto-created

2. **Start Frontend**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Register Patient**
   - Email: patient@test.com
   - Password: Patient@123
   - Name: Test Patient

4. **Login as Patient**
   - Find Doctors page
   - See both doctors
   - Grant access to Dr. Shivam Gupta

5. **Login as Dr. Shivam Gupta**
   - Email: shivamgupta1046@gmail.com
   - Password: Doctor@123
   - Go to Consents
   - See "Test Patient" in list
   - Send a record to patient

6. **Login as Patient Again**
   - Go to Records
   - See record from Dr. Shivam Gupta
   - Download and view

---

## 🎯 Quick Login Credentials

Copy-paste ready:

**Doctor 1:**
```
shivamgupta1046@gmail.com
Doctor@123
```

**Doctor 2:**
```
riyakumari147369@gmail.com
Doctor@123
```

---

## 🔍 Verification

To verify doctors were created:

### Method 1: Login Test
- Try logging in with the credentials above
- Should successfully login as doctor

### Method 2: API Test
```bash
# Login to get token
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "shivamgupta1046@gmail.com",
    "password": "Doctor@123",
    "role": "doctor"
  }'

# Get all doctors
curl http://localhost:3000/api/users/doctors \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Method 3: Frontend Test
- Go to "Find Doctors" page
- Should see both doctors listed

---

## 📊 Doctor Information Display

When patients search for doctors, they'll see:

**Dr. Shivam Gupta Card:**
- Avatar with initials "SG"
- Name: Dr. Shivam Gupta
- Email: shivamgupta1046@gmail.com
- Badge: General Physician
- Hospital: City Hospital
- Phone: +91-9876543210
- Bio: Experienced general physician...
- Button: "Grant Access"

**Dr. Riya Kumari Card:**
- Avatar with initials "RK"
- Name: Dr. Riya Kumari
- Email: riyakumari147369@gmail.com
- Badge: Cardiologist
- Hospital: Heart Care Center
- Phone: +91-9876543211
- Bio: Specialist in cardiovascular diseases...
- Button: "Grant Access"

---

## 🛠️ Troubleshooting

### Issue: Doctors not appearing
**Solution:**
- Check backend console for seed messages
- Verify server started successfully
- Check for any error messages

### Issue: Can't login
**Solution:**
- Verify email is exactly: `shivamgupta1046@gmail.com`
- Verify password is exactly: `Doctor@123`
- Check role is set to "doctor"
- Clear browser cache

### Issue: Duplicate doctors created
**Solution:**
- The seed script prevents duplicates
- If you see duplicates, restart the server
- Check backend logs for errors

---

## 📁 Related Files

- `backend/seed-doctors.js` - Seed script
- `backend/server.js` - Server with auto-seeding
- `backend/data/stores.js` - User storage
- `backend/services/authService.js` - Authentication

---

## ✅ Success Checklist

After starting the server, verify:
- [x] Backend console shows "Doctor created successfully"
- [x] Can login with doctor credentials
- [x] Doctors appear in "Find Doctors" page
- [x] Doctor profile shows correct information
- [x] Patients can grant consent to doctors
- [x] Doctors can see patient names in consents
- [x] Doctors can send records to patients

---

## 🎉 Ready to Use!

Your system now has two pre-configured doctor accounts ready for testing and demonstration. Patients can immediately find and connect with these doctors without any additional setup.
