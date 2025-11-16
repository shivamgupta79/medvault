import express from 'express';
import multer from 'multer';
import { authenticate } from '../middleware/auth.js';
import { createRecord, getRecordsForUser, getRecordById } from '../services/recordsService.js';

const router = express.Router();

// Configure multer for file uploads (store in memory)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// Upload record
router.post('/upload', authenticate, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded',
        code: 'NO_FILE'
      });
    }

    const record = createRecord(req.userId, req.file);

    res.status(201).json({
      message: 'Record uploaded successfully',
      record: {
        id: record.id,
        fileName: record.fileName,
        mimeType: record.mimeType,
        size: record.size,
        uploadedAt: record.uploadedAt
      }
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Upload failed',
      code: error.code || 'UPLOAD_FAILED'
    });
  }
});

// List user's records
router.get('/', authenticate, async (req, res) => {
  try {
    const records = getRecordsForUser(req.userId);

    res.json({
      records
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to retrieve records',
      code: error.code || 'RETRIEVAL_FAILED'
    });
  }
});

// Download record
router.get('/:id/download', authenticate, async (req, res) => {
  try {
    const record = getRecordById(req.params.id, req.userId);

    res.set({
      'Content-Type': record.mimeType,
      'Content-Disposition': `attachment; filename="${record.fileName}"`,
      'Content-Length': record.fileData.length
    });

    res.send(record.fileData);
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Download failed',
      code: error.code || 'DOWNLOAD_FAILED'
    });
  }
});

// Send record to patient (Doctor only)
router.post('/send-to-patient', authenticate, upload.single('file'), async (req, res) => {
  try {
    // Check if user is a doctor
    if (req.userRole !== 'doctor') {
      return res.status(403).json({
        error: 'Only doctors can send records to patients',
        code: 'FORBIDDEN'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded',
        code: 'NO_FILE'
      });
    }

    const { patientId, notes } = req.body;

    if (!patientId) {
      return res.status(400).json({
        error: 'Patient ID is required',
        code: 'MISSING_PATIENT_ID'
      });
    }

    // Create record for the patient
    const record = createRecord(patientId, req.file);
    
    // Add doctor info and notes to metadata
    record.sentByDoctor = req.userId;
    record.doctorNotes = notes || '';
    record.sentAt = new Date();

    res.status(201).json({
      message: 'Record sent to patient successfully',
      record: {
        id: record.id,
        fileName: record.fileName,
        mimeType: record.mimeType,
        size: record.size,
        uploadedAt: record.uploadedAt,
        sentToPatient: patientId,
        notes: notes
      }
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to send record',
      code: error.code || 'SEND_FAILED'
    });
  }
});

export default router;
