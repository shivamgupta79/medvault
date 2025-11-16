# MedVault - Medical Records Management System

A secure medical records management system with **Hyperledger Fabric blockchain** integration, patient consent tracking, and immutable audit logging.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MedVault Application                      │
├─────────────────────────────────────────────────────────────┤
│  Frontend (React)  →  Backend (Express)  →  Blockchain      │
│     Port 5173           Port 3000           (Fabric)        │
└─────────────────────────────────────────────────────────────┘
```

## Project Structure

```
MEDVAULT/
├── backend/                 # Express.js API server
│   ├── server.js           # Main server file
│   ├── routes/             # API route handlers
│   ├── services/           # Business logic + blockchain integration
│   ├── middleware/         # Auth & audit middleware
│   └── data/               # In-memory data stores
│
├── frontend/               # React application
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── services/      # API client services
│   │   └── context/       # React context (auth)
│   └── vite.config.js
│
├── blockchain-network/     # Hyperledger Fabric network
│   ├── chaincode/         # Smart contracts
│   │   ├── records/       # Medical records chaincode
│   │   ├── consent/       # Consent management chaincode
│   │   └── audit/         # Audit trail chaincode
│   ├── crypto-config.yaml # Network topology
│   ├── configtx.yaml      # Channel configuration
│   └── docker-compose.yaml # Network containers
│
└── scripts/               # Deployment scripts
    ├── start-network.sh   # Start blockchain
    ├── create-channel.sh  # Create channel
    ├── deploy-chaincode.sh # Deploy smart contracts
    └── teardown.sh        # Stop blockchain
```

## Quick Start

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Start the Backend Server

```bash
cd backend
npm start
```

Server runs on `http://localhost:3000`

### 3. Start the Frontend

```bash
cd frontend
npm start
```

Frontend runs on `http://localhost:5173`

## ✨ Features

- **🔐 User Authentication**: Separate registration for patients and providers with JWT-based auth
- **📄 Medical Records**: Upload, view, and download medical records stored on blockchain
- **✅ Consent Management**: Grant and revoke consent for data sharing with immutable audit trail
- **📊 Audit Logging**: Track all system activities on blockchain for compliance
- **🔒 Secure API**: JWT authentication and role-based access control
- **⛓️ Blockchain Integration**: Hyperledger Fabric for tamper-proof record keeping
- **🎨 Modern UI/UX**: Beautiful medical-themed interface with animations

## API Documentation

See `backend/README.md` for detailed API documentation.

## 🛠️ Technology Stack

**Backend:**
- Node.js + Express.js
- JWT for authentication
- bcryptjs for password hashing
- Multer for file uploads
- Hyperledger Fabric SDK (blockchain integration)

**Frontend:**
- React 18
- Vite (build tool)
- React Router (navigation)
- Axios (HTTP client)
- Tailwind CSS (styling)

**Blockchain:**
- Hyperledger Fabric 2.4.11
- CouchDB (state database)
- Docker & Docker Compose
- Node.js chaincodes (smart contracts)

## 🚀 Blockchain Setup (Optional)

The application works in two modes:

### 1. Development Mode (Default)
- Uses mock blockchain service
- No Docker required
- Fast development and testing
- Data stored in memory

### 2. Production Mode (Blockchain Enabled)
- Full Hyperledger Fabric network
- Immutable audit trail
- Distributed ledger
- Requires Docker

**To enable blockchain:**

```bash
# 1. Start blockchain network
./scripts/start-network.sh

# 2. Create channel
./scripts/create-channel.sh

# 3. Deploy chaincodes
./scripts/deploy-chaincode.sh

# 4. Update backend to use real blockchain
# See BLOCKCHAIN_SETUP.md for details
```

📖 **Full blockchain setup guide**: [BLOCKCHAIN_SETUP.md](./BLOCKCHAIN_SETUP.md)

## 📝 Development Notes

- Backend currently uses **mock blockchain service** for easy development
- Enable real blockchain by following [BLOCKCHAIN_SETUP.md](./BLOCKCHAIN_SETUP.md)
- JWT secret should be changed in production (use .env file)
- File uploads are stored in memory (use cloud storage for production)
- UI includes beautiful animations and medical-themed design

## Troubleshooting

**"npm start" not working?**
- Use `npm run dev` for the frontend
- Both `npm start` and `npm run dev` work now

**CORS errors?**
- Ensure backend is running on port 3000
- Ensure frontend is running on port 5173
- Check vite.config.js proxy settings

**Authentication errors?**
- Check that JWT token is being sent in Authorization header
- Verify token hasn't expired (24 hour expiration)
