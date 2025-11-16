# 🚀 START HERE - Complete Setup Guide

## ✅ Quick Start (3 Steps)

### Step 1: Start Backend Server
```bash
cd backend
npm start
```

**Wait for this output:**
```
✅ Doctor created successfully!
   Email: shivamgupta1046@gmail.com
   Password: Doctor@123
   Name: Dr. Shivam Gupta
   ID: [COPY THIS UUID]  ← Your Doctor ID!
```

### Step 2: Start Frontend (New Terminal)
```bash
cd frontend
npm run dev
```

### Step 3: Login
- Go to http://localhost:5173
- Email: `shivamgupta1046@gmail.com`
- Password: `Doctor@123`
- Role: Select "Doctor"
- Click "Login"

**Done!** 🎉

---

## 📋 Doctor Accounts

### Doctor 1: Dr. Shivam Gupta
```
Email:          shivamgupta1046@gmail.com
Password:       Doctor@123
Specialization: General Physician
Hospital:       City Hospital
```

### Doctor 2: Dr. Riya Kumari
```
Email:          riyakumari147369@gmail.com
Password:       Doctor@123
Specialization: Cardiologist
Hospital:       Heart Care Center
```

---

## 🔍 Get Doctor IDs

### Method 1: From Server Console (Easiest)
When you run `npm start`, the IDs are shown:
```
ID: 550e8400-e29b-41d4-a716-446655440000  ← Copy this!
```

### Method 2: Use Simple Script
```bash
cd backend
node show-doctor-ids.js
```

This shows all doctors and their IDs.

---

## 🆘 Troubleshooting

### Problem: Can't Login
**Check:**
1. Backend server is running (port 3000)
2. Frontend is running (port 5173)
3. Using correct email: `shivamgupta1046@gmail.com`
4. Using correct password: `Doctor@123`
5. Selected "Doctor" role

**Solution:**
```bash
# Terminal 1: Start backend
cd backend
npm start

# Terminal 2: Start frontend
cd frontend
npm run dev

# Then try logging in again
```

### Problem: "Cannot find package 'node-fetch'"
**Solution:** Use the simple script instead:
```bash
cd backend
node show-doctor-ids.js
```

### Problem: "No doctors found"
**Solution:** Start the server first:
```bash
cd backend
npm start
```
Doctors are created automatically on startup.

### Problem: Server won't start
**Solution:** Install dependencies:
```bash
cd backend
npm install
npm start
```

---

## 📁 Helpful Files

### Documentation:
- **START_HERE.md** (this file) - Quick start guide
- **SIMPLE_DOCTOR_ID_GUIDE.md** - How to get doctor IDs
- **DOCTOR_LOGIN_GUIDE.md** - Detailed troubleshooting
- **DOCTOR_ACCOUNTS.md** - Complete doctor info

### Scripts:
- **backend/show-doctor-ids.js** - Show doctors in database
- **backend/seed-doctors.js** - Auto-creates doctors (runs on server start)

---

## 🎯 Complete Workflow

### For Testing:

1. **Start Servers**
   ```bash
   # Terminal 1
   cd backend
   npm start

   # Terminal 2
   cd frontend
   npm run dev
   ```

2. **Register a Patient**
   - Go to http://localhost:5173
   - Click "Register"
   - Select "Patient"
   - Fill in details
   - Register

3. **Patient Finds Doctor**
   - Login as patient
   - Click "Find Doctors"
   - See both doctors listed
   - Click "Grant Access" on Dr. Shivam Gupta

4. **Doctor Sends Record**
   - Logout
   - Login as Dr. Shivam Gupta
   - Email: `shivamgupta1046@gmail.com`
   - Password: `Doctor@123`
   - Go to "Send Record"
   - Select patient from dropdown
   - Upload a file
   - Add notes
   - Send

5. **Patient Views Record**
   - Logout
   - Login as patient
   - Go to "Records"
   - See record from Dr. Shivam Gupta
   - Download and view

---

## ✅ Success Checklist

- [ ] Backend running on http://localhost:3000
- [ ] Frontend running on http://localhost:5173
- [ ] Doctors created (check backend console)
- [ ] Can login as doctor
- [ ] Can see doctor dashboard
- [ ] Patient can find doctors
- [ ] Patient can grant consent
- [ ] Doctor can see patient in consents
- [ ] Doctor can send records
- [ ] Patient can view received records

---

## 🎉 You're All Set!

Everything is configured and ready. Just follow the 3 steps at the top to get started.

### Quick Commands:
```bash
# Start backend
cd backend && npm start

# Start frontend (new terminal)
cd frontend && npm run dev

# Check doctors (new terminal)
cd backend && node show-doctor-ids.js
```

### Login Credentials:
```
Doctor 1: shivamgupta1046@gmail.com / Doctor@123
Doctor 2: riyakumari147369@gmail.com / Doctor@123
```

**Happy coding!** 🚀
