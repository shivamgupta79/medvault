# Testing Patient-Doctor Consent Flow

## 🧪 Complete Test Guide

### Test Scenario: Patient Grants Consent to Doctor

#### Step 1: Register Doctor
```
1. Open: http://localhost:5173/register
2. Fill in:
   - Name: Dr. Sarah Johnson
   - Role: Doctor
   - Email: doctor@test.com
   - Password: password123
3. Click "Create Account"
4. Login with doctor@test.com
5. Note: You should see "Dr. Sarah Johnson" in navbar
```

#### Step 2: Register Patient
```
1. Logout
2. Go to Register page
3. Fill in:
   - Name: John Doe
   - Role: Patient
   - Email: patient@test.com
   - Password: password123
4. Click "Create Account"
5. Login with patient@test.com
6. Note: You should see "John Doe" in navbar
```

#### Step 3: Patient Finds Doctor
```
1. On Patient Dashboard, click "Find Doctors" (purple card)
   OR click "Find Doctors" in navbar
2. Should see: Dr. Sarah Johnson in the directory
3. Doctor card shows:
   - Name: Dr. Sarah Johnson
   - Email: doctor@test.com
   - Specialization: General Practice
4. Click "Grant Access" button
5. Should see: Success alert
6. Redirected to Consents page
```

#### Step 4: Verify Patient's Consent
```
1. On Consents page, should see:
   - "Active Consents" section
   - 1 Active consent
   - Card showing: "Doctor: [doctor-id]..."
   - Status: Active (green badge)
   - Purpose: Access granted to Dr. Sarah Johnson
   - Grant date and time
   - "Revoke" button visible
```

#### Step 5: Doctor Sees Patient
```
1. Logout
2. Login as Doctor (doctor@test.com)
3. Go to Dashboard
4. Should see:
   - "My Patients: 1"
   - Patient list at bottom showing patient
5. Go to Consents page
6. Should see:
   - "Patients Granting Access" header
   - "1 Active" badge
   - Card showing: "Patient: [patient-id]..."
   - Status: Active (green badge)
   - "View Records" button (NOT revoke button)
```

#### Step 6: Doctor Sends Record
```
1. Click "Send Record to Patient" on dashboard
2. Dropdown should show: Patient: [patient-id]...
3. Upload a test file
4. Add notes: "Your test results"
5. Click "Send to Patient"
6. Should see: Success message
```

#### Step 7: Patient Receives Record
```
1. Logout
2. Login as Patient
3. Go to Records page
4. Should see: The file sent by doctor
5. Can download the file
```

---

## 🔍 What to Check

### For Patients
- ✅ Can see "Find Doctors" button on dashboard
- ✅ Can see "Find Doctors" link in navbar
- ✅ Can search and find doctors
- ✅ Can grant access with one click
- ✅ Consent appears in "Active Consents"
- ✅ Shows "Doctor: [id]" in consent card
- ✅ Can revoke consent
- ✅ Receives records from doctor

### For Doctors
- ✅ Dashboard shows patient count
- ✅ Patient list shows consenting patients
- ✅ Consents page shows "Patients Granting Access"
- ✅ Shows "Patient: [id]" in consent card
- ✅ Shows "View Records" button (not revoke)
- ✅ Can send records to patients
- ✅ Patient dropdown populated correctly

---

## 🐛 Troubleshooting

### Issue: Doctor doesn't see any patients

**Check:**
1. Did patient grant consent?
2. Is consent status "active"?
3. Is doctor logged in with correct account?
4. Check browser console for errors

**Solution:**
```
1. Login as patient
2. Go to Consents page
3. Verify consent is "Active"
4. If not, grant consent again
5. Logout and login as doctor
6. Refresh page
```

### Issue: Patient can't find doctor

**Check:**
1. Is doctor registered?
2. Is doctor's role set to "doctor"?
3. Check browser console for errors

**Solution:**
```
1. Register a new doctor account
2. Make sure to select "Doctor" role
3. Complete registration
4. Login as patient
5. Go to "Find Doctors"
6. Doctor should appear
```

### Issue: Consent not showing

**Check:**
1. Check browser console for API errors
2. Verify backend is running
3. Check network tab for failed requests

**Solution:**
```
1. Restart backend: cd backend && npm start
2. Clear browser cache
3. Logout and login again
4. Try granting consent again
```

---

## 📊 Expected Data Flow

```
Patient Action          →  Backend          →  Doctor View
─────────────────────────────────────────────────────────────
1. Grant Consent        →  Create consent   →  (not visible yet)
                           with:
                           - patientId: patient-uuid
                           - providerId: doctor-uuid
                           - status: active

2. Consent saved        →  Store in DB      →  (not visible yet)

3. Doctor logs in       →  Query consents   →  Dashboard shows:
                           WHERE                 "1 Patient"
                           providerId = 
                           doctor-uuid

4. Doctor views         →  Return consents  →  Consents page shows:
   Consents page           filtered by          "Patient: xxx..."
                           providerId           Status: Active
```

---

## 🎯 Key Points

### Data Structure
```javascript
Consent Object:
{
  id: "uuid",
  patientId: "patient-user-id",
  providerId: "doctor-user-id",
  purpose: "Access granted to Dr. Sarah Johnson",
  status: "active",
  grantedAt: "2024-01-15T10:30:00Z",
  revokedAt: null
}
```

### Filtering Logic
```javascript
// Backend: getUserConsents(userId)
// Returns consents where:
consents.filter(c => 
  c.patientId === userId ||  // Patient sees their granted consents
  c.providerId === userId     // Doctor sees patients who granted them access
)
```

### Display Logic
```javascript
// Frontend: ConsentCard
if (role === 'patient') {
  show: "Doctor: [providerId]"
  button: "Revoke"
}
if (role === 'doctor') {
  show: "Patient: [patientId]"
  button: "View Records"
}
```

---

## ✅ Success Criteria

Test is successful when:
1. ✅ Patient can find and grant access to doctor
2. ✅ Doctor sees patient in their dashboard
3. ✅ Doctor sees patient in consents page
4. ✅ Consent card shows correct information for each role
5. ✅ Doctor can send records to patient
6. ✅ Patient receives and can view records
7. ✅ Patient can revoke consent
8. ✅ After revoke, doctor loses access

---

## 🔄 Full Integration Test

```
Test Name: Complete Patient-Doctor Workflow

Steps:
1. Register doctor (doctor@test.com)
2. Register patient (patient@test.com)
3. Patient finds doctor in directory
4. Patient grants access
5. Verify patient sees consent in their list
6. Verify doctor sees patient in their list
7. Doctor sends record to patient
8. Verify patient receives record
9. Patient revokes consent
10. Verify doctor no longer sees patient
11. Verify doctor cannot send records

Expected Result: All steps pass ✅
```

---

## 📝 Notes

- Consent is bidirectional: stored once, visible to both parties
- Patient controls access (can revoke anytime)
- Doctor cannot revoke (only patient can)
- All actions are logged in audit trail
- Consent must be active for doctor to send records

---

**Your consent system is now fully functional!** 🎉
