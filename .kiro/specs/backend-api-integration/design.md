# Design Document

## Overview

This design outlines the architecture for creating a Node.js/Express backend API server for the MedVault application and integrating it with the existing React frontend. The solution involves:

1. Creating a new Express.js backend server in the `backend` directory
2. Cleaning up the duplicate React code from the `backend` folder
3. Implementing RESTful API endpoints that match the frontend's expectations
4. Setting up proper CORS and authentication middleware
5. Implementing in-memory data storage (can be upgraded to database later)
6. Configuring the frontend to properly connect to the backend

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────┐
│   Frontend (React + Vite)           │
│   Port: 5173                        │
│   - UI Components                   │
│   - API Client (axios)              │
│   - Auth Context                    │
└──────────────┬──────────────────────┘
               │ HTTP/REST
               │ (CORS enabled)
               ▼
┌─────────────────────────────────────┐
│   Backend (Express.js)              │
│   Port: 3000                        │
│   ┌───────────────────────────────┐ │
│   │  Middleware Layer             │ │
│   │  - CORS                       │ │
│   │  - Body Parser                │ │
│   │  - JWT Authentication         │ │
│   │  - Request Logging            │ │
│   └───────────────────────────────┘ │
│   ┌───────────────────────────────┐ │
│   │  Route Handlers               │ │
│   │  - /api/auth/*                │ │
│   │  - /api/records/*             │ │
│   │  - /api/consents/*            │ │
│   │  - /api/audit/*               │ │
│   └───────────────────────────────┘ │
│   ┌───────────────────────────────┐ │
│   │  Services Layer               │ │
│   │  - Auth Service               │ │
│   │  - Records Service            │ │
│   │  - Consents Service           │ │
│   │  - Audit Service              │ │
│   └───────────────────────────────┘ │
│   ┌───────────────────────────────┐ │
│   │  Data Layer (In-Memory)       │ │
│   │  - Users Store                │ │
│   │  - Records Store              │ │
│   │  - Consents Store             │ │
│   │  - Audit Logs Store           │ │
│   └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Technology Stack

**Backend:**
- Node.js (runtime)
- Express.js (web framework)
- jsonwebtoken (JWT authentication)
- bcryptjs (password hashing)
- cors (CORS middleware)
- multer (file upload handling)
- uuid (unique ID generation)

**Frontend:**
- React 18
- Vite (build tool)
- Axios (HTTP client)
- React Router (routing)
- Tailwind CSS (styling)

## Components and Interfaces

### Backend Components

#### 1. Server Entry Point (`backend/server.js`)

Main server file that:
- Initializes Express app
- Configures middleware (CORS, body-parser, logging)
- Registers route handlers
- Starts the server on port 3000

#### 2. Middleware

**CORS Middleware:**
```javascript
cors({
  origin: 'http://localhost:5173',
  credentials: true
})
```

**Authentication Middleware (`backend/middleware/auth.js`):**
- Extracts JWT token from Authorization header
- Verifies token validity
- Attaches user info to request object
- Returns 401 for invalid/missing tokens

**Audit Middleware (`backend/middleware/audit.js`):**
- Logs all API requests
- Captures user ID, action, timestamp, IP, user agent
- Stores in audit logs

#### 3. Route Handlers

**Auth Routes (`backend/routes/auth.js`):**
- `POST /api/auth/register/patient` - Register new patient
- `POST /api/auth/register/provider` - Register new provider
- `POST /api/auth/login` - Login user

**Records Routes (`backend/routes/records.js`):**
- `GET /api/records` - List user's records (authenticated)
- `POST /api/records/upload` - Upload new record (authenticated, multipart)
- `GET /api/records/:id/download` - Download record file (authenticated)

**Consents Routes (`backend/routes/consents.js`):**
- `GET /api/consents/my` - List user's consents (authenticated)
- `POST /api/consents/grant` - Grant new consent (authenticated)
- `POST /api/consents/revoke/:id` - Revoke consent (authenticated)

**Audit Routes (`backend/routes/audit.js`):**
- `GET /api/audit` - Get audit logs (authenticated)

#### 4. Services Layer

**Auth Service (`backend/services/authService.js`):**
- `registerUser(userData)` - Hash password, create user, return user object
- `loginUser(email, password, role)` - Verify credentials, generate JWT token
- `verifyToken(token)` - Decode and validate JWT

**Records Service (`backend/services/recordsService.js`):**
- `createRecord(userId, fileData)` - Store record metadata and file
- `getUserRecords(userId)` - Retrieve all records for user
- `getRecordById(recordId, userId)` - Get specific record with ownership check
- `deleteRecord(recordId, userId)` - Remove record with ownership check

**Consents Service (`backend/services/consentsService.js`):**
- `grantConsent(userId, consentData)` - Create new consent
- `getUserConsents(userId)` - Get all consents for user
- `revokeConsent(consentId, userId)` - Revoke consent with ownership check

**Audit Service (`backend/services/auditService.js`):**
- `logAction(userId, action, resource, metadata)` - Create audit log entry
- `getAuditLogs(userId, role)` - Retrieve audit logs (filtered by permissions)

#### 5. Data Stores (In-Memory)

**Users Store:**
```javascript
{
  id: string,
  email: string,
  password: string (hashed),
  role: 'patient' | 'provider',
  name: string,
  createdAt: Date
}
```

**Records Store:**
```javascript
{
  id: string,
  userId: string,
  fileName: string,
  fileData: Buffer,
  mimeType: string,
  uploadedAt: Date
}
```

**Consents Store:**
```javascript
{
  id: string,
  patientId: string,
  providerId: string,
  status: 'active' | 'revoked',
  grantedAt: Date,
  revokedAt: Date | null
}
```

**Audit Logs Store:**
```javascript
{
  id: string,
  userId: string,
  action: string,
  resource: string,
  timestamp: Date,
  ipAddress: string,
  userAgent: string,
  metadata: object
}
```

### Frontend Configuration

#### Vite Configuration Update

Update `frontend/vite.config.js` to include proxy configuration:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
});
```

This allows the frontend to make requests to `/api/*` which will be proxied to the backend.

## Data Models

### User Model
```typescript
interface User {
  id: string;
  email: string;
  password: string; // bcrypt hashed
  role: 'patient' | 'provider';
  name: string;
  createdAt: Date;
}
```

### Medical Record Model
```typescript
interface MedicalRecord {
  id: string;
  userId: string;
  fileName: string;
  fileData: Buffer;
  mimeType: string;
  uploadedAt: Date;
}
```

### Consent Model
```typescript
interface Consent {
  id: string;
  patientId: string;
  providerId: string;
  status: 'active' | 'revoked';
  grantedAt: Date;
  revokedAt: Date | null;
}
```

### Audit Log Model
```typescript
interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
  metadata: Record<string, any>;
}
```

## Error Handling

### Error Response Format

All errors will follow a consistent format:

```javascript
{
  error: string,        // Error message
  code: string,         // Error code (e.g., 'INVALID_CREDENTIALS')
  details?: any         // Optional additional details
}
```

### HTTP Status Codes

- `200 OK` - Successful GET/POST/PUT requests
- `201 Created` - Successful resource creation
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Missing or invalid authentication
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate resource (e.g., email already exists)
- `500 Internal Server Error` - Server-side errors

### Error Handling Middleware

Global error handler in Express:

```javascript
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    code: err.code || 'INTERNAL_ERROR'
  });
});
```

### Validation

- Email format validation using regex
- Password strength requirements (min 8 characters)
- Required field validation for all endpoints
- File type validation for uploads (optional: restrict to PDF, images)
- JWT token expiration (24 hours)

## Testing Strategy

### Manual Testing Approach

Since this is a rapid integration project, we'll use manual testing:

1. **API Testing with Thunder Client/Postman:**
   - Test each endpoint individually
   - Verify request/response formats
   - Test authentication flow
   - Test error scenarios

2. **Integration Testing:**
   - Start backend server
   - Start frontend dev server
   - Test complete user flows:
     - Registration → Login → Dashboard
     - Upload record → View records → Download
     - Grant consent → View consents → Revoke
     - View audit logs

3. **Browser DevTools:**
   - Monitor network requests
   - Check console for errors
   - Verify API responses

### Test Scenarios

**Authentication:**
- Register new patient with valid data
- Register new provider with valid data
- Attempt registration with duplicate email (should fail)
- Login with valid credentials
- Login with invalid credentials (should fail)
- Access protected route without token (should fail)
- Access protected route with valid token (should succeed)

**Medical Records:**
- Upload file as authenticated user
- List records for authenticated user
- Download record file
- Attempt to access another user's record (should fail)

**Consents:**
- Grant consent as patient
- List consents for user
- Revoke consent
- Attempt to revoke another user's consent (should fail)

**Audit Logs:**
- Verify actions are logged
- Retrieve audit logs as authenticated user
- Verify log entries contain correct data

## Implementation Notes

### Project Structure Cleanup

The current `backend` folder contains React code. We need to:
1. Remove all React-related files from `backend/src`
2. Keep only `backend/package.json` and update it for Express
3. Create new backend structure:
   ```
   backend/
   ├── server.js
   ├── package.json
   ├── middleware/
   │   ├── auth.js
   │   └── audit.js
   ├── routes/
   │   ├── auth.js
   │   ├── records.js
   │   ├── consents.js
   │   └── audit.js
   ├── services/
   │   ├── authService.js
   │   ├── recordsService.js
   │   ├── consentsService.js
   │   └── auditService.js
   └── data/
       └── stores.js
   ```

### Security Considerations

- Passwords hashed with bcrypt (salt rounds: 10)
- JWT tokens signed with secret key (store in environment variable)
- CORS restricted to frontend origin
- File uploads limited to reasonable size (e.g., 10MB)
- Input sanitization for all user inputs
- SQL injection not applicable (in-memory storage)

### Future Enhancements

- Replace in-memory storage with PostgreSQL/MongoDB
- Add file storage to cloud (AWS S3, Azure Blob)
- Implement refresh tokens
- Add rate limiting
- Add request validation with Joi/Zod
- Add comprehensive logging with Winston
- Add unit and integration tests
- Add API documentation with Swagger
- Implement WebSocket for real-time notifications
