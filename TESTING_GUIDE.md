# Testing Guide - Doctor Search and Record Sharing Fixes

## Prerequisites
1. Backend server running on `http://localhost:3000`
2. Frontend running on `http://localhost:5173`
3. At least one patient account and one doctor account registered

## Test Scenario 1: Doctor Search with Patient Names

### Steps:
1. **Login as Patient**
   - Email: patient@example.com
   - Password: (your password)

2. **Find and Connect with Doctor**
   - Navigate to "Find Doctors" page
   - Search for a doctor by name or specialization
   - Click "Grant Access" on a doctor's card
   - Confirm the consent grant

3. **Verify Consent Display**
   - Go to "Consents" page
   - ✅ Verify you see the doctor's full name (not just ID)
   - ✅ Verify you see the doctor's email
   - ✅ Verify you see the doctor's specialization

## Test Scenario 2: Doctor Sending Records to Patient

### Steps:
1. **Login as Doctor**
   - Email: doctor@example.com
   - Password: (your password)

2. **View Consents**
   - Navigate to "Consents" page
   - ✅ Verify you see patient names (not just IDs)
   - ✅ Verify you see patient emails

3. **Send Record to Patient**
   - Click "Send Record" button
   - In the patient dropdown:
     - ✅ Verify you see "Patient Name (email@example.com)" format
     - ✅ Verify you can easily identify which patient to select
   - Select a patient
   - Upload a test file (PDF, image, or document)
   - Add notes: "Test prescription - Take medication twice daily"
   - Click "Send to Patient"
   - ✅ Verify success message appears

## Test Scenario 3: Patient Viewing Received Records

### Steps:
1. **Login as Patient** (same patient from Scenario 1)
   - Email: patient@example.com
   - Password: (your password)

2. **View Records**
   - Navigate to "Records" page
   - Find the record sent by the doctor
   - ✅ Verify you see "From Dr. [Doctor Name]" badge
   - ✅ Verify you see the doctor's notes displayed
   - ✅ Verify the file information is correct

3. **Download Record**
   - Click "Download" button
   - ✅ Verify file downloads successfully

## Test Scenario 4: Multiple Patients for One Doctor

### Steps:
1. **Create Multiple Patient Accounts**
   - Register 2-3 different patient accounts
   - Each patient grants consent to the same doctor

2. **Login as Doctor**
   - Navigate to "Send Record" page
   - Open the patient dropdown
   - ✅ Verify all patients are listed with their names
   - ✅ Verify no duplicate entries
   - ✅ Verify you can distinguish between patients

## Expected Results Summary

### ✅ Patient View:
- Doctor names visible in consents (not IDs)
- Doctor specializations displayed
- Records show which doctor sent them
- Doctor notes are visible on received records

### ✅ Doctor View:
- Patient names visible in consents (not IDs)
- Patient dropdown shows names and emails
- Easy to identify which patient to send records to
- No confusion with truncated IDs

## Common Issues to Check

### Issue: Still seeing IDs instead of names
**Solution**: 
- Clear browser cache
- Restart backend server
- Verify you're using the updated code

### Issue: Dropdown shows "undefined" or empty
**Solution**:
- Ensure patients have granted consent first
- Check backend console for errors
- Verify user data exists in the database

### Issue: Doctor notes not showing
**Solution**:
- Ensure notes were added when sending the record
- Check that the record was sent by a doctor (not uploaded by patient)
- Verify the RecordCard component is updated

## API Endpoints to Test

### Get Doctors List
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/users/doctors
```

### Get My Consents
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/consents/my
```

### Get My Records
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/records
```

## Success Criteria

All tests pass when:
1. ✅ No truncated IDs visible in the UI
2. ✅ All user names display correctly
3. ✅ Doctor-sent records are clearly identified
4. ✅ Patient selection is intuitive for doctors
5. ✅ Doctor notes are visible to patients
6. ✅ No console errors in browser or backend
