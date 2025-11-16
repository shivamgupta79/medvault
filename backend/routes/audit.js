import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { getAuditLogs } from '../services/auditService.js';

const router = express.Router();

// Get audit logs
router.get('/', authenticate, async (req, res) => {
  try {
    const logs = getAuditLogs(req.userId, req.userRole);

    res.json({
      logs
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to retrieve audit logs',
      code: error.code || 'RETRIEVAL_FAILED'
    });
  }
});

export default router;
