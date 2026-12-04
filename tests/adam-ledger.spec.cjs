const {test,expect}=require('@playwright/test');
const {createHash}=require('node:crypto');
test('unpopulated ledger and capital views are available from sales',async({page})=>{
 await page.goto('/code/sales.html');await page.getByRole('link',{name:'Adam’s ledger'}).click();
 await expect(page.getByText('No transactions have been recorded yet.')).toBeVisible();
 await page.getByRole('tab',{name:'Capital structure'}).click();
 await expect(page.getByText('Capital history will appear',{exact:false})).toBeVisible();
});
test('transaction filters, story links and dated stake values',async({page})=>{
 const {stable}=await import('../code/review-log.js');
 const source='event.logix_separation_1984';
 const gain={id:'financial_transaction.gain',title:'Trading gain',owner_id:'actor.adam',time:{precision:'year',value:'1984'},description:'Gain in {market}',parameters:[{key:'market',value:'London'}],debit:[{account:'asset.trading_portfolio',usd_cents:200}],credit:[{account:'income.trading_gain',usd_cents:200}]};
 const shares={...gain,id:'financial_transaction.stake',title:'Initial stake',time:{precision:'day',value:'1984-05-01'},source_ids:[source],ownership_effects:[{company_id:'actor.labs',sequence:1,reason:'opening',economic_ppm:500000}]};
 delete shares.debit;delete shares.credit;
 const tx=[gain,shares];
 async function mock(path,obj){await page.route('**/'+path,route=>route.fulfill({json:obj}));}
 await mock('financial_transaction.json',{financial_transaction:tx});
 await mock('authorization.json',{authorization:tx.map(t=>({record_id:t.id,state:'authorized',content_sha256:createHash('sha256').update(JSON.stringify(stable(t))).digest('hex')}))});
 await mock('company_equity_valuation.json',{company_equity_valuation:[{company_id:'actor.labs',occasion:'mid_year',as_of:'1984-06-30',equity_value_usd_cents:20000}]});
 await page.goto('/code/adam-ledger.html');await expect(page.locator('#rows tr')).toHaveCount(2);
 await page.getByRole('button',{name:'Amount (USD)'}).click();await expect(page.locator('#rows tr').first()).toContainText('Initial stake');
 await page.getByLabel('Filter transactions').fill('trading');await expect(page.locator('#rows tr')).toHaveCount(1);
 await page.getByLabel('Filter transactions').fill('Initial stake');await expect(page.locator('#rows a').last()).toHaveAttribute('href','browser.html#'+source);
 await page.getByRole('tab',{name:'Capital structure'}).click();await expect(page.locator('#balances tbody tr').first()).toContainText('$100.00');
 await expect(page.locator('#balances tbody tr').last()).toContainText('Valuation missing: AION Labs');
 await expect(page.locator('.cap-track')).toHaveCount(2);
});
