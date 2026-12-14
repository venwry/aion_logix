import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {buildOem} from '../../tools/generate-oem.js';import {readCostFoundation} from '../../tools/generate-manufacturing-costs.js';
const read=n=>JSON.parse(fs.readFileSync('data_calculation/'+n+'.json'));
const a=read('oem_assumptions'),stored=read('oem_sales');
test('stored OEM sales are reproducible from the inputs',()=>{
 assert.deepEqual(buildOem(readCostFoundation(),read('manufacturing_cost_assumptions'),a,read('annual_sales').annual_sales,read('product_pricing')),stored);
});
test('every OEM line-year has a price above zero and consistent money figures',()=>{
 for(const l of stored.oem_sales.lines){assert(l.price_usd>0&&l.units>0);assert.equal(l.revenue_usd,l.destinations?l.destinations.reduce((n,d)=>n+d.revenue_usd,0):Math.round(l.units*l.price_usd));if(l.destinations)assert.equal(l.destinations.reduce((n,d)=>n+d.units,0),l.units);assert.equal(l.profit_usd,l.revenue_usd-l.cost_usd);}
});
test('commodity memory is not sold outside below cost',()=>{
 for(const l of stored.oem_sales.lines.filter(l=>l.line_id==='memory_16k'))assert(l.price_usd>l.unit_cost_usd,l.year+' sold below cost');
});
test('the statement charges unused factory cost only when the line is under-loaded',()=>{
 for(const s of stored.oem_sales.statement){assert(s.line_load<=1);const l2=a.factory.second_line,s2=l2.wafer_starts_per_year[s.year]||0,idle2=(l2.fixed_cost_usd[s.year]||0)*(1-(s2?Math.min(1,s.second_line_wafers_used/s2):0));
  assert(Math.abs(s.unused_factory_cost_usd-idle2-a.factory.fixed_cost_usd[s.year]*(1-Math.min(1,s.wafers_used/a.factory.wafer_starts_per_year[s.year])))<1000);}
});
