# Requirements Document

## Introduction

This document outlines the requirements for creating a backend API server for the MedVault application and properly integrating it with the existing React frontend. Currently, the project has two React applications (in `backend` and `frontend` folders) but no actual backend server. The frontend expects to communicate with an API at `http://localhost:3000/api` for authentication, medical records management, consent management, and audit logging.

## Glossary

- **Backend Server**: The Node.js/Express server that handles API requests, business logic, and data persistence
- **Frontend Application**: The React application that provides the user interface
- **API Client**: The axios instance configured in the frontend to communicate with the Backend Server
- **Authentication Service**: The backend service that handles user registration, login, and JWT token management
- **Medical Records Service**: The backend service that manages patient medical records
- **Consent Service**: The backend service that manages patient consent for data sharing
- **Audit Service**: The backend service that logs all system activities for compliance

## Requirements

### Requirement 1

**User Story:** As a developer, I want to create a proper backend API server, so that the frontend application can communicate with a real server instead of failing to connect

#### Acceptance Criteria

1. THE Backend Server SHALL expose RESTful API endpoints at `http://localhost:3000/api`
2. THE Backend Server SHALL use Express.js framework for handling HTTP requests
3. THE Backend Server SHALL implement CORS middleware to allow requests from the Frontend Application
4. THE Backend Server SHALL use JSON format for all request and response payloads
5. THE Backend Server SHALL log all incoming requests for debugging purposes

### Requirement 2

**User Story:** As a user, I want to register and login to the application, so that I can securely access my medical records

#### Acceptance Criteria

1. WHEN a user submits registration data, THE Authentication Service SHALL validate the email format and password strength
2. WHEN registration is successful, THE Authentication Service SHALL store the user credentials securely with hashed passwords
3. WHEN a user submits login credentials, THE Authentication Service SHALL verify the credentials against stored data
4. IF login is successful, THEN THE Authentication Service SHALL generate a JWT token with user information
5. THE Authentication Service SHALL return the JWT token and user data in the response payload

### Requirement 3

**User Story:** As a user, I want to manage my medical records, so that I can view, create, update, and delete my health information

#### Acceptance Criteria

1. WHEN an authenticated user requests their records, THE Medical Records Service SHALL return all records associated with that user
2. WHEN an authenticated user creates a new record, THE Medical Records Service SHALL validate required fields and store the record
3. WHEN an authenticated user updates a record, THE Medical Records Service SHALL verify ownership and apply the changes
4. WHEN an authenticated user deletes a record, THE Medical Records Service SHALL verify ownership and remove the record
5. THE Medical Records Service SHALL require valid JWT token for all operations

### Requirement 4

**User Story:** As a user, I want to manage consent for sharing my medical data, so that I can control who has access to my information

#### Acceptance Criteria

1. WHEN an authenticated user requests their consents, THE Consent Service SHALL return all consent records for that user
2. WHEN an authenticated user creates a consent, THE Consent Service SHALL validate the recipient and expiration date
3. WHEN an authenticated user revokes a consent, THE Consent Service SHALL update the consent status to revoked
4. THE Consent Service SHALL enforce that only the consent owner can modify their consents
5. THE Consent Service SHALL require valid JWT token for all operations

### Requirement 5

**User Story:** As a system administrator, I want to track all system activities, so that I can ensure compliance and investigate security incidents

#### Acceptance Criteria

1. WHEN any API endpoint is accessed, THE Audit Service SHALL log the user ID, action type, timestamp, and resource affected
2. WHEN an authenticated user requests audit logs, THE Audit Service SHALL return logs filtered by user permissions
3. THE Audit Service SHALL store audit logs with immutable timestamps
4. THE Audit Service SHALL include IP address and user agent in audit log entries
5. THE Audit Service SHALL require valid JWT token for accessing audit logs

### Requirement 6

**User Story:** As a developer, I want to properly structure the project, so that frontend and backend code are clearly separated and maintainable

#### Acceptance Criteria

1. THE Backend Server SHALL reside in a dedicated backend directory with its own package.json
2. THE Frontend Application SHALL reside in the frontend directory without duplicate backend code
3. THE Backend Server SHALL run on port 3000 by default
4. THE Frontend Application SHALL run on port 5173 (Vite default) and proxy API requests to port 3000
5. THE project structure SHALL include clear README files for both frontend and backend setup instructions
