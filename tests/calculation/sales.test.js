import test from 'node:test';
import assert from 'node:assert/strict';
import {generateSales} from '../../tools/generate-sales.js';

test('forecast conserves buyers, isolates dated launches and reconciles returns',()=>{
 const {forecast,annual_sales}=generateSales();
 for(const periods of Object.values(forecast)){
  assert.equal(periods.length,14);
  for(const p of periods){
   assert.equal(p.vendorUnits.reduce((a,b)=>a+b),p.market);
   assert.equal(p.segments.reduce((n,s)=>n+s.market,0),p.market);
   for(const s of p.segments)assert.equal(s.vendorUnits.reduce((a,b)=>a+b),s.market);
   p.vendorUnits.forEach((units,i)=>assert.equal(units,p.segments.reduce((n,s)=>n+s.vendorUnits[i],0)));
   if(p.year===1979)assert.equal(p.segments.find(s=>s.id==='advanced').vendorUnits[0],0);
   assert.equal(p.market-p.historical,p.added);
   assert.equal(p.computers,p.vendorUnits[0]);
   assert.equal(p.vendorUnits.at(-1),0); // Independent IBM clones cannot license the IBM OS.
   assert(Math.abs(p.earnings/p.capital-p.roi)<1e-6);
   if(p.year<1982)assert.equal(p.vendorUnits[5]+p.vendorUnits[6],0);
  }
 }
 assert.equal(annual_sales.filter(p=>p.scenario==='baseline'&&p.year===1983).length,106);
 assert(!annual_sales.some(p=>p.product_id==='product.athena'&&p.year<1983));
 assert(forecast.upside.at(-1).computers>forecast.baseline.at(-1).computers);
});
