// blockchain-network/chaincode/audit/contract.js
'use strict';
const { Contract } = require('fabric-contract-api');

class AuditContract extends Contract {
  async initLedger(ctx) {
    console.info('Initializing Audit Ledger');
  }

  async logEvent(ctx, id, eventType, actorId, resourceHash, details) {
    const event = {
      id,
      eventType,
      actorId,
      resourceHash,
      details,
      createdAt: new Date().toISOString()
    };
    await ctx.stub.putState(`AUDIT_${id}`, Buffer.from(JSON.stringify(event)));
    return event;
  }

  async getAudit(ctx, id) {
    const data = await ctx.stub.getState(`AUDIT_${id}`);
    if (!data || data.length === 0) {
      throw new Error(`Audit ${id} not found`);
    }
    return JSON.parse(data.toString());
  }

  async queryAudits(ctx, limitStr) {
    const iterator = await ctx.stub.getStateByRange('AUDIT_', 'AUDIT_z');
    const results = [];
    while (true) {
      const res = await iterator.next();
      if (res.value && res.value.value.toString()) {
        const obj = JSON.parse(res.value.value.toString());
        results.push(obj);
      }
      if (res.done) {
        await iterator.close();
        break;
      }
    }
    // simple limit
    const limit = parseInt(limitStr || '200', 10);
    return results.slice(0, limit);
  }
}

module.exports = AuditContract;
