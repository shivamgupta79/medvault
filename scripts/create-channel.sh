#!/bin/bash
# scripts/create-channel.sh
set -e

CHANNEL_NAME=medvaultchannel
ORDERER_CA=/etc/hyperledger/orderer/msp/tlscacerts/tlsca.example.com-cert.pem

echo "Creating channel: ${CHANNEL_NAME}"

# Generate channel configuration transaction
cd blockchain-network
mkdir -p channel-artifacts

if ! [ -x "$(command -v configtxgen)" ]; then
  echo "Error: configtxgen not found. Install Fabric binaries." >&2
  exit 1
fi

configtxgen -profile MedVaultSingleNode \
  -outputCreateChannelTx ./channel-artifacts/${CHANNEL_NAME}.tx \
  -channelID ${CHANNEL_NAME}

echo "✅ Channel configuration created"

# Create channel using peer CLI
docker exec -e CORE_PEER_LOCALMSPID=MedVaultMSP \
  -e CORE_PEER_MSPCONFIGPATH=/etc/hyperledger/fabric/users/Admin@medvault.example.com/msp \
  peer0.medvault.example.com \
  peer channel create \
  -o orderer.example.com:7050 \
  -c ${CHANNEL_NAME} \
  -f /etc/hyperledger/channel-artifacts/${CHANNEL_NAME}.tx

echo "✅ Channel created"

# Join peer to channel
docker exec -e CORE_PEER_LOCALMSPID=MedVaultMSP \
  -e CORE_PEER_MSPCONFIGPATH=/etc/hyperledger/fabric/users/Admin@medvault.example.com/msp \
  peer0.medvault.example.com \
  peer channel join \
  -b ${CHANNEL_NAME}.block

echo "✅ Peer joined channel"
