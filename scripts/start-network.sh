#!/bin/bash
# blockchain-network/scripts/start-network.sh
set -e

ROOT=$(pwd)
echo "Starting MedVault Fabric network (development)..."

# generate crypto if missing
if [ ! -d "./crypto-config" ]; then
  echo "crypto-config missing — generating..."
  ./scripts/generate-certificates.sh
fi

# generate genesis block if missing
if [ ! -f "./system-genesis-block/genesis.block" ]; then
  if ! [ -x "$(command -v configtxgen)" ]; then
    echo "configtxgen not found. Install Fabric binaries or use fabric-samples' test network." >&2
    exit 1
  fi
  mkdir -p system-genesis-block
  configtxgen -profile MedVaultSingleNode -channelID system-channel -outputBlock ./system-genesis-block/genesis.block
  echo "Generated genesis.block"
fi

# spin up docker components
docker-compose -f docker-compose.yaml up -d

echo "Give the network a few seconds..."
sleep 5

echo "Network started. Create channel and join peer (optional: run deploy script)."
