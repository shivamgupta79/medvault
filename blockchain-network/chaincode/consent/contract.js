// blockchain-network/chaincode/consent/contract.js
'use strict';

const { Contract } = require('fabric-contract-api');

class ConsentContract extends Contract {

  async initLedger(ctx) {
    console.info('Initializing Consent Ledger');
    // seed nothing by default
  }

  async createConsent(ctx, id, patientId, providerId, recordId, allowed, expiresAt) {
    const consent = {
      id,
      patientId,
      providerId,
      recordId,
      allowed: allowed === 'true' || allowed === true,
      expiresAt: expiresAt || null,
      createdAt: new Date().toISOString()
    };
    await ctx.stub.putState(`CONSENT_${id}`, Buffer.from(JSON.stringify(consent)));
    return consent;
  }

  async revokeConsent(ctx, id) {
    const key = `CONSENT_${id}`;
    const data = await ctx.stub.getState(key);
    if (!data || data.length === 0) {
      throw new Error(`Consent ${id} not found`);
    }
    const consent = JSON.parse(data.toString());
    consent.allowed = false;
    consent.revokedAt = new Date().toISOString();
    await ctx.stub.putState(key, Buffer.from(JSON.stringify(consent)));
    return consent;
  }

  async getConsent(ctx, id) {
    const data = await ctx.stub.getState(`CONSENT_${id}`);
    if (!data || data.length === 0) {
      throw new Error(`Consent ${id} not found`);
    }
    return JSON.parse(data.toString());
  }

  async queryConsentsByPatient(ctx, patientId) {
    const iterator = await ctx.stub.getStateByRange('CONSENT_', 'CONSENT_z');
    const results = [];
    while (true) {
      const res = await iterator.next();
      if (res.value && res.value.value.toString()) {
        const obj = JSON.parse(res.value.value.toString());
        if (obj.patientId === patientId) results.push(obj);
      }
      if (res.done) {
        await iterator.close();
        break;
      }
    }
    return results;
  }
}

module.exports = ConsentContract;
