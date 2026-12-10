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
  assert.equal(snapshots[0].amounts.get('asset.liquid_capital'),24800000);
  assert.equal(snapshots.at(-1).amounts.get('asset.liquid_capital'),287500000000);
  assert.deepEqual(snapshots.at(-1).missing,['Other opening assets unresolved']);
});

test('a holding with missing valuation is excluded until valued and clears on exit',()=>{
  const cost={id:'cost',status:'authorized',time:{precision:'day',value:'1984-05-01'},
    debit:[{account:'asset.equity.aion_labs',usd_cents:500}],ownership_effects:[{company_id:'actor.labs',sequence:1,economic_ppm:500000}]};
  const exit={id:'sale',status:'authorized',time:{precision:'day',value:'1985-01-01'},ownership_effects:[{company_id:'actor.labs',sequence:2,economic_ppm:0}]};
  const valuation={company_id:'actor.labs',occasion:'year_end',as_of:'1984-12-31',equity_value_usd_cents:2000};
  const [mid,year,sold]=capitalSnapshots([cost,exit],[valuation],new Map());
  assert.equal(mid.amounts.has('actor.labs'),false);assert(mid.missing.length);
  assert.equal(year.amounts.get('actor.labs'),1000);
  assert.equal(sold.amounts.get('actor.labs'),0);
});

test('liquid balance uses posting dates, nets transfers and ignores pending entries',async()=>{
  const {transactionBalances}=await import('../../code/adam-capital.js');
  const tx=(id,value,precision,cents,status='authorized')=>({id,time:{value,precision},status,debit:[{account:'asset.trading_portfolio',usd_cents:cents}]});
  const annual=tx('annual','1984','year',200), first=tx('first','1984-05-01','day',100);
  const spend={...tx('spend','1984-06-30','day',0),credit:[{account:'asset.trading_portfolio',usd_cents:25}]};
  const balances=transactionBalances([annual,spend,tx('pending','1984','year',99,'unauthorized'),first],new Map());
  assert.deepEqual([...balances],[['first',100],['spend',75],['annual',275]]);
});

test('loans to a held company are shown inside that company\'s value',()=>{
  const cost={id:'cost',status:'authorized',time:{precision:'day',value:'1974-11-25'},
    debit:[{account:'asset.equity.aion_labs',usd_cents:500}],ownership_effects:[{company_id:'actor.labs',sequence:1,economic_ppm:1000000}]};
  const loan={id:'loan',status:'authorized',time:{precision:'year',value:'1975'},debit:[{account:'asset.loan_to.aion_labs',usd_cents:7000}],credit:[{account:'asset.trading_portfolio',usd_cents:7000}]};
  const valuations=['1974-12-31','1975-06-30','1975-12-31'].map(as_of=>({company_id:'actor.labs',occasion:as_of.endsWith('06-30')?'mid_year':'year_end',as_of,equity_value_usd_cents:2000}));
  const snapshots=capitalSnapshots([cost,loan],valuations,new Map());
  const last=snapshots.at(-1);
  assert.equal(last.amounts.get('actor.labs'),9000);
  assert.equal(last.amounts.has('asset.loan_to.aion_labs'),false);
  assert.equal(last.stakes.get('actor.labs').loan,7000);
  assert.equal(snapshots[0].amounts.get('actor.labs'),2000);
});
