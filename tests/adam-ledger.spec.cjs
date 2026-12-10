const {test,expect}=require('@playwright/test');
const {createHash}=require('node:crypto');
test('unpopulated ledger and capital views are available from sales',async({page})=>{
 await page.route('**/financial_transaction.json',route=>route.fulfill({json:{financial_transaction:[]}}));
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
 await page.getByLabel('Filter transactions').fill('trading');await expect(page.locator('#rows tr')).toHaveCount(1);await expect(page.locator('#rows tr td').nth(5)).toHaveText('$2.00');
 await page.getByLabel('Filter transactions').fill('Initial stake');await expect(page.locator('#rows a').last()).toHaveAttribute('href','browser.html#'+source);
 await page.getByRole('tab',{name:'Capital structure'}).click();await expect(page.locator('#balances tbody tr').first()).toContainText('$100.00');
 await expect(page.locator('#balances tbody tr').last()).toContainText('Valuation missing: AION Labs');
 await expect(page.locator('.cap-total')).toHaveText(['$100.00','$2.00']);
 const widths=await page.locator('.cap-track span').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().width));
 expect(widths[1]/widths[0]).toBeCloseTo(.02,2);
 await expect(page.locator('.cap-key').filter({hasText:'AION Labs (shares and loans)'})).toHaveCount(1);
});

test('journal fills a wide viewport and preserves manually resized columns on filter',async({page})=>{
 await page.setViewportSize({width:1680,height:900});await page.goto('/code/adam-ledger.html');
 const handle=page.getByRole('separator',{name:'Resize Date column',exact:true});await expect(handle).toBeVisible();
 const table=page.locator('#journal table');expect((await table.boundingBox()).width).toBeGreaterThan(1600);
 const headers=table.locator('th');expect((await headers.nth(1).boundingBox()).width).toBeGreaterThan((await headers.first().boundingBox()).width);
 const before=Number(await handle.getAttribute('aria-valuenow'));await handle.focus();await handle.press('ArrowRight');
 await page.getByLabel('Filter transactions').fill('Logix');expect(Number(await handle.getAttribute('aria-valuenow'))).toBe(before+16);
});

test('stale header markup is replaced and both populated views initialize',async({page})=>{
 await page.route('**/adam-ledger.html',async route=>{
  const response=await route.fetch();
  await route.fulfill({response,body:(await response.text()).replace('<thead><tr></tr></thead>','<thead><tr><th>Legacy column</th></tr></thead>')});
 });
 await page.goto('/code/adam-ledger.html');
 await expect(page.locator('#status')).toBeHidden();
 await expect(page.locator('#journal th')).toHaveCount(7);
 expect(await page.locator('#rows tr').evaluateAll(rows=>rows.length>0&&rows.every(row=>row.cells.length===7))).toBe(true);
 const autofit=page.getByRole('button',{name:'Autofit all columns'});
 await page.getByRole('separator',{name:'Resize Date column',exact:true}).press('ArrowRight');
 await autofit.click();await expect(page.locator('#journal table')).toHaveAttribute('data-sizing','auto');
 await page.getByRole('tab',{name:'Capital structure'}).click();
 await expect(page.locator('.cap-track span').first()).toBeVisible();
 await expect(page.locator('.cap-total').last()).toContainText('$');
});

test('half-year summary covers 1972–89 and keyboard tabs wrap',async({page})=>{
 await page.goto('/code/adam-ledger.html');
 const tab=page.getByRole('tab',{name:'Half-year summary'});await tab.click();
 const rows=page.locator('#half-year-rows tr');await expect(rows).toHaveCount(36);
 await expect(rows.first()).toContainText('1972 H1');await expect(rows.last()).toContainText('1989 H2');
 await tab.press('ArrowRight');await expect(page.getByRole('tab',{name:'Transactions'})).toBeFocused();
});
