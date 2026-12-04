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

test('a recorded share cost gives way to the dated valuation and clears on exit',()=>{
  const cost={id:'cost',status:'authorized',time:{precision:'day',value:'1984-05-01'},
    debit:[{account:'asset.equity.aion_labs',usd_cents:500}],ownership_effects:[{company_id:'actor.labs',sequence:1,economic_ppm:500000}]};
  const exit={id:'sale',status:'authorized',time:{precision:'day',value:'1985-01-01'},ownership_effects:[{company_id:'actor.labs',sequence:2,economic_ppm:0}]};
  const valuation={company_id:'actor.labs',occasion:'year_end',as_of:'1984-12-31',equity_value_usd_cents:2000};
  const [mid,year,sold]=capitalSnapshots([cost,exit],[valuation],new Map());
  assert.equal(mid.amounts.get('actor.labs'),500);assert(mid.atCost.has('actor.labs'));
  assert.equal(year.amounts.get('actor.labs'),1000);assert(!year.atCost.has('actor.labs'));
  assert.equal(sold.amounts.get('actor.labs'),0);assert(!sold.atCost.has('actor.labs'));
});
