// In-memory data stores
export const users = [];
export const records = [];
export const consents = [];
export const auditLogs = [];

// Helper functions
export function findUserByEmail(email) {
  return users.find(u => u.email === email);
}

export function findUserById(id) {
  return users.find(u => u.id === id);
}

export function addUser(user) {
  users.push(user);
  return user;
}

export function addRecord(record) {
  records.push(record);
  return record;
}

export function getUserRecords(userId) {
  return records.filter(r => r.userId === userId);
}

export function findRecordById(id) {
  return records.find(r => r.id === id);
}

export function addConsent(consent) {
  consents.push(consent);
  return consent;
}

export function getUserConsents(userId) {
  return consents.filter(c => c.patientId === userId || c.providerId === userId);
}

export function findConsentById(id) {
  return consents.find(c => c.id === id);
}

export function addAuditLog(log) {
  auditLogs.push(log);
  return log;
}

export function getAuditLogs(userId, role) {
  if (role === 'admin') {
    return auditLogs;
  }
  return auditLogs.filter(log => log.userId === userId);
}
