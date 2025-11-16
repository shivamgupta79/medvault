# Patient-Doctor Consent Workflow Guide

## Overview
This guide explains how patients can connect with doctors and grant them access to medical records.

---

## Method 1: Using Doctor Directory (Recommended) ⭐

### Step-by-Step Process

#### 1. Patient Logs In
```
Login Page → Enter credentials → Dashboard
```

#### 2. Navigate to Doctor Directory
```
Dashboard → Click "Find Doctors" in navigation
```

#### 3. Search for Doctor
- Use search bar to find doctor by:
  - Name
  - Email
  - Specialization
- Browse through doctor cards showing:
  - Doctor's name
  - Specialization
  - Hospital
  - Contact info
  - Bio

#### 4. Grant Access
- Click "Grant Access" button on doctor's card
- Confirm the action
- ✅ Success! Consent is granted automatically

#### 5. Verify Connection
- Redirected to Consents page
- See doctor in "Active Consents" list
- Doctor can now:
  - View your medical records
  - Send you records and prescriptions

---

## Method 2: Using Email Address (Manual)

### Step-by-Step Process

#### 1. Patient Logs In
```
Login Page → Enter credentials → Dashboard
```

#### 2. Navigate to Consents Page
```
Dashboard → Click "Consents" in navigation
```

#### 3. Use Grant Consent Form
- Find "Grant New Consent" card at top
- See helpful tip box suggesting Doctor Directory
- Option to click "Find Doctors" button

#### 4. Enter Doctor's Email
```
Field: Doctor Email
Input: doctor@hospital.com
```

#### 5. Add Purpose (Optional)
```
Field: Purpose
Input: Annual checkup, Emergency care, etc.
```

#### 6. Submit
- Click "Grant Consent" button
- System validates:
  - ✓ Email format is valid
  - ✓ Doctor exists in system
  - ✓ User is actually a doctor
  - ✓ No duplicate consent exists

#### 7. Confirmation
- ✅ Success message appears
- Consent appears in "Active Consents" list
- Doctor receives access

---

## Doctor's View

### When Patient Grants Consent

#### 1. Doctor Logs In
```
Login Page → Enter credentials → Dashboard
```

#### 2. View Consents
```
Dashboard → Click "Consents" in navigation
```

#### 3. See Patient List
- "Patients Granting Access" section shows:
  - Patient name
  - Patient email
  - Purpose of consent
  - Date granted
  - Status (Active/Revoked)

#### 4. Send Records to Patient
```
Consents Page → Click "Send Record" button
OR
Dashboard → Click "Send Record" card
```

#### 5. Select Patient
- Dropdown shows all patients with active consents
- Format: "Patient Name (email@example.com)"
- Easy to identify correct patient

#### 6. Upload and Send
- Choose file
- Add notes (optional)
- Click "Send to Patient"
- ✅ Record delivered to patient's account

---

## Error Scenarios and Solutions

### ❌ "Doctor not found"
**Cause**: Email address doesn't exist in system
**Solution**: 
- Verify email spelling
- Use "Find Doctors" button to browse available doctors
- Ask doctor to register first

### ❌ "Consent already exists"
**Cause**: Already granted consent to this doctor
**Solution**:
- Check "Active Consents" list below
- If you want to update purpose, revoke and re-grant
- No action needed if consent is already active

### ❌ "User is not a doctor"
**Cause**: Email belongs to a patient, not a doctor
**Solution**:
- Verify you have the correct email
- Ensure the person is registered as a doctor
- Use "Find Doctors" to see only doctors

### ❌ "Invalid email format"
**Cause**: Email format is incorrect
**Solution**:
- Check for typos
- Ensure format is: name@domain.com
- No spaces or special characters

---

## Revoking Consent

### Patient Can Revoke Anytime

#### 1. Go to Consents Page
```
Dashboard → Consents
```

#### 2. Find Active Consent
- Scroll to "Active Consents" section
- Locate the doctor

#### 3. Click Revoke
- Click red "Revoke" button
- Confirm action
- ✅ Consent immediately revoked

#### 4. Result
- Doctor loses access to records
- Cannot send new records
- Consent moves to "Revoked Consents" section
- Can re-grant later if needed

---

## Best Practices

### For Patients 👤

1. **Use Doctor Directory First**
   - Easier and more reliable
   - See doctor details before granting
   - One-click consent granting

2. **Verify Doctor Information**
   - Check specialization
   - Verify hospital/clinic
   - Read bio if available

3. **Add Clear Purpose**
   - Helps you remember why you granted access
   - Useful for record keeping
   - Examples: "Annual checkup", "Surgery consultation"

4. **Review Consents Regularly**
   - Check active consents monthly
   - Revoke access when no longer needed
   - Keep your records secure

### For Doctors 👨‍⚕️

1. **Complete Your Profile**
   - Add specialization
   - Include hospital/clinic name
   - Write a brief bio
   - Add contact information

2. **Verify Patient Identity**
   - Check patient name and email
   - Confirm before sending records
   - Use notes field for context

3. **Add Detailed Notes**
   - Explain the record content
   - Include instructions if needed
   - Help patients understand

4. **Respect Privacy**
   - Only access when necessary
   - Follow medical ethics
   - Maintain confidentiality

---

## Workflow Diagrams

### Patient Granting Consent (Recommended Flow)
```
Patient Login
    ↓
Find Doctors Page
    ↓
Search/Browse Doctors
    ↓
Click "Grant Access"
    ↓
Consent Granted ✅
    ↓
Redirected to Consents Page
    ↓
See Doctor in Active List
```

### Patient Granting Consent (Manual Flow)
```
Patient Login
    ↓
Consents Page
    ↓
Enter Doctor Email
    ↓
Add Purpose (Optional)
    ↓
Click "Grant Consent"
    ↓
System Validates
    ↓
Consent Granted ✅
    ↓
See Doctor in Active List
```

### Doctor Sending Records
```
Doctor Login
    ↓
Consents Page (View Patients)
    ↓
Click "Send Record"
    ↓
Select Patient from Dropdown
    ↓
Upload File
    ↓
Add Notes
    ↓
Click "Send to Patient"
    ↓
Record Delivered ✅
    ↓
Patient Can View in Records Page
```

---

## Troubleshooting

### Issue: Can't find doctor in directory
**Solutions**:
- Doctor may not be registered yet
- Try searching by email or specialization
- Contact doctor to confirm registration

### Issue: Consent grant fails
**Solutions**:
- Check internet connection
- Verify email format
- Try using Doctor Directory instead
- Clear browser cache and retry

### Issue: Doctor can't see patient
**Solutions**:
- Verify consent was granted successfully
- Check consent status is "Active"
- Patient may have revoked consent
- Try logging out and back in

### Issue: Can't send record to patient
**Solutions**:
- Verify patient granted consent
- Check consent is still active
- Ensure file size is under 10MB
- Try different file format

---

## Security Notes

🔒 **Data Protection**
- All consents are logged and auditable
- Patients control who accesses their data
- Consents can be revoked instantly
- All actions are tracked

🔒 **Privacy**
- Only doctors with active consent can access records
- Revoked consents immediately block access
- Patient data is never shared without consent
- HIPAA-compliant workflow

---

## Support

Need help? Check:
- System documentation
- Contact system administrator
- Review error messages carefully
- Try the recommended workflow first
