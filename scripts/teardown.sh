#!/bin/bash
# scripts/teardown.sh
set -e

echo "Tearing down MedVault Fabric network..."

cd blockchain-network

# Stop and remove containers
docker-compose -f docker-compose.yaml down -v

# Remove generated artifacts
echo "Cleaning up generated files..."
rm -rf crypto-config
rm -rf system-genesis-block
rm -rf channel-artifacts

echo "✅ Network teardown complete!"
