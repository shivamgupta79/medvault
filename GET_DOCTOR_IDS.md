# How to Get Doctor IDs

## 🎯 Quick Answer

The doctor IDs are **automatically generated UUIDs** when the doctors are created. You need to start the backend server first to create them.

---

## 📋 Method 1: Check Backend Console (Easiest)

When you start the backend server, it shows the IDs:

```bash
cd backend
npm start
```

Look for this output:
```
✅ Doctor created successfully!
   Email: shivamgupta1046@gmail.com
   Password: Doctor@123
   Name: Dr. Shivam Gupta
   Specialization: General Physician
   Hospital: City Hospital
   ID: 550e8400-e29b-41d4-a716-446655440000  ← THIS IS THE ID
```

**Copy the ID from there!**

---

## 📋 Method 2: Use Check Script

```bash
cd backend
npm start  # Start server first (in one terminal)
```

Then in another terminal:
```bash
cd backend
node check-doctors.js
```

Output will show:
```
Doctor 1:
   ID: 550e8400-e29b-41d4-a716-446655440000  ← COPY THIS
   Name: Dr. Shivam Gupta
   Email: shivamgupta1046@gmail.com
   ...

Doctor 2:
   ID: 660e8400-e29b-41d4-a716-446655440001  ← COPY THIS
   Name: Dr. Riya Kumari
   Email: riyakumari147369@gmail.com
   ...
```

---

## 📋 Method 3: Login and Check Frontend

1. Start backend and frontend
2. Register as a patient
3. Login as patient
4. Go to "Find Doctors" page
5. Open browser console (F12)
6. Type: `console.log(doctors)` (if available)
7. Or inspect the network tab when loading doctors

---

## 📋 Method 4: API Call

```bash
# First, login to get a token
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "shivamgupta1046@gmail.com",
    "password": "Doctor@123",
    "role": "doctor"
  }'
```

Copy the token from response, then:

```bash
curl http://localhost:3000/api/users/doctors \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Response will show:
```json
{
  "doctors": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",  ← THIS
      "name": "Dr. Shivam Gupta",
      "email": "shivamgupta1046@gmail.com",
      ...
    }
  ]
}
```

---

## ⚠️ Important Notes

### IDs are Generated Dynamically
- Each time you restart the server, **new IDs are generated**
- IDs are UUIDs (Universally Unique Identifiers)
- Format: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`

### Why You Need IDs
- For granting consent manually (not recommended)
- For API testing
- For debugging

### Better Alternative
**Don't use IDs directly!** Instead:
- Use the "Find Doctors" page (shows all doctors)
- Use doctor's email address (system converts to ID automatically)
- Click "Grant Access" button (handles ID automatically)

---

## 🎯 Recommended Workflow

### For Patients:
1. Go to "Find Doctors" page
2. Search for doctor by name/email
3. Click "Grant Access" button
4. ✅ Done! (No ID needed)

### For Manual Consent:
1. Go to "Consents" page
2. Enter doctor's email: `shivamgupta1046@gmail.com`
3. Click "Grant Consent"
4. ✅ Done! (System finds ID automatically)

---

## 🔍 Example IDs

**Note:** These are examples. Your actual IDs will be different!

```
Dr. Shivam Gupta:
ID: 550e8400-e29b-41d4-a716-446655440000

Dr. Riya Kumari:
ID: 660e8400-e29b-41d4-a716-446655440001
```

---

## 💡 Pro Tip

You **don't need to remember or copy doctor IDs**!

The system now supports:
- ✅ Email-based consent granting
- ✅ Doctor Directory with one-click access
- ✅ Automatic ID lookup

Just use the doctor's email address instead!

---

## 🚀 Quick Start

1. **Start Backend:**
   ```bash
   cd backend
   npm start
   ```
   → Look for "ID: ..." in the output

2. **Copy the ID** from the console

3. **Or just use the email** instead:
   - `shivamgupta1046@gmail.com`
   - `riyakumari147369@gmail.com`

---

## ✅ Summary

**To get doctor IDs:**
1. Start backend server
2. Check console output
3. Copy the UUID shown

**Or better yet:**
- Use doctor's email address
- Use "Find Doctors" page
- Let the system handle IDs automatically

**No need to manually track IDs!** 🎉
