// blockchain-network/chaincode/records/contract.js
'use strict';
const { Contract } = require('fabric-contract-api');

class RecordsContract extends Contract {

  async initLedger(ctx) {
    console.info('Initializing Records Ledger');
  }

  async registerRecord(ctx, id, patientId, storageHash, metadata) {
    const rec = {
      id,
      patientId,
      storageHash,
      metadata: metadata || null,
      createdAt: new Date().toISOString()
    };
    await ctx.stub.putState(`RECORD_${id}`, Buffer.from(JSON.stringify(rec)));
    return rec;
  }

  async getRecord(ctx, id) {
    const data = await ctx.stub.getState(`RECORD_${id}`);
    if (!data || data.length === 0) {
      throw new Error(`Record ${id} not found`);
    }
    return JSON.parse(data.toString());
  }

  async queryRecordsByPatient(ctx, patientId) {
    const iterator = await ctx.stub.getStateByRange('RECORD_', 'RECORD_z');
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

module.exports = RecordsContract;
