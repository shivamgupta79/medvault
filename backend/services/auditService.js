import { v4 as uuidv4 } from 'uuid';
import { addAuditLog, getAuditLogs as getLogsFromStore } from '../data/stores.js';

export function logAction(userId, action, resource, metadata = {}) {
  const log = {
    id: uuidv4(),
    userId,
    action,
    resource,
    timestamp: new Date(),
    ipAddress: metadata.ipAddress || 'unknown',
    userAgent: metadata.userAgent || 'unknown',
    metadata
  };

  addAuditLog(log);
  return log;
}

export function getAuditLogs(userId, role) {
  return getLogsFromStore(userId, role);
}
