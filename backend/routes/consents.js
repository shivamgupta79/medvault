import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { grantConsent, getConsentsForUser, revokeConsent } from '../services/consentsService.js';

const router = express.Router();

// Grant consent
router.post('/grant', authenticate, async (req, res) => {
  try {
    const { providerId, purpose } = req.body;

    const consent = grantConsent(req.userId, { providerId, purpose });

    res.status(201).json({
      message: 'Consent granted successfully',
      consent
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to grant consent',
      code: error.code || 'GRANT_FAILED'
    });
  }
});

// Get user's consents
router.get('/my', authenticate, async (req, res) => {
  try {
    const consents = getConsentsForUser(req.userId, req.userRole);

    res.json({
      consents
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to retrieve consents',
      code: error.code || 'RETRIEVAL_FAILED'
    });
  }
});

// Revoke consent
router.post('/revoke/:id', authenticate, async (req, res) => {
  try {
    const consent = revokeConsent(req.params.id, req.userId);

    res.json({
      message: 'Consent revoked successfully',
      consent
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to revoke consent',
      code: error.code || 'REVOKE_FAILED'
    });
  }
});

export default router;
