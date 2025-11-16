import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { findUserByEmail, addUser, findUserById } from '../data/stores.js';

const JWT_SECRET = process.env.JWT_SECRET || 'medvault-secret-key-change-in-production';
const JWT_EXPIRES_IN = '24h';

export async function registerUser(userData) {
  const { email, password, role, name } = userData;

  // Check if user already exists
  const existingUser = findUserByEmail(email);
  if (existingUser) {
    throw { status: 409, message: 'User already exists', code: 'USER_EXISTS' };
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw { status: 400, message: 'Invalid email format', code: 'INVALID_EMAIL' };
  }

  // Validate password strength
  if (!password || password.length < 8) {
    throw { status: 400, message: 'Password must be at least 8 characters', code: 'WEAK_PASSWORD' };
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = {
    id: uuidv4(),
    email,
    password: hashedPassword,
    role: role || 'patient',
    name: name || email.split('@')[0],
    createdAt: new Date()
  };

  addUser(user);

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export async function loginUser(email, password, role) {
  // Find user
  const user = findUserByEmail(email);
  if (!user) {
    throw { status: 401, message: 'Invalid credentials', code: 'INVALID_CREDENTIALS' };
  }

  // Check role if provided
  if (role && user.role !== role) {
    throw { status: 401, message: 'Invalid credentials', code: 'INVALID_CREDENTIALS' };
  }

  // Verify password
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    throw { status: 401, message: 'Invalid credentials', code: 'INVALID_CREDENTIALS' };
  }

  // Generate JWT token
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  // Return token and user data
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name
    }
  };
}

export function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (error) {
    throw { status: 401, message: 'Invalid or expired token', code: 'INVALID_TOKEN' };
  }
}
