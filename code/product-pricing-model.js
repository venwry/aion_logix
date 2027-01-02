import {costComposition,roundCost} from './manufacturing-cost-model.js';
export const pricingFields=[['manufacturing_cost','Manufacturing'],['competition_price','Competition'],['retail_price','Retail'],['profit','Profit']];
// Dealer margins can change on a date (dealer_margin_changes); the latest change on or before the date applies.
export function channelPolicy(assumptions,record,date){
 const policy=assumptions?.channel_policy,kind=record?.kind;
 if(!policy||!(kind in policy.dealer_margin_of_retail))throw Error('No channel policy for offering kind '+kind);
 const margins=(policy.dealer_margin_changes||[]).filter(c=>date&&c.from<=date).reduce((m,c)=>({...m,...c.dealer_margin_of_retail}),policy.dealer_margin_of_retail);
 return {margin:margins[kind],capped:!policy.cap_exempt_kinds.includes(kind),cap:policy.retail_cap_multiple_by_kind?.[kind]??policy.retail_cap_multiple_of_cost,hold:(policy.price_hold_kinds||[]).includes(kind),floor:policy.break_even_floor,share:kind==='software'?policy.software_retail_share_of_competition:undefined,profitCap:policy.margin_cap_usd_by_product?.[record.id],position:(p=>p&&date&&p.from<=date?((p.changes||[]).filter(x=>x.from<=date).at(-1)?.position??p.position):undefined)(policy.competition_position_by_product?.[record.id]),fixed:(p=>p&&date&&p.from<=date&&(!p.until||date<p.until)?p.price:undefined)(policy.retail_price_by_product?.[record.id]),ending:(e=>!!(e&&date&&e.from<=date&&e.kinds.includes(kind)))(policy.list_price_endings)};
}
// The dealer margin is a share of retail, so break-even = cost + margin × retail.
// Retail halfway between break-even and competition therefore solves to (competition + cost) / (2 − margin).
export function pricingAmounts(cost,competition,policy={margin:.25,capped:true,cap:2}){
 if(!Number.isFinite(cost)||cost<0||competition!==null&&(!Number.isFinite(competition)||competition<0))throw Error('Invalid pricing input');
 if(!(policy.margin>=0&&policy.margin<1))throw Error('Invalid dealer margin');
 if(competition===null)return {manufacturing_cost:cost,computerland_fee:0,break_even:cost,competition_price:null,retail_price:null,profit:null};
 // Where a share is set (packaged software), retail is that share of the comparison basket instead of the midpoint.
 const target=policy.share?competition*policy.share:(competition+cost)/(2-policy.margin);
 // Self-funding floor (author decision, 9 December 2026): no offering sells below break-even, i.e. below cost / (1 − margin).
 const floor=policy.floor===false?0:Math.ceil(cost/(1-policy.margin)*100)/100;
 // Price hold: where a ceiling is given (the previous list price), the price does not rise above it; only the break-even floor can override.
 // A margin cap (author decision per offering) limits what the maker keeps per unit: retail ≤ (cost + cap) / (1 − dealer margin).
 // A price position (author decision per offering) places retail a set share of the way from break-even, cost / (1 − dealer margin), to the comparable rival system; it replaces the midpoint and both caps.
  const positioned=policy.position!=null?cost/(1-policy.margin)+policy.position*(competition-cost/(1-policy.margin)):null;
 const multiple=policy.capped?Math.min(target,(policy.cap??2)*cost):target,capped=policy.fixed??positioned??(policy.profitCap!=null?Math.min(multiple,(cost+policy.profitCap)/(1-policy.margin)):multiple);
 // List-price endings (author decision, 1 January 2027): where an ending is set, the price is rounded to the nearest price ending in 95 (3,295; 5,095), or below USD 1,000 to the nearest ending in 5 (145; prices under USD 50 are left as computed), never above a held price and never below break-even.
 let held=policy.ceiling!=null?Math.min(capped,policy.ceiling):capped;
 if(policy.ending&&held>=50){const step=held<1000?10:100,tail=step-5;let e=Math.round((held-tail)/step)*step+tail;if(policy.ceiling!=null&&e>policy.ceiling+0.005)e-=step;while(e<floor)e+=step;held=e;}
 const retail=Math.max(roundCost(held),floor);
 const fee=roundCost(retail*policy.margin),breakEven=roundCost(cost+fee);
 return {manufacturing_cost:cost,computerland_fee:fee,break_even:breakEven,competition_price:competition,retail_price:retail,profit:roundCost(retail-breakEven)};
}
export function competitionBasket(index,assumptions,productId,date){
 const mappings=new Map(assumptions.records.map(r=>[r.record_id,r])),profiles=new Map(assumptions.profiles.map(r=>[r.id,r]));const lines=[],missing=[];
 function visit(id,version,quantity,path){
  if(path.includes(id))throw Error('Pricing composition cycle: '+id);if(quantity===0)return;
  const r=index.get(id);if(!r)throw Error('Missing pricing record '+id);
  const mapping=mappings.get(id);
  if(mapping){
   const profile=profiles.get(mapping.profile_id);if(!profile)throw Error('Missing competition profile '+mapping.profile_id);
   const observations=profile.observations.filter(o=>o.date<=date);const observation=observations.at(-1);
   if(!observation||observation.status==='planning'&&!assumptions.allow_planning){missing.push(id+': no supported comparator at '+date);return;}
   const normalized=observation.comparables.map(c=>({...c,normalized_price:roundCost(c.price*mapping.multiplier)}));
   const unit=roundCost(normalized.reduce((s,c)=>s+c.normalized_price,0)/normalized.length);
   lines.push({record_id:id,quantity,profile_id:profile.id,status:observation.status,observation_date:observation.date,basis:profile.basis+' '+mapping.basis,comparables:normalized,unit_price:unit,total:roundCost(unit*quantity)});
   // A later revision of a record may take in a function that used to be a separate part, such as a disk controller moved onto the main board; its comparison is then added from that revision on.
   for(const extra of mapping.also||[]){if((version??costComposition(r,date,index).version_number)<extra.from_version)continue;
    const p2=profiles.get(extra.profile_id);if(!p2)throw Error('Missing competition profile '+extra.profile_id);const o2=p2.observations.filter(o=>o.date<=date).at(-1);
    if(!o2||o2.status==='planning'&&!assumptions.allow_planning){missing.push(id+': no supported comparator at '+date);continue;}
    const n2=o2.comparables.map(c=>({...c,normalized_price:roundCost(c.price*extra.multiplier)})),u2=roundCost(n2.reduce((s,c)=>s+c.normalized_price,0)/n2.length);
    lines.push({record_id:id,quantity,profile_id:p2.id,status:o2.status,observation_date:o2.date,basis:p2.basis+' '+extra.basis,comparables:n2,unit_price:u2,total:roundCost(u2*quantity)});}
   return;
  }
  if(r.id.startsWith('product.')&&r.composition_history?.length){const v=costComposition(r,date,index,version);for(const l of v.composition_definition)visit(l.target.record_id,l.target.version_number,quantity*l.quantity,[...path,id]);}
  else missing.push(id+': no comparable scope defined');
 }
 visit(productId,undefined,1,[]);
 return {competition_price:missing.length?null:roundCost(lines.reduce((s,l)=>s+l.total,0)),status:missing.length?'unpriced':lines.some(l=>l.status==='planning')?'planning':'normalized',lines,missing};
}
export function buildProductPricing(index,costs,assumptions){return costs.manufacturing_costs.map(row=>{
 let previous=null,positioned=false;
 // The first price set by a position may be above the previous list price; afterwards the price hold applies again.
 // An enhanced revision is a different computer: at each date named in price_hold_resets_by_product the price is set anew, and the hold applies again afterwards.
 const resets=(assumptions.channel_policy.price_hold_resets_by_product?.[row.product_id]||[]).map(r=>({...r}));
 return {product_id:row.product_id,unit:row.unit,estimates:row.estimates.map(e=>{const policy=channelPolicy(assumptions,index.get(row.product_id),e.date),comparison=competitionBasket(index,assumptions,row.product_id,e.date);const reset=resets.find(r=>!r.done&&r.from<=e.date);if(reset)reset.done=true;const amounts=pricingAmounts(e.total,comparison.competition_price,{...policy,ceiling:policy.hold&&!reset&&(policy.position==null||positioned)?previous:null});if(policy.position!=null)positioned=true;if(amounts.retail_price!==null)previous=amounts.retail_price;return {date:e.date,composition_version:e.composition_version,...amounts,comparison};})};
});}
