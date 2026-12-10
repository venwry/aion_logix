// Freezes the result of a finished launch review as temporary calculation data.
// Usage: node tools/generate-launch-baseline.js <launch id>
import fs from 'node:fs';
import crypto from 'node:crypto';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const id=process.argv[2];
const config=read('data_calculation/launch_baseline_assumptions.json');
const launch=config.launches.find(l=>l.id===id);
if(!launch)throw Error('Unknown launch '+id+'; known: '+config.launches.map(l=>l.id).join(', '));
const files=['manufacturing_costs','product_pricing','annual_sales','sales_forecast'].map(n=>'data_calculation/'+n+'.json');
const [costs,pricing,sales,forecast]=files.map(read);
const price=new Map(pricing.product_pricing.map(p=>[p.product_id,p.estimates.find(e=>e.date>=launch.price_date)]));
const units=(product,year,scenario)=>sales.annual_sales.filter(r=>r.product_id===product&&r.year===year&&(r.scenario||'baseline')===scenario).reduce((s,r)=>s+r.estimated_units,0);
const offerings=costs.manufacturing_costs.filter(p=>p.launch_date<=launch.offerings_launched_until).map(p=>{
 const e=price.get(p.product_id);
 return {product_id:p.product_id,name:p.product_name,kind:p.kind,launch_date:p.launch_date,
  at_launch:e?{date:e.date,manufacturing_cost:e.manufacturing_cost,retail_price:e.retail_price,dealer_margin:e.computerland_fee,logix_margin:e.profit}:null,
  units:Object.fromEntries(launch.years.map(y=>[y,Object.fromEntries(['conservative','baseline','upside'].map(s=>[s,units(p.product_id,y,s)]))]))};
});
const halves=Object.fromEntries(Object.entries(forecast).filter(([,v])=>Array.isArray(v)).map(([scenario,rows])=>[scenario,rows.filter(r=>launch.years.includes(r.year)).map(r=>({year:r.year,half:r.half,computers:r.computers,retail_sales_usd:Math.round(r.revenue),margin_usd:Math.round(r.contribution),overhead_usd:Math.round(r.overhead),cumulative_earnings_usd:Math.round(r.earnings)}))]));
const out={launch_baseline:{id:launch.id,title:launch.title,status:'temporary review data; not foundation data',evidence:launch.evidence,
 source_sha256:Object.fromEntries(files.map(f=>[f,sha(f)])),offerings,logix_programme_by_half_year:halves,company_estimates_usd_millions:launch.company_estimates_usd_millions}};
const target='data_calculation/launch_baseline_'+launch.id+'.json';
fs.writeFileSync(target,JSON.stringify(out,null,2)+'\n');
console.log('Wrote '+target+': '+offerings.length+' offerings.');
