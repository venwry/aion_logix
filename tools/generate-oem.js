// Generate OEM sales of AION Labs and its yearly statement from the cost model,
// the Logix sales estimate and data_calculation/oem_assumptions.json.
import fs from 'node:fs';
import {createCostEstimator} from '../code/manufacturing-cost-model.js';
import {readCostFoundation} from './generate-manufacturing-costs.js';
const read=n=>JSON.parse(fs.readFileSync(new URL('../data_calculation/'+n+'.json',import.meta.url)));
const round=(v,d=0)=>Math.round(v*10**d)/10**d;
export function buildOem(index,costAssumptions,a,annualSales,pricing){
 const model=createCostEstimator(index,costAssumptions);
 const quote=(part,year)=>{const override=a.cost_overrides_usd?.[year]?.[part];let q;for(const d of [year+'-06-15',year+'-12-15',(year+1)+'-06-15'])try{q=model.partQuote(part,d);if(q)break;}catch{}
  if(!q)throw Error('No cost for '+part+' in '+year);return override?{...q,fabrication_cost:override,unit_cost:override*(1+costAssumptions.aion_chip_markup_rate)}:q;};
 // Chips costed by allowance carry no die count; they use no counted wafers.
 const goodPerWafer=q=>{const n=q.gross_die*q.wafer_completion*q.electrical_yield*(q.grade_fraction??1)*q.package_yield;return Number.isFinite(n)&&n>0?n:Infinity;};
 const lines=[],statement=[];
 for(const year of a.years){
  let outsideRevenue=0,outsideCost=0,wafers=0,wafers2=0;const second=a.factory.second_line;
  // Chips made on the second line's wafer size use its capacity, not the first line's.
  // A set of identical chips (a ROM set) takes one die per chip.
  const use=(q,n)=>{const w=n*(q.chip_count||1)/goodPerWafer(q);if(second&&q.wafer_diameter_mm===second.wafer_diameter_mm)wafers2+=w;else wafers+=w;};
  for(const line of a.lines){const units=line.outside_units[year]||0;if(!units)continue;
   if(!index.has(line.part_id))throw Error('Unknown part '+line.part_id);
   const q=quote(line.part_id,year),price=line.rule==='market_price'?line.price_usd[year]:round(q.fabrication_cost*line.cost_multiple[year],2);
   if(!(price>0))throw Error('No price for '+line.id+' in '+year);
   // A commodity line may be split by destination: each has its share of the units, a price against the US market price and the duty the buyer's country charges on chips from the United Kingdom.
   const dests=line.rule==='market_price'&&a.destinations?Object.entries(a.destinations.markets).map(([id,d])=>{const duty=d.duty_by_year?.[year]||0,n=Math.round(units*d.share),net=price*d.price_factor/(1+duty);return {id,units:n,duty_rate:duty,net_price_usd:round(net,2),revenue_usd:round(n*net)};}):null;
   const revenue=dests?dests.reduce((n,d)=>n+d.revenue_usd,0):units*price,cost=units*q.fabrication_cost;outsideRevenue+=revenue;outsideCost+=cost;use(q,units);
   lines.push({line_id:line.id,name:line.name,product_id:line.product_id,part_id:line.part_id,year,units,price_usd:price,unit_cost_usd:round(q.fabrication_cost,2),revenue_usd:round(revenue),cost_usd:round(cost),profit_usd:round(revenue-cost),...(dests?{destinations:dests}:{})});
  }
  let logixRevenue=0,logixCost=0;
  for(const s of annualSales.filter(s=>s.scenario==='baseline'&&s.year===year)){let e;try{e=model.estimate(s.product_id,year+'-12-15');}catch{continue;}if(!e)continue;
   for(const l of e.lines)if(l.category==='fabricated_parts'){let q;try{q=model.partQuote(l.record_id,year+'-12-15');}catch{continue;}const n=s.estimated_units*l.quantity;logixRevenue+=n*q.unit_cost;logixCost+=n*q.fabrication_cost;use(q,n);}
  }
  if(year<a.statement_from_year)continue;
  const starts=a.factory.wafer_starts_per_year[year],fixed=a.factory.fixed_cost_usd[year];if(!starts||!fixed)throw Error('No factory capacity for '+year);
  const starts2=second?.wafer_starts_per_year[year]||0,load2=starts2?Math.min(1,wafers2/starts2):0;
  if(wafers2>0&&!starts2)throw Error('Second-line chips before the second line exists in '+year);
  const load=Math.min(1,wafers/starts),unabsorbed=fixed*(1-load)+(second?.fixed_cost_usd[year]||0)*(1-load2),development=a.development_and_administration_usd[year]||0;
  statement.push({year,outside_revenue_usd:round(outsideRevenue),logix_revenue_usd:round(logixRevenue),chip_cost_usd:round(outsideCost+logixCost),wafers_used:round(wafers),line_load:round(load,2),wafer_starts:starts,wafers_over_capacity:Math.max(0,round(wafers-starts)),second_line_wafers_used:round(wafers2),second_line_wafer_starts:starts2,second_line_load:round(load2,2),unused_factory_cost_usd:round(unabsorbed),development_and_administration_usd:development,result_usd:round(outsideRevenue+logixRevenue-outsideCost-logixCost-unabsorbed-development)});
 }
 // AION Software: what its own programs earn after dealer margin and cost, less development. Programs sold through another maker's shops are shown apart.
 const sw=a.aion_software,software=[];
 if(sw){const price=new Map(pricing.product_pricing.map(p=>[p.product_id,p.estimates]));
  // Company tax on the yearly profit, after earlier losses are set against it.
  let lossCarried=0;
  for(const year of sw.years){let own=0,partner=0,partnerUnits=0;
   for(const s of annualSales.filter(s=>s.scenario==='baseline'&&s.year===year&&s.estimated_units>0)){
    if(!index.get(s.product_id)?.provider_actor_ids?.includes(sw.company_id))continue;
    const e=price.get(s.product_id)?.find(x=>x.date===year+'-12-15'&&x.retail_price);if(!e)continue;
    if(sw.partner_editions.includes(s.product_id)){partner+=s.estimated_units*e.profit;partnerUnits+=s.estimated_units;}else own+=s.estimated_units*e.profit;}
   const development=sw.development_cost_usd[year];if(development===undefined)throw Error('No AION Software development cost for '+year);
   const result=own+partner-development,rate=sw.tax_rate_by_year?.[year];let tax=0;
   if(rate!==undefined){const taxable=Math.max(0,result-lossCarried);lossCarried=Math.max(0,lossCarried-result);tax=taxable*rate;}
   software.push({year,own_programs_margin_usd:round(own),partner_edition_units:partnerUnits,partner_editions_margin_usd:round(partner),development_cost_usd:development,result_usd:round(result),...(rate!==undefined?{tax_usd:round(tax),result_after_tax_usd:round(result-tax)}:{})});}}
 return {oem_sales:{basis:a.basis,company_id:'actor.labs',lines,statement,...(sw?{aion_software_statement:software}:{})}};
}
if(import.meta.url===`file://${process.argv[1]}`){
 const out=buildOem(readCostFoundation(),read('manufacturing_cost_assumptions'),read('oem_assumptions'),read('annual_sales').annual_sales,read('product_pricing'));
 fs.writeFileSync(new URL('../data_calculation/oem_sales.json',import.meta.url),JSON.stringify(out,null,2)+'\n');
 console.log('Wrote OEM sales: '+out.oem_sales.lines.length+' line-years, '+out.oem_sales.statement.length+' statement years.');
}
