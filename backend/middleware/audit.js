import { logAction } from '../services/auditService.js';

export function auditLogger(req, res, next) {
  // Only log authenticated requests
  if (req.userId) {
    const action = `${req.method} ${req.path}`;
    const resource = req.path.split('/')[1] || 'unknown';
    
    logAction(req.userId, action, resource, {
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent'),
      method: req.method,
      path: req.path
    });
  }

  next();
}
