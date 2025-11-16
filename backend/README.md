# MedVault Backend API

Express.js backend server for the MedVault medical records management system.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file (optional):
```bash
cp .env.example .env
```

3. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register/patient` - Register new patient
- `POST /api/auth/register/provider` - Register new provider
- `POST /api/auth/login` - Login user

### Medical Records (Authenticated)
- `GET /api/records` - List user's records
- `POST /api/records/upload` - Upload new record
- `GET /api/records/:id/download` - Download record file

### Consents (Authenticated)
- `GET /api/consents/my` - List user's consents
- `POST /api/consents/grant` - Grant new consent
- `POST /api/consents/revoke/:id` - Revoke consent

### Audit Logs (Authenticated)
- `GET /api/audit` - Get audit logs

### Health Check
- `GET /api/health` - Server health status

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Development

The backend uses in-memory storage. Data will be lost when the server restarts.
For production, integrate with a database (PostgreSQL, MongoDB, etc.).
