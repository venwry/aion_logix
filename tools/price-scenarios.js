// Four price scenarios for the computers of a launch: units, revenue and profit under each.
// Usage: node tools/price-scenarios.js <launch date YYYY-MM-DD> <first year> <last year> <product id> [<product id> ...] [--positions=0.2,0.4,0.6,0.8]
// Nothing is written: the table is printed for the author's price decision.
import fs from 'node:fs';
import {generateSales} from './generate-sales.js';
// With --positions=0.2,0.4,0.6,0.8 the scenarios are price positions instead: each price sits that share of the way from break-even to the rival system (P1, P2, ...).
const args=process.argv.slice(2),positions=args.find(a=>a.startsWith('--positions='))?.slice(12).split(',').map(Number);
const [date,first,last,...ids]=args.filter(a=>!a.startsWith('--'));
if(!date||!ids.length)throw Error('Usage: node tools/price-scenarios.js <launch date> <first year> <last year> <product id> ...');
const pricing=JSON.parse(fs.readFileSync('data_calculation/product_pricing.json')).product_pricing;
const costs=JSON.parse(fs.readFileSync('data_calculation/manufacturing_costs.json')).manufacturing_costs;
const names=new Map(costs.map(p=>[p.product_id,p.product_name]));
const at=id=>{const row=pricing.find(p=>p.product_id===id);if(!row)throw Error('Unknown offering '+id);const e=row.estimates.find(x=>x.date>=date&&x.retail_price);if(!e)throw Error('No price for '+id+' from '+date);return e;};
const dealer=e=>e.computerland_fee/e.retail_price,breakEven=e=>e.manufacturing_cost/(1-dealer(e));
// Each scenario gives the launch price of one computer from its break-even, its rule price and its comparable rival system.
const scenarios=[
 ['Low','halfway between break-even and the rule price',e=>(breakEven(e)+e.retail_price)/2],
 ['Rule','the price the pricing rules give',e=>e.retail_price],
 ['Rival','the price of the comparable rival system',e=>e.competition_price],
 ['Premium','15% above the rival system',e=>e.competition_price*1.15]];
if(positions)scenarios.splice(0,scenarios.length,...positions.map((x,i)=>['P'+(i+1),Math.round(x*100)+'% of the way from break-even to the rival system',e=>breakEven(e)+x*(e.competition_price-breakEven(e))]));
const years=[];for(let y=Number(first);y<=Number(last);y++)years.push(y);
const money=n=>(n/1e6).toFixed(1),count=n=>Math.round(n).toLocaleString('en-US');
const rows=[];
for(const [name,meaning,priceOf] of scenarios){
 const factor=new Map(ids.map(id=>[id,priceOf(at(id))/at(id).retail_price]));
 // The launch price moves; later price changes of the same offering keep their proportion to it.
 const adjust=(id,e)=>{if(!factor.has(id)||!e.retail_price)return e;const retail=e.retail_price*factor.get(id),fee=retail*dealer(e);return {...e,retail_price:retail,computerland_fee:fee,profit:retail-fee-e.manufacturing_cost};};
 const {annual_sales,forecast}=generateSales(adjust),base=forecast.baseline;
 const before=base.filter(p=>p.year<years[0]).at(-1)?.earnings??0;
 rows.push({name,meaning,prices:ids.map(id=>Math.round(priceOf(at(id)))),
  years:years.map(y=>{const halves=base.filter(p=>p.year===y);return {y,line:annual_sales.filter(s=>s.scenario==='baseline'&&s.year===y&&ids.includes(s.product_id)).reduce((n,s)=>n+s.estimated_units,0),computers:halves.reduce((n,p)=>n+p.computers,0),revenue:halves.reduce((n,p)=>n+p.revenue,0),contribution:halves.reduce((n,p)=>n+p.contribution,0)};}),
  result:base.filter(p=>p.year===years.at(-1)).at(-1).earnings-before});
}
console.log('Price scenarios at '+date+' (baseline sales case; USD million unless stated)\n');
console.log('Computers: '+ids.map(id=>names.get(id)||id).join(' | ')+'\n');
for(const r of rows){
 console.log(r.name+' ('+r.meaning+'): launch prices USD '+r.prices.map(count).join(' | '));
 for(const y of r.years)console.log('  '+y.y+': these computers '+count(y.line)+'; all Logix computers '+count(y.computers)+'; retail sales '+money(y.revenue)+'; margin before overhead '+money(y.contribution));
 console.log('  Logix result over '+years[0]+'–'+years.at(-1)+' after overhead: '+money(r.result)+'\n');
}
console.log('The sales model moves Logix share with value for money against the rival system, within limits; the strength of that effect is an estimate.');
