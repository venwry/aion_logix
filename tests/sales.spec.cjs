const {test,expect}=require('@playwright/test');
test('sales page exposes scenarios, dated trends and separate product and partner estimates',async({page})=>{
 await page.goto('/code/product-catalog.html');
 await page.getByRole('link',{name:'Sales & ROI'}).click();
 await expect(page.locator('#history tr')).toHaveCount(6);
 const initial=await page.locator('#cards').innerText();
 await page.locator('#scenario').selectOption('conservative');
 await expect(page.locator('#cards')).not.toHaveText(initial);
 await page.locator('#frequency').selectOption('Half-year');
 await page.locator('#metric').selectOption('roi');
 await expect(page.locator('#trend .trend-item')).toHaveCount(12);
 await expect(page.locator('#products tr')).toHaveCount(106);
 await page.locator('#year').selectOption('1978');
 await expect(page.locator('#cards')).toContainText('1978');
 await page.getByText('European channel estimates',{exact:true}).click();
 await expect(page.locator('#europe')).toContainText('0 computers');
 await page.setViewportSize({width:390,height:844});
 await expect(page.getByRole('heading',{name:'Sales, market share & ROI'})).toBeVisible();
});
test('standard adoption reconciles channel units and US buyer segment shares',async({page})=>{
 const forecast=require('../data_calculation/sales_forecast.json');
 const assumptions=require('../data_calculation/sales_assumptions.json');
 const clone=assumptions.vendors.findIndex(v=>v.name==='North Star and Vector licensed systems');
 const ibm=assumptions.vendors.findIndex(v=>v.name==='IBM and PC-compatible alternatives');
 await page.goto('/code/sales.html');
 for(const scenario of ['baseline','conservative']){
  await page.locator('#scenario').selectOption(scenario);
  const periods=forecast[scenario].filter(p=>p.year===1983);
  const us=periods.reduce((n,p)=>n+p.computers+p.vendorUnits[clone],0);
  const total=us+periods.flatMap(p=>p.partnerSales).reduce((a,b)=>a+b,0);
  const percent=(n,d)=>(100*n/d).toFixed(1)+'%';
  const cells=page.locator('#standard-history tr').last().locator('td');
  await expect(cells.nth(4)).toHaveText(percent(us,periods.reduce((n,p)=>n+p.market,0)));
  await expect(cells.last()).toHaveText(total.toLocaleString('en-US'));
  const entry=periods.map(p=>p.segments.find(s=>s.id==='entry'));
  await expect(page.locator('#segments tr').first().locator('td').nth(6)).toHaveText(percent(entry.reduce((n,s)=>n+s.vendorUnits[ibm],0),entry.reduce((n,s)=>n+s.market,0)));
 }
 await page.locator('#frequency').selectOption('Half-year');
 await expect(page.locator('#standard-history tr')).toHaveCount(12);
 await page.locator('#year').selectOption('1981');
 await expect(page.locator('#segments tr').first().locator('td').nth(6)).toHaveText('0.0%');
});
