# MedVault Quick Start Guide

Get MedVault running in 5 minutes!

## Prerequisites

- Node.js 16+ installed
- npm or yarn
- (Optional) Docker for blockchain

## Option 1: Quick Start (No Blockchain)

Perfect for development and testing.

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 2: Start Backend

```bash
cd backend
npm start
```

You should see:
```
🚀 MedVault Backend Server running on http://localhost:3000
📡 API endpoints available at http://localhost:3000/api
```

### Step 3: Start Frontend

Open a new terminal:

```bash
cd frontend
npm start
```

You should see:
```
VITE v7.2.2  ready in 897 ms
➜  Local:   http://localhost:5173/
```

### Step 4: Open Application

Open your browser to: **http://localhost:5173**

### Step 5: Create Account

1. Click "Create Account"
2. Choose "Patient" or "Provider"
3. Fill in your details
4. Click "Create Account"
5. Login with your credentials

### Step 6: Try Features

**Upload a Medical Record:**
1. Go to Dashboard
2. Drag and drop a file or click to browse
3. Click "Upload File"

**Grant Consent:**
1. Go to Consents page
2. Enter a provider email
3. Click "Grant Consent"

**View Audit Trail:**
1. Go to Audit page
2. See all your activities logged

## Option 2: Full Setup (With Blockchain)

For production-like environment with Hyperledger Fabric.

### Prerequisites

- Docker & Docker Compose installed
- Hyperledger Fabric binaries (cryptogen, configtxgen)

### Step 1: Install Fabric Binaries

```bash
curl -sSL https://bit.ly/2ysbOFE | bash -s -- 2.4.11 1.5.9
export PATH=$PATH:$PWD/fabric-samples/bin
```

### Step 2: Make Scripts Executable

```bash
chmod +x scripts/*.sh
```

### Step 3: Generate Certificates

```bash
./scripts/generate-certificates.sh
```

### Step 4: Start Blockchain Network

```bash
./scripts/start-network.sh
```

Wait for containers to start (about 10 seconds).

### Step 5: Create Channel

```bash
./scripts/create-channel.sh
```

### Step 6: Deploy Chaincodes

```bash
./scripts/deploy-chaincode.sh
```

### Step 7: Start Backend & Frontend

```bash
# Terminal 1: Backend
cd backend
npm start

# Terminal 2: Frontend
cd frontend
npm start
```

### Step 8: Open Application

Open: **http://localhost:5173**

## Troubleshooting

### Backend won't start

```bash
# Check if port 3000 is in use
lsof -i :3000  # Mac/Linux
netstat -ano | findstr :3000  # Windows

# Kill the process or use different port
```

### Frontend won't start

```bash
# Check if port 5173 is in use
lsof -i :5173  # Mac/Linux
netstat -ano | findstr :5173  # Windows

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Blockchain containers won't start

```bash
# Check Docker is running
docker ps

# View logs
docker logs peer0.medvault.example.com
docker logs orderer.example.com

# Restart network
./scripts/teardown.sh
./scripts/start-network.sh
```

### "npm start" not found

```bash
# Use npm run dev instead
npm run dev
```

### CORS errors

Make sure:
- Backend is running on port 3000
- Frontend is running on port 5173
- Check `frontend/vite.config.js` proxy settings

## Default Test Accounts

After registration, you can create test accounts:

**Patient:**
- Email: patient@test.com
- Password: password123
- Role: Patient

**Provider:**
- Email: provider@test.com
- Password: password123
- Role: Provider

## Next Steps

1. **Explore the UI** - Check out the beautiful medical-themed interface
2. **Upload Records** - Try uploading different file types (PDF, images, docs)
3. **Manage Consents** - Grant and revoke access to providers
4. **View Audit Trail** - See all activities logged
5. **Read Documentation** - Check out [BLOCKCHAIN_SETUP.md](./BLOCKCHAIN_SETUP.md) for blockchain details

## Stopping the Application

### Stop Backend & Frontend

Press `Ctrl+C` in each terminal

### Stop Blockchain (if running)

```bash
./scripts/teardown.sh
```

This will:
- Stop all Docker containers
- Remove volumes
- Clean up generated files

## Getting Help

- **Blockchain Setup**: See [BLOCKCHAIN_SETUP.md](./BLOCKCHAIN_SETUP.md)
- **UI Improvements**: See [UI_IMPROVEMENTS.md](./UI_IMPROVEMENTS.md)
- **API Documentation**: See `backend/README.md`
- **Issues**: Check the troubleshooting section above

## Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **Mock Blockchain**: Default mode uses mock blockchain for fast development
3. **Real Blockchain**: Enable when you need immutable audit trail
4. **Browser DevTools**: Use Network tab to debug API calls
5. **Docker Logs**: Use `docker logs <container>` to debug blockchain

Enjoy building with MedVault! 🏥✨
