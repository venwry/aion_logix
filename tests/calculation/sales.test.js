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
   if(p.channel){if(p.channel.dealerCapacity!=null){assert(p.channel.dealerUnits<=p.channel.dealerCapacity);assert(p.channel.salesmen<=p.channel.salesmenPlanned);}else assert(p.channel.dealersNeeded>0);assert.equal(p.computers,p.channel.dealerUnits+p.directUnits+p.storeUnits);}
   assert.equal(p.market-p.historical,p.added);
   assert.equal(p.computers,p.vendorUnits[0]);
   assert.equal(p.vendorUnits.at(-1),0); // Independent IBM clones cannot license the IBM OS.
   assert(Math.abs(p.earnings/p.capital-p.roi)<1e-6);
   if(p.year<1982)assert.equal(p.vendorUnits[5]+p.vendorUnits[6],0);
  }
 }
 assert.equal(annual_sales.filter(p=>p.scenario==='baseline'&&p.year===1983).length,77); // Corinna Mono HD and Color HD ended in June 1982; Corinna Mono is on sale; two Abacus upgrades of June 1982 added again from then
 assert(!annual_sales.some(p=>p.product_id.includes('artemis')&&p.year===1979&&p.estimated_units>0));
 assert(!annual_sales.some(p=>p.product_id==='product.athena'&&p.year<1983));
 assert(forecast.upside.at(-1).computers>forecast.baseline.at(-1).computers);
});
