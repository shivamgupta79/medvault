# Doctor Login Guide - Troubleshooting

## 🚨 Issue: Cannot Login as Doctor

If you're having trouble logging in with `shivamgupta1046@gmail.com` and `Doctor@123`, follow these steps:

---

## ✅ Step 1: Start the Backend Server

The doctors are created automatically when the backend starts.

```bash
cd backend
npm start
```

**Expected Output:**
```
🚀 MedVault Backend Server running on http://localhost:3000
📡 API endpoints available at http://localhost:3000/api
🏥 Health check: http://localhost:3000/api/health

🏥 Seeding Doctor Accounts...

✅ Doctor created successfully!
   Email: shivamgupta1046@gmail.com
   Password: Doctor@123
   Name: Dr. Shivam Gupta
   Specialization: General Physician
   Hospital: City Hospital
   ID: [some-uuid]

✅ Doctor created successfully!
   Email: riyakumari147369@gmail.com
   Password: Doctor@123
   Name: Dr. Riya Kumari
   Specialization: Cardiologist
   Hospital: Heart Care Center
   ID: [some-uuid]
```

---

## ✅ Step 2: Verify Doctors Were Created

Run the check script:

```bash
cd backend
node check-doctors.js
```

**Expected Output:**
```
✅ Login successful for: shivamgupta1046@gmail.com
   Name: Dr. Shivam Gupta
   ID: [uuid]
   Role: doctor
```

---

## ✅ Step 3: Manual Registration (If Auto-Seed Failed)

If the doctors weren't created automatically, register them manually:

```bash
cd backend
node register-doctors-manual.js
```

This will register both doctors via the API.

---

## ✅ Step 4: Start Frontend and Login

```bash
cd frontend
npm run dev
```

Then:
1. Go to http://localhost:5173
2. Click "Login"
3. Select "Doctor" role
4. Email: `shivamgupta1046@gmail.com`
5. Password: `Doctor@123`
6. Click "Login"

---

## 🔍 Troubleshooting

### Problem 1: Backend Not Running
**Symptom:** Can't access http://localhost:3000

**Solution:**
```bash
cd backend
npm install  # Install dependencies first
npm start    # Start server
```

### Problem 2: Doctors Not Created
**Symptom:** No "Doctor created successfully" message

**Solution:**
```bash
# Stop the server (Ctrl+C)
# Run manual registration
node register-doctors-manual.js
# Start server again
npm start
```

### Problem 3: "Invalid Credentials" Error
**Possible Causes:**
- Wrong email (check for typos)
- Wrong password (case-sensitive)
- Wrong role selected
- Doctor not registered yet

**Solution:**
1. Verify email is exactly: `shivamgupta1046@gmail.com`
2. Verify password is exactly: `Doctor@123`
3. Ensure "Doctor" role is selected
4. Run `node check-doctors.js` to verify account exists

### Problem 4: "User Already Exists"
**This is actually GOOD!** It means the doctor is already registered.

**Solution:**
- Just login with the credentials
- Email: `shivamgupta1046@gmail.com`
- Password: `Doctor@123`

---

## 📋 Quick Commands Reference

### Check if Backend is Running
```bash
curl http://localhost:3000/api/health
```
Should return: `{"status":"ok","message":"MedVault API is running"}`

### Check if Doctors Exist
```bash
cd backend
node check-doctors.js
```

### Register Doctors Manually
```bash
cd backend
node register-doctors-manual.js
```

### Test Login via API
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "shivamgupta1046@gmail.com",
    "password": "Doctor@123",
    "role": "doctor"
  }'
```

Should return a token and user info.

---

## 🎯 Complete Setup Process

### First Time Setup:

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

2. **Start Backend**
   ```bash
   cd backend
   npm start
   ```
   Wait for "Doctor created successfully" messages

3. **Start Frontend** (in new terminal)
   ```bash
   cd frontend
   npm run dev
   ```

4. **Login**
   - Go to http://localhost:5173
   - Login as doctor with credentials above

---

## 🔐 Doctor Credentials

### Doctor 1: Dr. Shivam Gupta
```
Email:    shivamgupta1046@gmail.com
Password: Doctor@123
Role:     doctor
```

### Doctor 2: Dr. Riya Kumari
```
Email:    riyakumari147369@gmail.com
Password: Doctor@123
Role:     doctor
```

---

## 🆘 Still Can't Login?

### Check These:

1. **Backend Server Running?**
   - Check terminal for errors
   - Visit http://localhost:3000/api/health
   - Should see "ok" status

2. **Frontend Connected?**
   - Check browser console (F12)
   - Look for network errors
   - Verify API calls go to localhost:3000

3. **Correct Credentials?**
   - Email: `shivamgupta1046@gmail.com` (no spaces)
   - Password: `Doctor@123` (case-sensitive)
   - Role: Select "Doctor" from dropdown

4. **Account Exists?**
   - Run: `node check-doctors.js`
   - Should show login success
   - If not, run: `node register-doctors-manual.js`

5. **Browser Issues?**
   - Clear browser cache
   - Try incognito/private mode
   - Try different browser

---

## 📞 Get Doctor IDs

To get the doctor IDs (UUIDs), run:

```bash
cd backend
node check-doctors.js
```

This will show:
```
Doctor 1:
   ID: 550e8400-e29b-41d4-a716-446655440000
   Name: Dr. Shivam Gupta
   Email: shivamgupta1046@gmail.com
   ...
```

Copy the ID from there.

---

## ✅ Success Checklist

- [ ] Backend server is running (port 3000)
- [ ] Frontend is running (port 5173)
- [ ] Doctors were created (check backend console)
- [ ] Can access http://localhost:3000/api/health
- [ ] Can access http://localhost:5173
- [ ] Using correct email: shivamgupta1046@gmail.com
- [ ] Using correct password: Doctor@123
- [ ] Selected "Doctor" role in login form
- [ ] No errors in browser console
- [ ] No errors in backend console

---

## 🎉 Once Logged In

After successful login, you should see:
- Doctor Dashboard
- Your name in the navbar
- "Send Record" option
- "Consents" showing patients who granted access
- "Records" page
- "Audit Logs" page

---

## 💡 Pro Tips

1. **Keep Backend Running:** Don't close the backend terminal
2. **Check Console:** Always check browser console (F12) for errors
3. **Use Check Script:** Run `check-doctors.js` to verify accounts
4. **Manual Registration:** Use `register-doctors-manual.js` if auto-seed fails
5. **Copy-Paste Credentials:** Avoid typos by copy-pasting from this guide

---

## 📁 Helper Scripts Created

1. **backend/seed-doctors.js** - Auto-creates doctors on server start
2. **backend/register-doctors-manual.js** - Manual registration via API
3. **backend/check-doctors.js** - Verify doctors exist and get IDs

Use these scripts to manage doctor accounts!
