import { v4 as uuidv4 } from 'uuid';
import { addRecord, getUserRecords, findRecordById, findUserById } from '../data/stores.js';

export function createRecord(userId, fileData) {
  const record = {
    id: uuidv4(),
    userId,
    fileName: fileData.originalname,
    fileData: fileData.buffer,
    mimeType: fileData.mimetype,
    size: fileData.size,
    uploadedAt: new Date()
  };

  addRecord(record);
  return record;
}

export function getRecordsForUser(userId) {
  const records = getUserRecords(userId);
  // Return records without file data for listing
  return records.map(r => {
    const recordData = {
      id: r.id,
      fileName: r.fileName,
      mimeType: r.mimeType,
      size: r.size,
      uploadedAt: r.uploadedAt,
      sentByDoctor: r.sentByDoctor,
      doctorNotes: r.doctorNotes,
      sentAt: r.sentAt
    };
    
    // If record was sent by a doctor, include doctor details
    if (r.sentByDoctor) {
      const doctor = findUserById(r.sentByDoctor);
      if (doctor) {
        recordData.doctorName = doctor.name;
        recordData.doctorEmail = doctor.email;
        recordData.doctorSpecialization = doctor.specialization;
      }
    }
    
    return recordData;
  });
}

export function getRecordById(recordId, userId) {
  const record = findRecordById(recordId);
  
  if (!record) {
    throw { status: 404, message: 'Record not found', code: 'RECORD_NOT_FOUND' };
  }

  // Verify ownership
  if (record.userId !== userId) {
    throw { status: 403, message: 'Access denied', code: 'ACCESS_DENIED' };
  }

  return record;
}

export function deleteRecord(recordId, userId) {
  const record = findRecordById(recordId);
  
  if (!record) {
    throw { status: 404, message: 'Record not found', code: 'RECORD_NOT_FOUND' };
  }

  // Verify ownership
  if (record.userId !== userId) {
    throw { status: 403, message: 'Access denied', code: 'ACCESS_DENIED' };
  }

  // In a real implementation, remove from array
  // For now, just return success
  return { success: true };
}
