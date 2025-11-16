#!/bin/bash
# scripts/generate-certificates.sh
set -e

echo "Generating crypto material for MedVault network..."

# Check if cryptogen is available
if ! [ -x "$(command -v cryptogen)" ]; then
  echo "Error: cryptogen not found. Please install Hyperledger Fabric binaries." >&2
  echo "Download from: https://github.com/hyperledger/fabric/releases" >&2
  exit 1
fi

# Generate crypto material
cd blockchain-network
cryptogen generate --config=./crypto-config.yaml --output=./crypto-config

echo "✅ Crypto material generated successfully in blockchain-network/crypto-config/"
