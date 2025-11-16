# MedVault Blockchain Setup Guide

This guide explains how to set up and integrate the Hyperledger Fabric blockchain network with MedVault.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MedVault Application                      │
├─────────────────────────────────────────────────────────────┤
│  Frontend (React)  →  Backend (Express)  →  Blockchain      │
│                                              (Fabric)        │
└─────────────────────────────────────────────────────────────┘

Blockchain Components:
- Orderer: Consensus and block ordering
- Peer: Stores ledger and executes chaincode
- CouchDB: State database
- CA: Certificate Authority
- 3 Chaincodes: Records, Consent, Audit
```

## Prerequisites

### 1. Install Docker & Docker Compose
```bash
# Check installation
docker --version
docker-compose --version
```

### 2. Install Hyperledger Fabric Binaries

Download Fabric binaries (cryptogen, configtxgen, peer, etc.):

```bash
curl -sSL https://bit.ly/2ysbOFE | bash -s -- 2.4.11 1.5.9
```

This installs:
- `cryptogen` - Generate crypto material
- `configtxgen` - Generate channel artifacts
- `peer` - Peer CLI tool
- `orderer` - Orderer binary

Add to PATH:
```bash
export PATH=$PATH:$PWD/fabric-samples/bin
```

### 3. Install Node.js Dependencies

```bash
# Backend
cd backend
npm install

# Chaincode packages
cd ../blockchain-network/chaincode/records
npm install

cd ../consent
npm install

cd ../audit
npm install
```

## Quick Start

### Step 1: Generate Crypto Material

```bash
chmod +x scripts/*.sh
./scripts/generate-certificates.sh
```

This creates:
- `blockchain-network/crypto-config/` - Certificates and keys for all network entities

### Step 2: Start the Blockchain Network

```bash
./scripts/start-network.sh
```

This will:
1. Generate genesis block (if not exists)
2. Start Docker containers:
   - Orderer
   - Peer
   - CouchDB
   - Certificate Authority

Verify containers are running:
```bash
docker ps
```

You should see:
- `orderer.example.com`
- `peer0.medvault.example.com`
- `couchdb`
- `ca_medvault`

### Step 3: Create Channel

```bash
./scripts/create-channel.sh
```

This creates the `medvaultchannel` and joins the peer.

### Step 4: Deploy Chaincode

```bash
./scripts/deploy-chaincode.sh
```

This deploys three chaincodes:
- **records** - Medical records management
- **consent** - Patient consent tracking
- **audit** - Immutable audit trail

### Step 5: Start Backend & Frontend

```bash
# Terminal 1: Backend
cd backend
npm start

# Terminal 2: Frontend
cd frontend
npm start
```

## Blockchain Integration

### Current Status

The backend currently uses **mock blockchain service** for development. This allows you to:
- Develop and test without running the full blockchain
- Simulate blockchain operations
- Easy local development

### Enabling Real Blockchain

To connect to the actual Fabric network:

1. **Install Fabric SDK**:
```bash
cd backend
npm install fabric-network fabric-ca-client
```

2. **Update `backend/services/blockchainService.js`**:

Replace mock implementation with real Fabric SDK:

```javascript
import { Gateway, Wallets } from 'fabric-network';
import * as path from 'path';
import * as fs from 'fs';

class BlockchainService {
  async connect() {
    // Load connection profile
    const ccpPath = path.resolve(__dirname, '..', '..', 'blockchain-network', 'connection-profile.json');
    const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));

    // Create wallet
    const walletPath = path.join(process.cwd(), 'wallet');
    const wallet = await Wallets.newFileSystemWallet(walletPath);

    // Check if admin identity exists
    const identity = await wallet.get('admin');
    if (!identity) {
      throw new Error('Admin identity not found in wallet');
    }

    // Connect to gateway
    const gateway = new Gateway();
    await gateway.connect(ccp, {
      wallet,
      identity: 'admin',
      discovery: { enabled: true, asLocalhost: true }
    });

    // Get network and contracts
    this.network = await gateway.getNetwork('medvaultchannel');
    this.recordsContract = this.network.getContract('records');
    this.consentContract = this.network.getContract('consent');
    this.auditContract = this.network.getContract('audit');

    this.connected = true;
    console.log('✅ Connected to Fabric network');
  }

  async registerRecord(patientId, storageHash, metadata) {
    const id = uuidv4();
    await this.recordsContract.submitTransaction(
      'registerRecord',
      id,
      patientId,
      storageHash,
      JSON.stringify(metadata)
    );
    return { id, patientId, storageHash, metadata };
  }

  // ... implement other methods
}
```

3. **Create Connection Profile**:

Create `blockchain-network/connection-profile.json`:

```json
{
  "name": "medvault-network",
  "version": "1.0.0",
  "client": {
    "organization": "MedVaultOrg",
    "connection": {
      "timeout": {
        "peer": { "endorser": "300" },
        "orderer": "300"
      }
    }
  },
  "organizations": {
    "MedVaultOrg": {
      "mspid": "MedVaultMSP",
      "peers": ["peer0.medvault.example.com"],
      "certificateAuthorities": ["ca.medvault.example.com"]
    }
  },
  "peers": {
    "peer0.medvault.example.com": {
      "url": "grpc://localhost:7051"
    }
  },
  "certificateAuthorities": {
    "ca.medvault.example.com": {
      "url": "http://localhost:7054",
      "caName": "ca.medvault.example.com"
    }
  }
}
```

## Chaincode Details

### Records Chaincode

**Functions:**
- `registerRecord(id, patientId, storageHash, metadata)` - Register new medical record
- `getRecord(id)` - Retrieve record by ID
- `queryRecordsByPatient(patientId)` - Get all records for a patient

**Data Structure:**
```json
{
  "id": "uuid",
  "patientId": "user-id",
  "storageHash": "ipfs-hash-or-s3-key",
  "metadata": {
    "filename": "xray.pdf",
    "type": "image/pdf",
    "size": 1024000
  },
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Consent Chaincode

**Functions:**
- `createConsent(id, patientId, providerId, recordId, allowed, expiresAt)` - Create consent
- `revokeConsent(id)` - Revoke existing consent
- `getConsent(id)` - Get consent by ID
- `queryConsentsByPatient(patientId)` - Get all consents for patient

**Data Structure:**
```json
{
  "id": "uuid",
  "patientId": "patient-id",
  "providerId": "provider-id",
  "recordId": "record-id-or-ALL",
  "allowed": true,
  "expiresAt": "2025-12-31T23:59:59Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "revokedAt": null
}
```

### Audit Chaincode

**Functions:**
- `logEvent(id, eventType, actorId, resourceHash, details)` - Log audit event
- `getAudit(id)` - Get audit by ID
- `queryAudits(limit)` - Get recent audits

**Data Structure:**
```json
{
  "id": "uuid",
  "eventType": "RECORD_ACCESSED",
  "actorId": "user-id",
  "resourceHash": "record-hash",
  "details": {
    "action": "download",
    "ipAddress": "192.168.1.1"
  },
  "createdAt": "2024-01-01T00:00:00Z"
}
```

## Monitoring

### View Blockchain Logs

```bash
# Peer logs
docker logs -f peer0.medvault.example.com

# Orderer logs
docker logs -f orderer.example.com

# CouchDB UI
open http://localhost:5984/_utils
# Login: admin / pass
```

### Query Ledger

```bash
# Get all records
docker exec peer0.medvault.example.com peer chaincode query \
  -C medvaultchannel \
  -n records \
  -c '{"function":"queryRecordsByPatient","Args":["patient-id"]}'
```

## Teardown

Stop and remove all blockchain components:

```bash
./scripts/teardown.sh
```

This will:
- Stop all Docker containers
- Remove volumes
- Clean up generated crypto material

## Troubleshooting

### Containers not starting

```bash
# Check Docker
docker ps -a

# View logs
docker logs orderer.example.com
docker logs peer0.medvault.example.com

# Restart
docker-compose -f blockchain-network/docker-compose.yaml restart
```

### Chaincode deployment fails

```bash
# Check peer logs
docker logs peer0.medvault.example.com

# Verify chaincode package
ls -la blockchain-network/chaincode/*/
```

### Connection errors

```bash
# Verify network
docker network ls
docker network inspect blockchain-network_default

# Test peer connectivity
docker exec peer0.medvault.example.com peer channel list
```

## Production Considerations

For production deployment:

1. **Multi-organization setup** - Add hospital, clinic, insurance organizations
2. **TLS enabled** - Enable TLS for all communications
3. **Raft consensus** - Use Raft instead of Solo orderer
4. **Multiple peers** - Deploy multiple peers per organization
5. **Backup strategy** - Regular ledger backups
6. **Monitoring** - Prometheus + Grafana for metrics
7. **Access control** - Implement attribute-based access control (ABAC)
8. **Private data** - Use private data collections for sensitive info

## Resources

- [Hyperledger Fabric Docs](https://hyperledger-fabric.readthedocs.io/)
- [Fabric Samples](https://github.com/hyperledger/fabric-samples)
- [Chaincode Tutorial](https://hyperledger-fabric.readthedocs.io/en/latest/chaincode.html)
- [Node SDK](https://hyperledger.github.io/fabric-sdk-node/)
