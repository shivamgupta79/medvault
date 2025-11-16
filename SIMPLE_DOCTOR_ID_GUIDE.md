# Simple Guide to Get Doctor IDs

## ✅ Easiest Method (Just 2 Steps!)

### Step 1: Start the Backend Server
```bash
cd backend
npm start
```

### Step 2: Look at the Console
You'll see this output:
```
✅ Doctor created successfully!
   Email: shivamgupta1046@gmail.com
   Password: Doctor@123
   Name: Dr. Shivam Gupta
   Specialization: General Physician
   Hospital: City Hospital
   ID: 550e8400-e29b-41d4-a716-446655440000  ← COPY THIS!

✅ Doctor created successfully!
   Email: riyakumari147369@gmail.com
   Password: Doctor@123
   Name: Dr. Riya Kumari
   Specialization: Cardiologist
   Hospital: Heart Care Center
   ID: 660e8400-e29b-41d4-a716-446655440001  ← COPY THIS!
```

**That's it!** The IDs are right there in the console output.

---

## 🔧 Alternative: Check After Server is Running

If the server is already running, open a new terminal:

```bash
cd backend
node show-doctor-ids.js
```

This will show all doctors and their IDs.

---

## 🚀 Quick Login Test

### Method 1: Use Frontend
1. Start backend: `cd backend && npm start`
2. Start frontend: `cd frontend && npm run dev`
3. Go to http://localhost:5173
4. Click "Login"
5. Select "Doctor" role
6. Email: `shivamgupta1046@gmail.com`
7. Password: `Doctor@123`
8. Click "Login"

### Method 2: Use API (PowerShell)
```powershell
$body = @{
    email = "shivamgupta1046@gmail.com"
    password = "Doctor@123"
    role = "doctor"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method Post -Body $body -ContentType "application/json"
```

This will return the doctor's ID in the response.

---

## 📋 Doctor Credentials

### Doctor 1: Dr. Shivam Gupta
```
Email:    shivamgupta1046@gmail.com
Password: Doctor@123
```

### Doctor 2: Dr. Riya Kumari
```
Email:    riyakumari147369@gmail.com
Password: Doctor@123
```

---

## ⚠️ Troubleshooting

### Error: "Cannot find package 'node-fetch'"
**Solution:** Use `show-doctor-ids.js` instead:
```bash
cd backend
node show-doctor-ids.js
```

### Error: "No doctors found"
**Solution:** Start the server first:
```bash
cd backend
npm start
```
Wait for "Doctor created successfully" messages.

### Error: "ECONNREFUSED"
**Solution:** Backend server is not running. Start it:
```bash
cd backend
npm start
```

---

## 💡 Pro Tips

1. **Keep it Simple:** Just start the server and read the console
2. **No Extra Scripts Needed:** The server output shows everything
3. **Use Email Instead:** You don't need IDs for most operations
4. **Find Doctors Page:** Shows all doctors automatically

---

## ✅ Summary

**To get doctor IDs:**
1. Run: `cd backend && npm start`
2. Read the console output
3. Copy the IDs shown

**To login:**
- Email: `shivamgupta1046@gmail.com`
- Password: `Doctor@123`
- Role: Doctor

**That's all you need!** 🎉
