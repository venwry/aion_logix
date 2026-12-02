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
