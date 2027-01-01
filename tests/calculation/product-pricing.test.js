import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {pricingAmounts,competitionBasket} from '../../code/product-pricing-model.js';
import {validateProductPricing} from '../../tools/validate-product-pricing.js';
test('dealer margin is a share of retail, retail is the midpoint and losses are retained',()=>{
 assert.deepEqual(pricingAmounts(100,200,{margin:.25,capped:false}),{manufacturing_cost:100,computerland_fee:42.86,break_even:142.86,competition_price:200,retail_price:171.43,profit:28.57});
 assert.ok(pricingAmounts(100,80,{margin:.25,capped:true,cap:2,floor:false}).profit<0);assert.equal(pricingAmounts(100,80).retail_price,133.34);assert.ok(pricingAmounts(100,80).profit>=0);assert.equal(pricingAmounts(0,0).profit,0);assert.equal(pricingAmounts(100,null).retail_price,null);assert.throws(()=>pricingAmounts(100,NaN));
 assert.deepEqual(pricingAmounts(100,200,{margin:0,capped:true,cap:2}),{manufacturing_cost:100,computerland_fee:0,break_even:100,competition_price:200,retail_price:150,profit:50});
});
test('retail is capped at twice manufacturing cost except where the policy exempts the offering',()=>{
 const capped=pricingAmounts(10.21,100);
 assert.equal(capped.retail_price,20.42);
 assert.equal(capped.computerland_fee,5.11);
 assert.equal(capped.profit,5.1);
 assert.equal(pricingAmounts(100,280).retail_price,200);
 assert.equal(pricingAmounts(0,100).retail_price,0);
 assert.equal(pricingAmounts(14.67,150,{margin:.35,capped:false}).retail_price,99.8);
 assert.equal(pricingAmounts(14.67,150,{margin:.35,capped:false,share:.4}).retail_price,60);
});
const version=(number,from,quantity,target='device.disk')=>({version_number:number,effective_from:{kind:'date',value:from},effective_until:{kind:'simulation_end'},composition_definition:[{target:{record_id:target,version_number:1},quantity}]});
test('competition follows quantities, pinned descendants, and stops at priced scope',()=>{
 const old=version(1,'1978-01-01',2);old.effective_until={kind:'date',value:'1982-01-01'};
 const i=new Map([['product.host',{id:'product.host',composition_history:[old,version(2,'1982-01-01',1)]}],['device.disk',{id:'device.disk',composition_history:[version(1,'1978-01-01',99,'base_part.ignored')]}]]);
 const a={allow_planning:true,records:[{record_id:'device.disk',profile_id:'disk',multiplier:1,basis:'Complete disk'}],profiles:[{id:'disk',basis:'Comparable disks',observations:[{date:'1978-01-01',status:'planning',comparables:[{name:'A',price:400},{name:'B',price:600}]}]}]};
 assert.equal(competitionBasket(i,a,'product.host','1981-12-15').competition_price,1000);assert.equal(competitionBasket(i,a,'product.host','1982-06-15').competition_price,500);
 assert.equal(competitionBasket(i,{...a,allow_planning:false},'product.host','1982-06-15').competition_price,null);
 assert.throws(()=>competitionBasket(i,a,'product.host','1977-12-15'),/dated product composition/);
});
test('all current products and dates have reproducible explicitly provisional prices',()=>{
 assert.deepEqual(validateProductPricing(),[]);const d=JSON.parse(fs.readFileSync('data_calculation/product_pricing.json'));const c=JSON.parse(fs.readFileSync('data_calculation/manufacturing_costs.json'));assert.equal(d.product_pricing.length,c.manufacturing_costs.length);
 for(const p of d.product_pricing)for(const e of p.estimates){assert.equal(e.comparison.status,'planning');assert.ok(Number.isFinite(e.competition_price));assert.equal(e.profit,Math.round((e.retail_price-e.break_even)*100)/100);}
});

test('list prices are held and computers use the 2.25 cap',()=>{
 // A ceiling (the previous list price) stops a rise; the break-even floor can still override it.
 assert.equal(pricingAmounts(1100,3550,{margin:.25,capped:true,cap:2.25,ceiling:2289.19}).retail_price,2289.19);
 assert.equal(pricingAmounts(1000,3550,{margin:.25,capped:true,cap:2.25}).retail_price,2250);
 assert.equal(pricingAmounts(1900,3550,{margin:.25,capped:true,cap:2.25,ceiling:2000}).retail_price,2533.34);
 const d=JSON.parse(fs.readFileSync('data_calculation/product_pricing.json')),c=JSON.parse(fs.readFileSync('data_calculation/manufacturing_costs.json'));
 const kinds=new Map(c.manufacturing_costs.map(r=>[r.product_id,r.kind]));
 const mono=d.product_pricing.find(p=>p.product_id==='product.aurelia_mono').estimates;
 assert.ok(Math.abs(mono[0].retail_price-mono[0].manufacturing_cost*2.25)<0.011);
 const resetsBy=JSON.parse(fs.readFileSync('data_calculation/product_pricing_assumptions.json')).channel_policy.price_hold_resets_by_product||{};
 // An enhanced revision is priced anew: the first dated price on or after a reset may rise.
 for(const p of d.product_pricing){if(kinds.get(p.product_id)==='service')continue;let previous=null;const resets=(resetsBy[p.product_id]||[]).map(r=>({...r}));for(const e of p.estimates){if(e.retail_price===null)continue;const reset=resets.find(r=>!r.done&&r.from<=e.date);if(reset){reset.done=true;previous=null;}const floor=Math.ceil(e.manufacturing_cost/(1-e.computerland_fee/e.retail_price)*100)/100;if(previous!==null)assert.ok(e.retail_price<=previous+0.005||e.retail_price<=floor+0.02,p.product_id+' '+e.date);previous=e.retail_price;}}
});
test('a margin cap limits the maker margin per unit and never breaks the break-even floor',()=>{
 const capped=pricingAmounts(1000,4000,{margin:.25,capped:true,cap:2.25,profitCap:650});
 assert.equal(capped.profit,650);assert(Math.abs(capped.retail_price-(1000+650)/.75)<.01);
 const free=pricingAmounts(1000,4000,{margin:.25,capped:true,cap:2.25});assert(free.profit>650);
 const low=pricingAmounts(1000,1200,{margin:.25,capped:true,cap:2.25,profitCap:650});assert(low.retail_price>=1000/.75);
});
