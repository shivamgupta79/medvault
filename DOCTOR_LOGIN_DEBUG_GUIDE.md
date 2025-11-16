# Doctor Login Debug Guide

## Issues Found and Fixed

### 1. ✅ FIXED: Role Assignment Bug in Login.jsx
**Problem:** The login code was using `form.role` (UI selection) instead of `data.role` (backend response).

**Impact:** Even if a doctor successfully authenticated, they would be logged in with whatever role was selected in the UI toggle.

**Fix Applied:**
```javascript
// BEFORE (WRONG):
role: form.role,

// AFTER (CORRECT):
role: data.role || data.user?.role,
```

### 2. ✅ FIXED: Incorrect Route in Consents.jsx
**Problem:** "Find Doctors" button used `href="/doctors"` instead of the correct route `/find-doctors`.

**Impact:** Navigation error when clicking the button.

**Fix Applied:**
```javascript
// BEFORE (WRONG):
<a href="/doctors" className="btn-secondary">

// AFTER (CORRECT):
<button onClick={() => window.location.href = '/find-doctors'} className="btn-secondary">
```

## Debugging Steps Added

### Frontend Debugging
I've added console logs to help diagnose the issue:

1. **Login.jsx** - Logs the API response and role extraction
2. **App.jsx DashboardRouter** - Logs which dashboard is being rendered based on role

### How to Debug

1. **Start the backend server:**
   ```bash
   cd backend
   npm start
   ```

2. **Start the frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open browser console** (F12) and try logging in as a doctor:
   - Email: `shivamgupta1046@gmail.com`
   - Password: `Doctor@123`
   - Select "Doctor" role

4. **Check console logs:**
   - Look for `🔍 Login API Response:` - shows what backend returned
   - Look for `🔍 Setting user role to:` - shows what role is being set
   - Look for `🔍 DashboardRouter - Current role:` - shows what role the router sees

## Expected Behavior

When a doctor logs in successfully:
1. Backend returns: `{ token, id, role: 'doctor', user: {...} }`
2. Frontend extracts role: `'doctor'`
3. DashboardRouter sees role: `'doctor'`
4. DoctorDashboard is rendered ✅

## Test Script

Run the test script to verify backend is working:
```bash
node test-doctor-login.js
```

This will test:
- Doctor login API
- Role in response
- Authenticated requests

## Common Issues

### Issue: Doctor sees Patient Dashboard
**Cause:** Role not being set correctly in localStorage or AuthContext

**Debug:**
1. Open browser DevTools → Application → Local Storage
2. Check `mv_role` value - should be `'doctor'`
3. Check console logs for role value

**Fix:** Clear localStorage and login again:
```javascript
localStorage.clear();
```

### Issue: "Invalid credentials" error
**Cause:** Doctor account not seeded or wrong password

**Fix:** Restart backend server (it seeds doctors on startup)

### Issue: Role is undefined
**Cause:** Backend not returning role in response

**Debug:** Check backend console for login response structure

## Doctor Test Accounts

```
Doctor 1:
Email: shivamgupta1046@gmail.com
Password: Doctor@123

Doctor 2:
Email: riyakumari147369@gmail.com
Password: Doctor@123
```

## Next Steps

1. Test the login with browser console open
2. Share the console logs if issue persists
3. Check localStorage values
4. Verify backend is returning correct role

## Remove Debug Logs (After Testing)

Once the issue is resolved, remove the console.log statements from:
- `frontend/src/pages/Login.jsx` (lines with 🔍)
- `frontend/src/App.jsx` (lines with 🔍)
