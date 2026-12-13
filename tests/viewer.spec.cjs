const {test,expect}=require('@playwright/test');
test('documentation, diagrams, JSON and active prototype',async({page})=>{
 await page.goto('/docs/viewer.html#editing');
 await expect(page.locator('article h1')).toContainText('Editing rules');
 await expect(page.locator('.diagram svg')).toBeVisible();
 await page.getByRole('button',{name:'Kod źródłowy'}).click();
 await expect(page.locator('#content pre')).toContainText('```mermaid');
 await page.getByRole('button',{name:'Podgląd',exact:true}).click();
 await page.getByRole('link',{name:'Data · actor',exact:true}).click();
 await expect(page.locator('#content')).toContainText('actor.adam');
});
test('local files, invalid JSON, sanitized Markdown and sandbox',async({page})=>{
 await page.goto('/docs/viewer.html');
 await expect(page.locator('article h1')).toBeVisible();
 await page.locator('#file').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{bad')});
 await expect(page.getByRole('status')).toContainText('Błąd podglądu');
 await page.locator('#file').setInputFiles({name:'safe.md',mimeType:'text/markdown',buffer:Buffer.from('# Local document\n<script>window.attacked=true</script><img src=x onerror="window.attacked=true">')});
 await expect(page.locator('article h1')).toHaveText('Local document');
 expect(await page.evaluate(()=>window.attacked)).toBeUndefined();
 await page.locator('#file').setInputFiles({name:'demo.js',mimeType:'text/javascript',buffer:Buffer.from('document.body.textContent="JS works";try {parent.document.body.dataset.attacked="yes"}catch(e){}')});
 await expect(page.frameLocator('iframe').locator('body')).toHaveText('JS works');
 expect(await page.locator('body').getAttribute('data-attacked')).toBeNull();
});
test('navigation exposes the current guides',async({page})=>{
 await page.goto('/docs/viewer.html#model-guide');
 await expect(page.locator('article h1')).toContainText('Current model guide');
 await expect(page.locator('.diagram svg')).toBeVisible();
 await expect(page.getByRole('status')).toBeEmpty();
 await page.getByRole('link',{name:'Repository map',exact:true}).click();
 await expect(page.locator('article')).toContainText('code/review-log.js');
 await page.getByRole('link',{name:'Storytelling — file reference',exact:true}).click();
 await expect(page.locator('article')).toContainText('eight active JSON files');
 await page.getByRole('link',{name:'Reference rules — dependencies and launches',exact:true}).click();
 await expect(page.locator('article h1')).toHaveText('References: current authoring rules');
 await expect(page.locator('article')).toContainText('Do not convert every old subject into an input');
});
