import express from 'express';
import { registerUser, loginUser } from '../services/authService.js';

const router = express.Router();

// Register patient
router.post('/register/patient', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required',
        code: 'MISSING_FIELDS'
      });
    }

    const user = await registerUser({
      email,
      password,
      name,
      role: 'patient'
    });

    res.status(201).json({
      message: 'Patient registered successfully',
      user
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Registration failed',
      code: error.code || 'REGISTRATION_FAILED'
    });
  }
});

// Register doctor
router.post('/register/doctor', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required',
        code: 'MISSING_FIELDS'
      });
    }

    const user = await registerUser({
      email,
      password,
      name,
      role: 'doctor'
    });

    res.status(201).json({
      message: 'Doctor registered successfully',
      user
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Registration failed',
      code: error.code || 'REGISTRATION_FAILED'
    });
  }
});

// Legacy provider endpoint (redirect to doctor)
router.post('/register/provider', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required',
        code: 'MISSING_FIELDS'
      });
    }

    const user = await registerUser({
      email,
      password,
      name,
      role: 'doctor'
    });

    res.status(201).json({
      message: 'Doctor registered successfully',
      user
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Registration failed',
      code: 'REGISTRATION_FAILED'
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required',
        code: 'MISSING_FIELDS'
      });
    }

    const result = await loginUser(email, password, role);

    res.json({
      message: 'Login successful',
      token: result.token,
      id: result.user.id,
      role: result.user.role,
      user: result.user
    });
  } catch (error) {
    res.status(error.status || 500).json({
      error: error.message || 'Login failed',
      code: error.code || 'LOGIN_FAILED'
    });
  }
});

export default router;
