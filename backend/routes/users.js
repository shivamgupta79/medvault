import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { users, findUserById } from '../data/stores.js';

const router = express.Router();

// Get all doctors (public for patients to find doctors)
router.get('/doctors', authenticate, async (req, res) => {
  try {
    const doctors = users
      .filter(user => user.role === 'doctor')
      .map(doctor => ({
        id: doctor.id,
        name: doctor.name,
        email: doctor.email,
        specialization: doctor.specialization || 'General Practice',
        hospital: doctor.hospital || '',
        phone: doctor.phone || '',
        bio: doctor.bio || '',
        createdAt: doctor.createdAt
      }));

    res.json({
      doctors,
      count: doctors.length
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to fetch doctors',
      code: error.code || 'FETCH_FAILED'
    });
  }
});

// Get user profile
router.get('/:userId', authenticate, async (req, res) => {
  try {
    const user = findUserById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    res.json({
      user: userWithoutPassword
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to fetch user',
      code: error.code || 'FETCH_FAILED'
    });
  }
});

// Update user profile
router.put('/profile', authenticate, async (req, res) => {
  try {
    const user = findUserById(req.userId);
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    // Update allowed fields
    const { name, specialization, hospital, phone, bio } = req.body;
    
    if (name) user.name = name;
    if (specialization) user.specialization = specialization;
    if (hospital) user.hospital = hospital;
    if (phone) user.phone = phone;
    if (bio) user.bio = bio;

    user.updatedAt = new Date();

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    res.json({
      message: 'Profile updated successfully',
      user: userWithoutPassword
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Failed to update profile',
      code: error.code || 'UPDATE_FAILED'
    });
  }
});

export default router;
