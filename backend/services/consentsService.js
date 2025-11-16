import { v4 as uuidv4 } from 'uuid';
import { addConsent, getUserConsents, findConsentById, findUserById, findUserByEmail } from '../data/stores.js';

export function grantConsent(userId, consentData) {
  const { providerId, purpose } = consentData;

  if (!providerId) {
    throw { status: 400, message: 'Provider ID is required', code: 'MISSING_PROVIDER' };
  }

  // Check if providerId is an email, if so, find the user by email
  let actualProviderId = providerId;
  if (providerId.includes('@')) {
    const provider = findUserByEmail(providerId);
    if (!provider) {
      throw { status: 404, message: 'Doctor not found', code: 'DOCTOR_NOT_FOUND' };
    }
    if (provider.role !== 'doctor') {
      throw { status: 400, message: 'User is not a doctor', code: 'NOT_A_DOCTOR' };
    }
    actualProviderId = provider.id;
  } else {
    // Verify the provider exists and is a doctor
    const provider = findUserById(actualProviderId);
    if (!provider) {
      throw { status: 404, message: 'Doctor not found', code: 'DOCTOR_NOT_FOUND' };
    }
    if (provider.role !== 'doctor') {
      throw { status: 400, message: 'User is not a doctor', code: 'NOT_A_DOCTOR' };
    }
  }

  // Check if consent already exists
  const existingConsent = getUserConsents(userId).find(
    c => c.providerId === actualProviderId && c.status === 'active'
  );
  
  if (existingConsent) {
    throw { status: 409, message: 'Consent already exists for this doctor', code: 'CONSENT_EXISTS' };
  }

  const consent = {
    id: uuidv4(),
    patientId: userId,
    providerId: actualProviderId,
    purpose: purpose || 'Medical data access',
    status: 'active',
    grantedAt: new Date(),
    revokedAt: null
  };

  addConsent(consent);
  return consent;
}

export function getConsentsForUser(userId, userRole) {
  const consents = getUserConsents(userId);
  
  // Enrich consents with user details
  return consents.map(consent => {
    const enrichedConsent = { ...consent };
    
    // If user is a doctor, add patient details
    if (userRole === 'doctor') {
      const patient = findUserById(consent.patientId);
      if (patient) {
        enrichedConsent.patientName = patient.name;
        enrichedConsent.patientEmail = patient.email;
      }
    }
    
    // If user is a patient, add provider (doctor) details
    if (userRole === 'patient') {
      const provider = findUserById(consent.providerId);
      if (provider) {
        enrichedConsent.providerName = provider.name;
        enrichedConsent.providerEmail = provider.email;
        enrichedConsent.providerSpecialization = provider.specialization;
      }
    }
    
    return enrichedConsent;
  });
}

export function revokeConsent(consentId, userId) {
  const consent = findConsentById(consentId);

  if (!consent) {
    throw { status: 404, message: 'Consent not found', code: 'CONSENT_NOT_FOUND' };
  }

  // Verify ownership (only patient can revoke)
  if (consent.patientId !== userId) {
    throw { status: 403, message: 'Access denied', code: 'ACCESS_DENIED' };
  }

  if (consent.status === 'revoked') {
    throw { status: 400, message: 'Consent already revoked', code: 'ALREADY_REVOKED' };
  }

  // Update consent status
  consent.status = 'revoked';
  consent.revokedAt = new Date();

  return consent;
}
