# Implementation Plan

- [x] 1. Clean up backend directory and set up Express project structure


  - Remove all React-related files from `backend/src` directory
  - Update `backend/package.json` to include Express dependencies (express, jsonwebtoken, bcryptjs, cors, multer, uuid)
  - Create new backend directory structure: `middleware/`, `routes/`, `services/`, `data/`
  - Create `backend/server.js` as the main entry point
  - _Requirements: 6.1, 6.2_


- [ ] 2. Implement data stores and models
  - Create `backend/data/stores.js` with in-memory storage for users, records, consents, and audit logs
  - Initialize empty arrays/maps for each data store
  - Export store access functions (getUsers, addUser, getRecords, etc.)




  - _Requirements: 2.2, 3.2, 4.2, 5.3_

- [x] 3. Implement authentication service and middleware

  - [ ] 3.1 Create `backend/services/authService.js` with user registration, login, and token generation
    - Implement `registerUser()` function with bcrypt password hashing
    - Implement `loginUser()` function with credential verification and JWT generation
    - Implement `verifyToken()` function for JWT validation


    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_
  - [ ] 3.2 Create `backend/middleware/auth.js` for JWT verification
    - Extract token from Authorization header
    - Verify token and attach user info to request object
    - Return 401 for invalid/missing tokens
    - _Requirements: 3.5, 4.5, 5.5_





- [ ] 4. Implement authentication routes
  - Create `backend/routes/auth.js` with registration and login endpoints

  - Implement `POST /api/auth/register/patient` endpoint
  - Implement `POST /api/auth/register/provider` endpoint
  - Implement `POST /api/auth/login` endpoint with role-based authentication
  - Add input validation for email format and password strength
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_




- [ ] 5. Implement medical records service and routes
  - [ ] 5.1 Create `backend/services/recordsService.js` for record management
    - Implement `createRecord()` to store file data and metadata

    - Implement `getUserRecords()` to retrieve user's records
    - Implement `getRecordById()` with ownership verification
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  - [x] 5.2 Create `backend/routes/records.js` with file upload and retrieval endpoints


    - Configure multer for file uploads
    - Implement `POST /api/records/upload` with authentication

    - Implement `GET /api/records` to list user's records
    - Implement `GET /api/records/:id/download` to serve file data
    - _Requirements: 3.1, 3.2, 3.5_



- [ ] 6. Implement consent service and routes
  - [ ] 6.1 Create `backend/services/consentsService.js` for consent management
    - Implement `grantConsent()` to create new consent records


    - Implement `getUserConsents()` to retrieve user's consents
    - Implement `revokeConsent()` with ownership verification
    - _Requirements: 4.1, 4.2, 4.3, 4.4_
  - [ ] 6.2 Create `backend/routes/consents.js` with consent endpoints
    - Implement `POST /api/consents/grant` with authentication
    - Implement `GET /api/consents/my` to list user's consents


    - Implement `POST /api/consents/revoke/:id` with ownership check
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 7. Implement audit logging service and routes


  - [ ] 7.1 Create `backend/services/auditService.js` for audit logging
    - Implement `logAction()` to create audit log entries
    - Implement `getAuditLogs()` with user permission filtering
    - _Requirements: 5.1, 5.2, 5.3, 5.4_


  - [ ] 7.2 Create `backend/middleware/audit.js` to automatically log API requests
    - Capture user ID, action, timestamp, IP address, and user agent
    - Store audit logs for all authenticated requests
    - _Requirements: 5.1, 5.4_
  - [ ] 7.3 Create `backend/routes/audit.js` with audit log retrieval endpoint
    - Implement `GET /api/audit` with authentication
    - Return filtered logs based on user role
    - _Requirements: 5.2, 5.5_

- [ ] 8. Configure Express server with middleware and routes
  - Configure CORS middleware to allow requests from `http://localhost:5173`
  - Configure body-parser for JSON payloads
  - Register all route handlers under `/api` prefix
  - Add global error handling middleware
  - Start server on port 3000 with logging
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ] 9. Update frontend configuration for backend integration
  - Update `frontend/vite.config.js` to add proxy configuration for `/api` requests
  - Verify `frontend/src/services/api.js` baseURL is set correctly
  - Ensure frontend runs on port 5173 (Vite default)
  - _Requirements: 6.3, 6.4_

- [ ] 10. Create environment configuration and documentation
  - Create `backend/.env.example` with JWT_SECRET and PORT variables
  - Create `backend/README.md` with setup and running instructions
  - Update root `README.md` with project overview and setup steps
  - _Requirements: 6.5_

- [ ] 11. Integration testing and verification
  - Start backend server and verify it runs on port 3000
  - Start frontend dev server and verify it runs on port 5173
  - Test registration flow: create patient and provider accounts
  - Test login flow: authenticate and receive JWT token
  - Test records flow: upload, list, and download medical records
  - Test consents flow: grant, list, and revoke consents
  - Test audit logs: verify actions are logged and retrievable
  - Verify CORS is working and frontend can communicate with backend
  - _Requirements: 1.1, 2.5, 3.5, 4.5, 5.5_
