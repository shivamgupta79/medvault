# 🚀 MedVault - Quick Reference Card

## ⚡ Start System (Choose One)

### Option 1: One-Click (Easiest)
```
Double-click: START_MEDVAULT.bat
```

### Option 2: Manual
```bash
# Terminal 1
cd backend && npm start

# Terminal 2
cd frontend && npm run dev
```

---

## 🔑 Login Credentials

### Doctor 1
```
Email:    shivamgupta1046@gmail.com
Password: Doctor@123
```

### Doctor 2
```
Email:    riyakumari147369@gmail.com
Password: Doctor@123
```

### Test Patient (Create First)
```
Email:    patient@test.com
Password: Patient@123
```

---

## 🌐 URLs

```
Frontend: http://localhost:5173
Backend:  http://localhost:3000
Health:   http://localhost:3000/api/health
```

---

## ✅ Quick Test Flow

1. **Start:** Run `START_MEDVAULT.bat`
2. **Login:** Doctor (shivamgupta1046@gmail.com)
3. **Register:** New patient account
4. **Connect:** Patient finds doctor
5. **Grant:** Patient grants consent
6. **Send:** Doctor sends record
7. **View:** Patient views record
8. **Download:** Patient downloads file

**Total Time:** ~3 minutes

---

## 🐛 Troubleshooting

### Can't Login?
- Check backend is running (port 3000)
- Verify exact email: `shivamgupta1046@gmail.com`
- Verify exact password: `Doctor@123`
- Select "Doctor" role

### Doctors Not Created?
```bash
cd backend
node show-doctor-ids.js
```

### Backend Not Starting?
```bash
cd backend
npm install
npm start
```

### Frontend Not Starting?
```bash
cd frontend
npm install
npm run dev
```

---

## 📋 Demo Checklist

- [ ] Backend running (check console)
- [ ] Frontend running (browser opens)
- [ ] Doctors created (see IDs in console)
- [ ] Can login as doctor
- [ ] Can register patient
- [ ] Can find doctors
- [ ] Can grant consent
- [ ] Can send record
- [ ] Can view record
- [ ] No errors in console

---

## 🎯 Key Features to Show

1. **Doctor Login** - Pre-configured accounts
2. **Patient Registration** - Easy signup
3. **Doctor Directory** - Search & find
4. **One-Click Consent** - Grant access
5. **Record Sharing** - Upload with notes
6. **Patient View** - See doctor name & notes
7. **Download** - Get files
8. **Revoke** - Patient control

---

## 💡 Pro Tips

- Keep both terminals open
- Don't close backend terminal
- Use copy-paste for credentials
- Test before demo
- Clear browser cache if issues
- Check console for errors

---

## 📞 Emergency Commands

### Check if Backend is Running
```bash
curl http://localhost:3000/api/health
```

### Show Doctor IDs
```bash
cd backend
node show-doctor-ids.js
```

### Restart Everything
```
Close all terminals
Run START_MEDVAULT.bat again
```

---

## ✨ Success Indicators

✅ Backend console shows doctor creation
✅ Frontend opens in browser
✅ Can login as doctor
✅ Dashboard loads correctly
✅ Patient can find doctors
✅ Consent system works
✅ Records can be sent/received
✅ No errors anywhere

---

**You're Ready!** 🎉
