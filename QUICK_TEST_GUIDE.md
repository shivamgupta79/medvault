# Quick Test Guide - Consent System Fixes

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Backend running on `http://localhost:3000`
- Frontend running on `http://localhost:5173`

---

## Test 1: Patient Connects via Doctor Directory ⭐ (Recommended)

### Steps:
1. **Register Accounts**
   ```
   Patient: patient@test.com / password123
   Doctor: doctor@test.com / password123
   ```

2. **Login as Patient**
   - Go to `http://localhost:5173`
   - Login with patient credentials

3. **Find Doctor**
   - Click "Find Doctors" in navigation
   - You should see the doctor you registered
   - Doctor card shows: Name, Email, Specialization

4. **Grant Access**
   - Click "Grant Access" button on doctor card
   - See success alert
   - Automatically redirected to Consents page

5. **Verify**
   - ✅ Doctor appears in "Active Consents" list
   - ✅ Shows doctor's full name (not ID)
   - ✅ Shows doctor's email and specialization

---

## Test 2: Patient Connects via Email

### Steps:
1. **Login as Patient**
   - Go to `http://localhost:5173`
   - Login with patient credentials

2. **Go to Consents Page**
   - Click "Consents" in navigation

3. **Use Grant Consent Form**
   - See "Find Doctors" button at top
   - See helpful tip box
   - Enter doctor email: `doctor@test.com`
   - (Optional) Add purpose: "Annual checkup"

4. **Submit**
   - Click "Grant Consent" button
   - See success alert with details

5. **Verify**
   - ✅ Doctor appears in "Active Consents" list
   - ✅ Shows doctor's full name
   - ✅ Shows purpose you entered

---

## Test 3: Doctor Views Patient Consents

### Steps:
1. **Login as Doctor**
   - Logout from patient account
   - Login with doctor credentials

2. **Go to Consents Page**
   - Click "Consents" in navigation

3. **Verify Display**
   - ✅ See "Patients Granting Access" section
   - ✅ Patient name is visible (not ID)
   - ✅ Patient email is visible
   - ✅ Purpose is shown
   - ✅ Date granted is shown
   - ✅ NO "Grant New Consent" form (doctors can't grant)

---

## Test 4: Doctor Sends Record to Patient

### Steps:
1. **Still Logged in as Doctor**

2. **Go to Send Record**
   - Click "Send Record" in navigation
   - OR click "Send Record" card on dashboard

3. **Select Patient**
   - Open patient dropdown
   - ✅ See patient name and email (not just ID)
   - Format: "Patient Name (email@test.com)"
   - Select the patient

4. **Upload File**
   - Choose any file (PDF, image, etc.)
   - Add notes: "Test prescription - Take twice daily"
   - Click "Send to Patient"

5. **Verify Success**
   - ✅ See success message
   - ✅ Redirected to Records page

---

## Test 5: Patient Views Received Record

### Steps:
1. **Login as Patient**
   - Logout from doctor account
   - Login with patient credentials

2. **Go to Records Page**
   - Click "Records" in navigation

3. **Find the Record**
   - ✅ See the file you uploaded
   - ✅ See "From Dr. [Doctor Name]" badge
   - ✅ See doctor's notes displayed
   - ✅ Can download the file

---

## Test 6: Error Handling

### Test Invalid Email
1. Login as patient
2. Go to Consents page
3. Enter: `notanemail`
4. Click "Grant Consent"
5. ✅ See "Please enter a valid email address"

### Test Non-Existent Doctor
1. Enter: `fake@doctor.com`
2. Click "Grant Consent"
3. ✅ See "Doctor not found" with helpful message

### Test Duplicate Consent
1. Grant consent to a doctor
2. Try to grant again to same doctor
3. ✅ See "already granted consent" message

### Test Patient Email (Not Doctor)
1. Enter another patient's email
2. Click "Grant Consent"
3. ✅ See "not registered as a doctor" error

---

## Test 7: Revoke Consent

### Steps:
1. **Login as Patient**

2. **Go to Consents Page**
   - See active consent in list

3. **Revoke**
   - Click red "Revoke" button
   - Confirm action

4. **Verify**
   - ✅ Consent moves to "Revoked Consents" section
   - ✅ Status shows "Revoked"
   - ✅ Revoke date is displayed

5. **Check Doctor View**
   - Login as doctor
   - Go to Consents page
   - ✅ Patient still appears but status is "Revoked"
   - ✅ Cannot send records to this patient anymore

---

## Expected Results Summary

### ✅ All Tests Should Pass:
- [x] Patient can find doctors in directory
- [x] Patient can grant consent via directory (one click)
- [x] Patient can grant consent via email
- [x] Doctor sees patient names (not IDs)
- [x] Doctor can select patient by name when sending records
- [x] Patient sees doctor name on received records
- [x] Doctor notes are visible to patient
- [x] Email validation works
- [x] Error messages are helpful
- [x] Duplicate consents are prevented
- [x] Consent revocation works
- [x] All names display correctly (no IDs)

---

## Troubleshooting

### Issue: "Doctor not found"
**Check:**
- Doctor is registered
- Email spelling is correct
- Doctor account has role='doctor'

### Issue: Can't see patient names
**Check:**
- Backend server is running
- Frontend is connected to backend
- Clear browser cache
- Check browser console for errors

### Issue: Dropdown shows IDs
**Check:**
- You're using the updated code
- Backend service is enriching consents
- Refresh the page

### Issue: Can't send records
**Check:**
- Consent is active (not revoked)
- File size is under 10MB
- Patient has granted consent
- Doctor is logged in

---

## Success Criteria

All tests pass when you see:
1. ✅ Doctor names everywhere (no IDs)
2. ✅ Patient names everywhere (no IDs)
3. ✅ Email-based consent works
4. ✅ Directory-based consent works
5. ✅ Error messages are clear
6. ✅ Record sharing works end-to-end
7. ✅ Doctor notes are visible
8. ✅ No console errors

---

## Time Estimate

- **Setup**: 2 minutes (register accounts)
- **Test 1-2**: 2 minutes (patient consent)
- **Test 3-4**: 2 minutes (doctor view & send)
- **Test 5**: 1 minute (patient view record)
- **Test 6**: 2 minutes (error handling)
- **Test 7**: 1 minute (revoke)

**Total: ~10 minutes for complete testing**

---

## Next Steps After Testing

If all tests pass:
1. ✅ System is working correctly
2. ✅ Ready for production use
3. ✅ Can onboard real users

If any test fails:
1. Check browser console for errors
2. Check backend logs
3. Verify both servers are running
4. Review error messages carefully
5. Refer to CONSENT_WORKFLOW_GUIDE.md
