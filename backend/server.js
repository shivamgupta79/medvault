import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import recordsRoutes from './routes/records.js';
import consentsRoutes from './routes/consents.js';
import auditRoutes from './routes/audit.js';
import usersRoutes from './routes/users.js';
import { auditLogger } from './middleware/audit.js';
import seedDoctors from './seed-doctors.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check (before other routes)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'MedVault API is running' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/records', recordsRoutes);
app.use('/api/consents', consentsRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/users', usersRoutes);

// Audit logging (after routes, only for authenticated requests)
app.use(auditLogger);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    code: 'NOT_FOUND'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    code: err.code || 'INTERNAL_ERROR'
  });
});

// Start server
app.listen(PORT, async () => {
  console.log(`\n🚀 MedVault Backend Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health\n`);
  
  // Seed doctors on startup
  await seedDoctors();
});
