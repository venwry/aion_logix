import test from 'node:test';
import assert from 'node:assert/strict';
import {capitalSnapshots} from '../../code/adam-capital.js';

test('a later sale overrides the overlapping IPO month in either input order',()=>{
  const equity=(time,sequence,economic_ppm)=>({id:'tx.'+sequence,status:'authorized',time,
    ownership_effects:[{company_id:'actor.logix',sequence,economic_ppm}]});
  const ipo=equity({value:'1984-11',precision:'month'},2,595000);
  const sale=equity({value:'1984-11-19',precision:'day'},3,0);
  for(const rows of [[sale,ipo],[ipo,sale]]) {
    assert.equal(capitalSnapshots(rows,[],new Map()).at(-1).amounts.get('actor.logix'),0);
  }
});

test('opening coverage carries subsequent cash movements and preserves earlier snapshots',()=>{
  const entry=(id,value,account,usd_cents)=>({id,status:'authorized',time:{precision:'day',value},debit:[{account,usd_cents}]});
  const early=entry('early','1972-02-20','asset.cash',24800000);
  const opening=entry('opening','1979-01-01','asset.trading_portfolio',25000000000);
  const receipt=entry('receipt','1984-11-19','asset.cash',262500000000);
  const coverage=[{transaction_id:'opening',exclude_prior_postings_to:['asset.cash','asset.trading_portfolio'],description:'Other opening assets unresolved'}];
  const snapshots=capitalSnapshots([early,opening,receipt],[],new Map(),coverage);
  assert.equal(snapshots[0].amounts.get('asset.cash'),24800000);
  assert.equal(snapshots.at(-1).amounts.get('asset.cash'),262500000000);
  assert.equal(snapshots.at(-1).amounts.get('asset.trading_portfolio'),25000000000);
  assert.deepEqual(snapshots.at(-1).missing,['Other opening assets unresolved']);
});
