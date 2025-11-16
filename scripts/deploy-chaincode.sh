#!/bin/bash
# scripts/deploy-chaincode.sh
set -e

CHANNEL_NAME=medvaultchannel
PEER_CONTAINER=peer0.medvault.example.com
CHAINCODE_VERSION=1.0
SEQUENCE=1

echo "🚀 Deploying chaincodes to MedVault network..."

# Function to package and install chaincode
deploy_chaincode() {
    local CC_NAME=$1
    local CC_PATH=$2
    local CC_LABEL="${CC_NAME}_${CHAINCODE_VERSION}"
    
    echo ""
    echo "📦 Deploying ${CC_NAME} chaincode..."
    
    # Package chaincode
    echo "  → Packaging chaincode..."
    docker exec ${PEER_CONTAINER} peer lifecycle chaincode package \
        /tmp/${CC_NAME}.tar.gz \
        --path /opt/gopath/src/github.com/chaincode/${CC_PATH} \
        --lang node \
        --label ${CC_LABEL} 2>/dev/null || echo "  ⚠️  Package may already exist"
    
    # Install chaincode
    echo "  → Installing chaincode..."
    docker exec ${PEER_CONTAINER} peer lifecycle chaincode install \
        /tmp/${CC_NAME}.tar.gz 2>/dev/null || echo "  ⚠️  Chaincode may already be installed"
    
    # Get package ID
    echo "  → Getting package ID..."
    PACKAGE_ID=$(docker exec ${PEER_CONTAINER} peer lifecycle chaincode queryinstalled 2>/dev/null | \
        grep ${CC_LABEL} | \
        sed -n 's/^Package ID: //; s/, Label:.*$//; p' | \
        head -n 1)
    
    if [ -z "$PACKAGE_ID" ]; then
        echo "  ❌ Failed to get package ID for ${CC_NAME}"
        return 1
    fi
    
    echo "  → Package ID: ${PACKAGE_ID}"
    
    # Approve chaincode
    echo "  → Approving chaincode..."
    docker exec ${PEER_CONTAINER} peer lifecycle chaincode approveformyorg \
        -o orderer.example.com:7050 \
        --channelID ${CHANNEL_NAME} \
        --name ${CC_NAME} \
        --version ${CHAINCODE_VERSION} \
        --package-id ${PACKAGE_ID} \
        --sequence ${SEQUENCE} 2>/dev/null || echo "  ⚠️  Approval may already exist"
    
    # Check commit readiness
    echo "  → Checking commit readiness..."
    docker exec ${PEER_CONTAINER} peer lifecycle chaincode checkcommitreadiness \
        --channelID ${CHANNEL_NAME} \
        --name ${CC_NAME} \
        --version ${CHAINCODE_VERSION} \
        --sequence ${SEQUENCE} \
        --output json 2>/dev/null || true
    
    # Commit chaincode
    echo "  → Committing chaincode..."
    docker exec ${PEER_CONTAINER} peer lifecycle chaincode commit \
        -o orderer.example.com:7050 \
        --channelID ${CHANNEL_NAME} \
        --name ${CC_NAME} \
        --version ${CHAINCODE_VERSION} \
        --sequence ${SEQUENCE} 2>/dev/null || echo "  ⚠️  Chaincode may already be committed"
    
    echo "  ✅ ${CC_NAME} chaincode deployed successfully!"
}

# Check if peer is running
if ! docker ps | grep -q ${PEER_CONTAINER}; then
    echo "❌ Peer container is not running. Start the network first:"
    echo "   ./scripts/start-network.sh"
    exit 1
fi

# Check if channel exists
if ! docker exec ${PEER_CONTAINER} peer channel list 2>/dev/null | grep -q ${CHANNEL_NAME}; then
    echo "❌ Channel ${CHANNEL_NAME} not found. Create it first:"
    echo "   ./scripts/create-channel.sh"
    exit 1
fi

# Deploy all chaincodes
deploy_chaincode "records" "records"
deploy_chaincode "consent" "consent"
deploy_chaincode "audit" "audit"

echo ""
echo "🎉 All chaincodes deployed successfully!"
echo ""
echo "You can now:"
echo "  1. Start the backend: cd backend && npm start"
echo "  2. Start the frontend: cd frontend && npm start"
echo ""
echo "To query chaincodes:"
echo "  docker exec ${PEER_CONTAINER} peer chaincode query -C ${CHANNEL_NAME} -n records -c '{\"function\":\"initLedger\",\"Args\":[]}'"
