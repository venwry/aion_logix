// US end-customer sales, six-month demand periods, nominal dollars.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {readCostFoundation} from './generate-manufacturing-costs.js';

const dir='data_calculation/';
const read=name=>JSON.parse(fs.readFileSync(dir+name+'.json'));
const day=86400000;
// Inputs with dated changes: every change whose date is on or before the period start applies.
function dated(o,t){return o&&Object.assign({},o,...(o.changes||[]).filter(c=>Date.parse(c.from)<=t));}
// Academy centres open at the starting pace until a pace change, then at the new pace.
function centresAt(ds,t){
 const paces=[{from:ds.start_date,months_per_new_centre:ds.months_per_new_centre},...(ds.pace_changes||[])];let n=ds.centres_at_start;
 paces.forEach((p,i)=>{const a=Date.parse(p.from),b=Math.min(t,i+1<paces.length?Date.parse(paces[i+1].from):Infinity);if(b>a)n+=(b-a)/2629800000/p.months_per_new_centre;});
 return Math.min(ds.centres_max??Infinity,n);
}
function activeFraction(launch,start,end){
 const first=Math.max(Date.parse(launch),start);
 return Math.max(0,end-first)/(end-start);
}
// Allocate integer units while conserving the period market exactly.
function allocate(total,weights){
 const sum=weights.reduce((a,b)=>a+b,0);
 if(!sum)return weights.map(()=>0);
 const shares=weights.map(w=>total*w/sum);
 const counts=shares.map(Math.floor);
 const order=shares.map((n,i)=>({i,f:n-counts[i]})).sort((a,b)=>b.f-a.f);
 const extra=total-counts.reduce((a,b)=>a+b,0);
 for(const {i} of order.slice(0,extra))counts[i]++;
 return counts;
}
function hostCount(index,id,version,advancedOnly=false){
 if(id.startsWith('device.base_computer.'))return Number(!advancedOnly || /\.(artemis|athena)/.test(id));
 const lines=index.get(id)?.composition_history?.find(v=>v.version_number===version)?.composition_definition||[];
 return lines.reduce((sum,line)=>sum+line.quantity*hostCount(index,line.target.record_id,line.target.version_number,advancedOnly),0);
}
function saleUnit(p){
 if(p.hosts)return p.hosts===1?'computer':'other';
 if(p.unit.includes('enrolment'))return 'service_enrolment';
 if(p.kind==='service')return 'service_contract';
 if(p.kind==='software')return 'software_license';
 return 'peripheral';
}
function mixWeight(p,overrides={}){
 // An explicit weight in the assumptions replaces the generic rule for that offering.
 if(p.product_id in overrides)return overrides[p.product_id];
 // Basic configurations have a wider audience; bundles and specialist systems are niche.
 if(p.hosts>1)return 0.18;
 if(p.kind==='bundle')return 0.55;
 if(/server|autoCAD|professional/i.test(p.product_name))return 0.6;
 return 1;
}
// adjust(productId, estimate) may return a changed price estimate; used by tools/price-scenarios.js.
export function generateSales(adjust=(id,e)=>e){
 const a=read('sales_assumptions'), costs=read('manufacturing_costs'), pricing=read('product_pricing');
 const index=readCostFoundation(), prices=new Map(pricing.product_pricing.map(x=>[x.product_id,x]));
 const products=costs.manufacturing_costs.map(p=>({...p,estimates:p.estimates.map((e,i)=>({
   ...adjust(p.product_id,prices.get(p.product_id).estimates[i]),hosts:hostCount(index,p.product_id,e.composition_version),advancedHosts:hostCount(index,p.product_id,e.composition_version,true)
 }))}));
 const forecast={},annual=[];
 const saleEnds=new Map((a.sales_end?.offerings||[]).map(x=>{const e=index.get(x.event_id);if(!e)throw Error('Missing end-of-sale event '+x.event_id);return [x.product_id,Date.parse(e.time.value)];}));
 // Stock left at the end of sale: a share of the last half-year's units, all sold in that half-year at a clearance discount.
 // An offering that ended and is put on sale again as an enhanced revision: from the named event it counts as launched on that day and has no end.
 const resumes=new Map((a.sales_end?.offerings||[]).filter(x=>x.resume_event_id).map(x=>{const e=index.get(x.resume_event_id);if(!e)throw Error('Missing resume event '+x.resume_event_id);return [x.product_id,e.time.value];}));
 const stopOf=p=>p.resumed?undefined:saleEnds.get(p.product_id);
 const clearance=new Map((a.sales_end?.offerings||[]).filter(x=>x.stock_share).map(x=>[x.product_id,x]));
 for(const [scenario,s] of Object.entries(a.scenarios)){
  let capital=a.prelaunch_capital_usd*s.fixed_spending,earnings=-a.prelaunch_expense_usd*s.fixed_spending;
  const periods=[],yearSales=new Map(),backlog=new Map(),owned=new Map(),ownersAtLaunch=new Map();
  for(const [i,year] of a.years.entries())for(const half of [0,1]){
   const start=Date.UTC(year,half*6,1),end=Date.UTC(year,(half+1)*6,1);
   const date=year+(half?'-12-15':'-06-15');
   // An offering with a recorded end of sale stops on that day; in the half-year of the end it sells for the days before it.
   const offers=products.map(p=>{const r=resumes.get(p.product_id);return r&&Date.parse(r)<end?{...p,launch_date:r.length===10?r:r+'-01',resumed:true}:p;}).filter(p=>Date.parse(p.launch_date)<end&&!(stopOf(p)!==undefined&&stopOf(p)<=start)).map(p=>{
    const quote=p.estimates.find(e=>e.date===date)??p.estimates.find(e=>e.date>date)??p.estimates.findLast(e=>e.date<date);
    if(!quote)throw Error('Missing pricing for '+p.product_id);
    const age=(end-Math.max(start,Date.parse(p.launch_date)))/day;
    const ageYears=Math.max(0,(end-Date.parse(p.launch_date))/day/365-1);
    const stop=stopOf(p),availability=activeFraction(p.launch_date,start,end)*(stop&&stop<end?(stop-start)/(end-start):1);
    const value=Math.min(1.6,Math.max(0.65,quote.competition_price/Math.max(1,quote.retail_price)));
    const offer={...p,...quote};
    const clear=stop&&stop<end?clearance.get(p.product_id):null,stock=clear?clear.stock_share:0;
    // Relative prices, affordability, launch exposure and ageing drive within-brand mix.
    offer.weight=mixWeight(offer,a.system_mix_weights?.weights)*availability*value/(1+0.35*ageYears)/Math.sqrt(Math.max(1,quote.retail_price));
    if(clear){const part=stock/(1+stock)*(clear.clearance_discount_usd||0),fee=offer.retail_price?offer.computerland_fee/offer.retail_price:0;offer.retail_price-=part;offer.computerland_fee-=part*fee;offer.profit-=part*(1-fee);}
    if(p.product_id.includes('athena')&&age<90)offer.weight*=0.35;
    return offer;
   });
   const systems=offers.filter(p=>p.hosts>0);
   const historical=Math.round(a.us_historical_units[i]*a.first_half_fraction);
   const base=half?a.us_historical_units[i]-historical:historical;
   const exposure=activeFraction('1978-06-05',start,end);
   const cg=a.customer_groups,useGroups=Boolean(cg&&cg.years.includes(year));
   let market=Math.round(base*(1+s.market_uplift*exposure));
   const segmentSizes=allocate(market,a.buyer_segments.map(segment=>segment.mix[i]));
   // Early sales are limited by the number of places that can demonstrate and sell the system.
   // Where a channel limit is set for the period, scale Logix's reach down until its units fit; other vendors take the rest.
   const runPeriod=reach=>{
    const vendorUnits=a.vendors.map(()=>0),segments=[],sales=new Map();
   for(const [k,segment] of a.buyer_segments.entries()){
     let eligible=systems;
     if(segment.id==='advanced')eligible=systems.filter(p=>p.advancedHosts===p.hosts);
     if(segment.id==='entry')eligible=systems.filter(p=>p.hosts===1&&p.kind==='computer'&&!p.advancedHosts);
     const totalMix=eligible.reduce((sum,p)=>sum+p.weight,0);
     // Complete-basket competition quotes apply to complete systems only.
     let appeal=1;
     if(totalMix && segment.id!=='entry')appeal=eligible.reduce((sum,p)=>sum+p.weight*Math.min(1.5,p.competition_price/p.retail_price),0)/totalMix;
     const weights=a.vendors.map(v=>v.weights[i]*v.fit[segment.id]*(v.from?activeFraction(v.from,start,end):1));
     const openShare=activeFraction(index.get(a.open_oem.event_id).time.value,start,end);
     const partnerIndex=a.vendors.findIndex(v=>v.name===a.open_oem.vendor);
     weights[partnerIndex]*=1+a.open_oem.reach_increment*openShare;
     const exposure=eligible.length?Math.max(...eligible.map(p=>activeFraction(p.launch_date,start,end))):0;
     weights[0]=a.vendors[0].weights[i]*a.vendors[0].fit[segment.id]*exposure*s.logix_demand*appeal*reach;
     const units=allocate(segmentSizes[k],weights);
     units.forEach((n,j)=>vendorUnits[j]+=n);
     segments.push({id:segment.id,market:segmentSizes[k],vendorUnits:units});
     if(!units[0])continue;
     const targets=allocate(units[0],eligible.map(p=>p.weight));
     let remainder=0;
     eligible.forEach((p,j)=>{
      sales.set(p.product_id,(sales.get(p.product_id)||0)+Math.floor(targets[j]/p.hosts));
      remainder+=targets[j]%p.hosts;
     });
     const single=eligible.find(p=>p.hosts===1);
     sales.set(single.product_id,(sales.get(single.product_id)||0)+remainder);
    }
   return {vendorUnits,segments,sales};
   };
   // Customer-group model: each group has a size from real history, a Logix effect, a fair share and a channel split; dealers and salesmen have a counted capacity.
   const runGroups=()=>{
    const key=year+'H'+(half+1),ds=dated(a.direct_sales,start),uplift=s.market_uplift/a.scenarios.baseline.market_uplift;
    const selling=systems.length?Math.max(...systems.map(p=>activeFraction(p.launch_date,start,end))):0,months=6*selling;
    const mixTotal=systems.reduce((n,p)=>n+p.weight,0);
    // Value for money against the comparable rival system, relative to the reference, raised to the year's price elasticity.
    const elasticity=cg.price_elasticity?.by_year?.[year]??1;
    const value=mixTotal?(systems.reduce((n,p)=>n+p.weight*Math.min(1.5,p.competition_price/p.retail_price),0)/mixTotal/cg.reference_value)**elasticity:0;
    const sizes=allocate(base,cg.groups.map(g=>g.base_share[year]??0));
    // From the demand-driven year on, each group buys its own mix of computer lines, and dealers, salesmen and stores follow demand.
    const dd=Boolean(cg.demand_driven_from&&year>=cg.demand_driven_from);
    const lineOf=p=>Object.entries(cg.lines||{}).find(([,ids])=>ids.includes(p.product_id))?.[0]??cg.default_line;
    const lines=dd?[...new Set(systems.map(lineOf))]:[];
    const stats=new Map(lines.map(l=>{const ps=systems.filter(p=>lineOf(p)===l),w=ps.reduce((n,p)=>n+p.weight,0);return [l,{ps,w,avail:w>0?Math.max(...ps.map(p=>activeFraction(p.launch_date,start,end))):0,val:w>0?ps.reduce((n,p)=>n+p.weight*Math.min(1.5,p.competition_price/p.retail_price),0)/w:0}];}));
    const lineShares=g=>{const raw=lines.map(l=>(g.line_share?.[l]??0)*stats.get(l).avail),t=raw.reduce((n,x)=>n+x,0);return raw.map(x=>t?x/t:0);};
    const groupValue=g=>{if(!dd)return value;const sh=lineShares(g);return (lines.reduce((n,l,j)=>n+sh[j]*stats.get(l).val,0)/cg.reference_value)**elasticity;};
    const rows=cg.groups.map((g,k)=>{
     const old=backlog.get(g.id)||{dealer:0,direct:0};
     const fresh=Math.round(sizes[k]*(1+((g.logix_effect[year]??1)-1)*exposure*uplift));
     const offered=!dd||lineShares(g).some(x=>x>0);
     const share=offered?Math.min(cg.share_cap,(g.fit[year]??0)*(g.value_sensitive?groupValue(g):1)*s.logix_demand):0;
     const want=Math.round(fresh*share*selling),direct=Math.round(want*g.direct_share);
     return {g,old,market:fresh+old.dealer+old.direct,dealerWant:want-direct+old.dealer,directWant:direct+old.direct};
    });
    const dealers=(cg.dealers[key]??0)*cg.scenario_dealer_factor[scenario],dealerCapacity=dd?Infinity:Math.round(dealers*cg.computers_per_dealer_month*months);
    const sinceStart=Math.max(0,((start+end)/2-Date.parse(ds.start_date))/2629800000),centres=months?centresAt(ds,(start+end)/2):0;
    const planned=centres*Math.min(ds.salesmen_per_centre_mature,ds.salesmen_per_centre_at_start+sinceStart/12*ds.salesmen_per_centre_growth_per_year);
    const perSalesman=(cg.contracts_per_salesman_month[year]??0)*cg.computers_per_contract*months;
    // Logix Stores at the Academy centres: before the demand-driven year they serve the buyers whom dealers and salesmen cannot serve; afterwards they take their own share of shop buyers, the buyers of their cities who prefer the store.
    const st=ds.stores,storeOpen=st?activeFraction(st.start_date,start,end):0;let storeUnits=0;
    const storeShare=dd&&st?Math.min(1,centres*st.reach_per_centre)*st.preference*storeOpen:0;
    const ownStore=rows.map(r=>Math.round(r.dealerWant*storeShare));
    rows.forEach((r,k)=>{r.dealerWant-=ownStore[k];});
    const dealerDemand=rows.reduce((n,r)=>n+r.dealerWant,0),directDemand=rows.reduce((n,r)=>n+r.directWant,0);
    const dealerServed=dd?rows.map(r=>r.dealerWant):allocate(Math.min(dealerDemand,dealerCapacity),rows.map(r=>r.dealerWant));
    // A salesman's monthly computers depend on the size of the group's orders; from the demand-driven year Logix employs as many salesmen as the orders need.
    const perSalesmanOf=g=>g.deal?g.deal.computers_per_contract*g.deal.contracts_per_salesman_month*months:perSalesman;
    const needed=dd?rows.reduce((n,r)=>n+(perSalesmanOf(r.g)?r.directWant/perSalesmanOf(r.g):0),0):0;
    const directServed=dd?rows.map(r=>r.directWant):allocate(Math.min(directDemand,Math.round(planned*perSalesman)),rows.map(r=>r.directWant));
    const salesmen=dd?needed*(1+cg.salesman_slack):perSalesman?Math.min(planned,directDemand/perSalesman*(1+cg.salesman_slack)):0;
    const vendorUnits=a.vendors.map(()=>0),segments=[];let waiting=0,lost=0;
    rows.forEach((r,k)=>{
     const store={dealer:Math.round((r.dealerWant-dealerServed[k])*storeOpen),direct:Math.round((r.directWant-directServed[k])*storeOpen)},stored=store.dealer+store.direct+ownStore[k];storeUnits+=stored;
     const wait={dealer:Math.round((r.dealerWant-dealerServed[k]-store.dealer)*cg.waiting_share),direct:Math.round((r.directWant-directServed[k]-store.direct)*cg.waiting_share)};
     backlog.set(r.g.id,wait);waiting+=wait.dealer+wait.direct;lost+=r.dealerWant+r.directWant-dealerServed[k]-directServed[k]-(stored-ownStore[k])-wait.dealer-wait.direct;
     const logix=dealerServed[k]+directServed[k]+stored,groupMarket=r.market-wait.dealer-wait.direct;
     const weights=a.vendors.map((v,j)=>j?v.weights[i]*v.fit[r.g.rival_fit]*(v.from?activeFraction(v.from,start,end):1):0);
     const units=allocate(groupMarket-logix,weights);units[0]=logix;
     units.forEach((n,j)=>vendorUnits[j]+=n);
     segments.push({id:r.g.id,market:groupMarket,vendorUnits:units,dealerUnits:dealerServed[k],directUnits:directServed[k],storeUnits:stored});
    });
    const sales=new Map();let remainder=0;
    if(dd)rows.forEach((r,k)=>{
     // Each group's computers go to its lines by the group's line shares, and within a line to its offerings by their weights.
     const perLine=allocate(segments[k].vendorUnits[0],lineShares(r.g));
     lines.forEach((l,j)=>{const ps=stats.get(l).ps,t=allocate(perLine[j],ps.map(p=>p.weight));ps.forEach((p,m)=>{sales.set(p.product_id,(sales.get(p.product_id)||0)+Math.floor(t[m]/p.hosts));remainder+=t[m]%p.hosts;});});
    });
    else{const targets=allocate(vendorUnits[0],systems.map(p=>p.weight));systems.forEach((p,j)=>{sales.set(p.product_id,Math.floor(targets[j]/p.hosts));remainder+=targets[j]%p.hosts;});}
    const single=systems.find(p=>p.hosts===1);if(single)sales.set(single.product_id,(sales.get(single.product_id)||0)+remainder);
    const directUnits=directServed.reduce((n,x)=>n+x,0),sold=systems.reduce((n,p)=>n+(sales.get(p.product_id)||0),0),retail=systems.reduce((n,p)=>n+(sales.get(p.product_id)||0)*p.retail_price,0);
    const storeCost=st?(centres*st.fixed_cost_per_store_usd*6*storeOpen/12+storeUnits/st.computers_per_clerk_month/12*st.cost_per_clerk_usd)*ds.cost_index_by_year[year]:0;
    return {vendorUnits,segments,sales,directUnits,directRetail:sold?directUnits*retail/sold:0,storeUnits,storeRetail:sold?storeUnits*retail/sold:0,
     directFixed:(salesmen*ds.fixed_cost_per_salesman_usd+centres*ds.fixed_cost_per_centre_usd)*ds.cost_index_by_year[year]*months/12+storeCost,
     channel:{dealers:Math.round(dealers),dealersNeeded:dd&&months?Math.round(dealerServed.reduce((n,x)=>n+x,0)/(cg.computers_per_busy_dealer_month*months)):null,dealerCapacity:dd?null:dealerCapacity,dealerDemand,dealerUnits:dealerServed.reduce((n,x)=>n+x,0),salesmenPlanned:Math.round(planned),salesmen:Math.round(salesmen),directDemand,centres:Math.round(centres),storeUnits,waiting,lost}};
   };
   const limit=a.logix_channel_limit?.periods?.[year+'H'+(half+1)]?.[scenario];
   let result,grouped;
   if(useGroups){grouped=runGroups();result=grouped;market=grouped.segments.reduce((n,x)=>n+x.market,0);}
   else{result=runPeriod(1);
   if(limit!==undefined&&result.vendorUnits[0]>limit){let low=0,high=1;for(let n=0;n<40;n++){const mid=(low+high)/2;if(runPeriod(mid).vendorUnits[0]>limit)high=mid;else low=mid;}result=runPeriod(low);}}
   const {vendorUnits,segments,sales}=result;
   // Direct sales by Logix's own salesmen at the Academy centres. Part of what they sell goes to customers the shops would not have reached; those computers come on top of the channel.
   const ds=dated(a.direct_sales,start);let directUnits=0,newUnits=0,directFixed=0,directRetail=0,storeUnits=0,storeRetail=0;
   if(grouped)({directUnits,directFixed,directRetail,storeUnits,storeRetail}=grouped);
   else if(ds){
    const from=Date.parse(ds.start_date),months=6*Math.max(0,Math.min(1,(end-Math.max(start,from))/(end-start)));
    if(months>0){
     const sinceStart=Math.max(0,((start+end)/2-from)/2629800000),centres=centresAt(ds,(start+end)/2);
     const salesmen=centres*Math.min(ds.salesmen_per_centre_mature,ds.salesmen_per_centre_at_start+sinceStart/12*ds.salesmen_per_centre_growth_per_year);
     directUnits=Math.round(salesmen*ds.computers_per_salesman_month[year]*months*s.logix_demand);newUnits=Math.round(directUnits*ds.new_customer_share);
     const total=systems.reduce((n,p)=>n+(sales.get(p.product_id)||0)*p.hosts,0);
     if(total>0){let added=0;for(const p of systems){const old=sales.get(p.product_id)||0,next=Math.round(old*(1+newUnits/total));added+=(next-old)*p.hosts;sales.set(p.product_id,next);}vendorUnits[0]+=added;newUnits=added;const office=segments.find(x=>x.id===ds.segment_id);if(!office)throw Error('Unknown direct-sales segment');office.market+=added;office.vendorUnits[0]+=added;}else newUnits=0;
     const sold=systems.reduce((n,p)=>n+(sales.get(p.product_id)||0),0),value=systems.reduce((n,p)=>n+(sales.get(p.product_id)||0)*p.retail_price,0);
     directRetail=sold?directUnits*value/sold:0;
     // Store sales are not modelled in the older method; the stores' fixed cost is charged all the same.
     directFixed=(salesmen*ds.fixed_cost_per_salesman_usd+centres*(ds.fixed_cost_per_centre_usd+(ds.stores?ds.stores.fixed_cost_per_store_usd*activeFraction(ds.stores.start_date,start,end):0)))*ds.cost_index_by_year[year]*months/12;
    }
   }
   // Cheaper memory from AION Labs lets other makers sell more computers; most of the extra buyers go to the named vendor.
   const me=a.memory_market_enlargement;let memoryUnits=0;
   if(me){
    // Groups named in exclude_group_ids (low-cost home computers) are left out of the base that cheaper memory enlarges.
    const excluded=useGroups?cg.groups.filter(g=>(me.exclude_group_ids||[]).includes(g.id)).reduce((n,g)=>n+(g.base_share[year]??0),0):0;
    const extra=Math.round(base*(1-excluded)*(me.fraction_of_base_market[year]||0)*s.market_uplift/a.scenarios.baseline.market_uplift);
    if(extra>0){
     const v=a.vendors.findIndex(x=>x.name===me.vendor);if(v<0)throw Error('Unknown vendor '+me.vendor);
     const main=Math.round(extra*me.vendor_share),rest=allocate(extra-main,vendorUnits.map((n,j)=>j===0||j===v?0:n));
     const put=(id,j,n)=>{const g=segments.find(x=>x.id===id);if(!g)throw Error('Unknown segment '+id);g.market+=n;g.vendorUnits[j]+=n;vendorUnits[j]+=n;};
     put(useGroups?me.vendor_group_id:me.vendor_segment_id,v,main);rest.forEach((n,j)=>put(useGroups?me.other_group_id:me.other_segment_id,j,n));
     memoryUnits=extra;
    }
   }
   // Clearance stock: the ended computer sells its remaining stock in this half-year; those buyers are taken from the computers that replace it in the same line.
   for(const p of offers){const clear=clearance.get(p.product_id),stop=stopOf(p);if(!clear||!(stop&&stop<end)||p.kind!=='computer')continue;
    const extra=Math.round((sales.get(p.product_id)||0)*clear.stock_share);if(!extra)continue;
    const line=Object.values(cg?.lines||{}).find(ids=>ids.includes(p.product_id))||[];
    const next=offers.filter(q=>q.product_id!==p.product_id&&line.includes(q.product_id)&&Date.parse(q.launch_date)>=start&&(sales.get(q.product_id)||0)>0),pool=next.reduce((n,q)=>n+sales.get(q.product_id),0);
    const moved=Math.min(extra,pool);let left=moved;next.forEach((q,j)=>{const take=j===next.length-1?left:Math.min(left,Math.round(moved*sales.get(q.product_id)/pool));sales.set(q.product_id,sales.get(q.product_id)-take);left-=take;});
    sales.set(p.product_id,(sales.get(p.product_id)||0)+moved);}
   // Offerings sold to buyers of named computers: units follow those computers, which then leave the general pool for that kind.
   const bh=[a.attach_rates_by_host||[]].flat().find(x=>date>=x.from&&date<=x.until),hostRates=bh?bh.rates:{};
   const hostUnits=name=>{if(!bh.hosts[name])throw Error('Unknown host group '+name);return bh.hosts[name].reduce((n,id)=>n+(sales.get(id)||0),0);};
   // A computer that only makes sense with others (a network server) follows the computers it serves; the buyers the weights gave it beyond that take the other computers named.
   for(const [id,rule] of Object.entries(bh?.computers_following_hosts||{})){const p=offers.find(x=>x.product_id===id);if(!p)continue;
    const open=activeFraction(p.launch_date,start,end),rest=bh.hosts[rule.rest_to].filter(q=>(sales.get(q)||0)>0);
    for(let n=0;n<20;n++){const have=sales.get(id)||0,want=Math.round(rule.rates.reduce((t,r)=>t+hostUnits(r.host)*r.rate,0)*open),diff=have-want;if(!diff||!rest.length)break;
     const pool=rest.reduce((t,q)=>t+sales.get(q),0);let left=diff;rest.forEach((q,j)=>{const give=j===rest.length-1?left:Math.round(diff*sales.get(q)/pool);sales.set(q,sales.get(q)+give);left-=give;});sales.set(id,want);}}
   for(const [kind,rate] of Object.entries(a.addon_packages_per_new_computer)){
    // Offerings with an explicit attach rate take that share of new computers; the rest of the pool is shared by weight.
    const fixed=date<=(a.attach_rates_per_new_computer?.until||'')?a.attach_rates_per_new_computer.rates:{};
    // Cards for other makers' computers follow that maker's sales, not Logix's.
    const hostAttach=a.external_host_attach?.offerings||{};
    const byHost=offers.filter(p=>!p.hosts&&p.kind===kind&&p.product_id in hostRates);
    for(const p of byHost){const stop=stopOf(p),open=activeFraction(p.launch_date,start,end)*(stop&&stop<end?(stop-start)/(end-start):1);sales.set(p.product_id,Math.round(hostRates[p.product_id].reduce((n,r)=>n+hostUnits(r.host)*r.rate,0)*open));}
    const covered=byHost.length?new Set(byHost.flatMap(p=>hostRates[p.product_id].flatMap(r=>bh.hosts[r.host]))):new Set(),poolComputers=vendorUnits[0]-[...covered].reduce((n,id)=>n+(sales.get(id)||0),0);
    const all=offers.filter(p=>!p.hosts&&p.kind===kind&&!(p.product_id in hostAttach)&&!(p.product_id in hostRates)),pinned=all.filter(p=>p.product_id in fixed),group=all.filter(p=>!(p.product_id in fixed));
    for(const p of offers.filter(p=>p.kind===kind&&p.product_id in hostAttach)){const h=hostAttach[p.product_id],v=a.vendors.findIndex(x=>x.name===h.vendor);if(v<0)throw Error('Unknown vendor '+h.vendor);sales.set(p.product_id,Math.round(vendorUnits[v]*h.rate*activeFraction(p.launch_date,start,end)));}
    let used=0;
    for(const p of pinned){const r=fixed[p.product_id]*activeFraction(p.launch_date,start,end);used+=r;sales.set(p.product_id,Math.round(vendorUnits[0]*r));}
    const units=allocate(Math.round(poolComputers*Math.max(0,rate-used)),group.map(p=>p.weight));
    group.forEach((p,j)=>sales.set(p.product_id,units[j]));
   }
   // Course places follow the customer groups: each group sends a set share of its new computers' users to an Academy course.
   if(grouped&&cg.demand_driven_from&&year>=cg.demand_driven_from&&cg.course_places_per_computer){
    const places=grouped.segments.reduce((n,x)=>n+x.vendorUnits[0]*(cg.course_places_per_computer[x.id]??0),0);
    const courses=offers.filter(p=>p.product_id in cg.course_weights),split=allocate(Math.round(places),courses.map(p=>cg.course_weights[p.product_id]*activeFraction(p.launch_date,start,end)));
    courses.forEach((p,j)=>sales.set(p.product_id,split[j]));
   }
   // Upgrades: a share of the owners of an earlier offering buy the upgrade within a set time after its launch.
   // An entry may name several earlier offerings and its own starting day. With owners_at_launch the owners are counted once, on that day, so that later buyers, who are counted per new computer, are not counted twice; such units are added to what the offering sells with new computers, unless the entry says owners_only; a plain upgrade has no other buyers.
   const replaced=new Map(),added=new Map();
   for(const u of a.upgrades?.offerings||[]){const p=offers.find(x=>x.product_id===u.product_id);if(!p)continue;
    const launch=Date.parse(u.from||p.launch_date),until=launch+u.months*30.44*day,from=Math.max(start,launch),to=Math.min(end,until),ids=u.from_product_ids||[u.from_product_id];
    let base;
    if(u.owners_at_launch){const key=u.product_id+'|'+ids.join(',');
     if(!ownersAtLaunch.has(key)&&end>launch)ownersAtLaunch.set(key,ids.reduce((n,id)=>n+(owned.get(id)||0)+(sales.get(id)||0)*Math.max(0,Math.min(1,(launch-start)/(end-start))),0));
     base=ownersAtLaunch.get(key)||0;}
    else base=ids.reduce((n,id)=>n+(owned.get(id)||0)+(sales.get(id)||0),0);
    const n=to>from?base*u.share*(to-from)/(until-launch):0,only=u.owners_only||!u.owners_at_launch,m=only?replaced:added;
    if(n>0||only)m.set(u.product_id,(m.get(u.product_id)||0)+n);}
   for(const [id,n] of replaced)sales.set(id,Math.round(n));
   for(const [id,n] of added)sales.set(id,(sales.get(id)||0)+Math.round(n));
   for(const [id,n] of sales)owned.set(id,(owned.get(id)||0)+n);
   let revenue=0,contribution=0,credits=0,supplyCost=0;
   for(const p of offers){
    const units=sales.get(p.product_id)??0;
    supplyCost+=units*p.manufacturing_cost;
    revenue+=units*p.retail_price;contribution+=units*p.profit;
    if(p.product_id.startsWith('product.academy_course_'))credits+=units*expectedCredit(p,a);
    const key=p.product_id+'_'+year;
    if(!yearSales.has(key)){
     const unit=saleUnit(p);
     yearSales.set(key,{id:'annual_sales.'+key+'.'+scenario,product_id:p.product_id,year,geography:'US',segment:'all',scenario,unit,
      ...(unit==='other'?{unit_description:'one complete multi-computer package'}:{}),estimated_units:0,
      basis:'End-customer purchases of this complete offering. Included components and entitlements count only in their enclosing sale.'});
    }
    yearSales.get(key).estimated_units+=units;
   }
   const partnerSales=a.european_channel.map(channel=>{const f=channel.first_year??1982,i=year-f;return year<f||(year===f&&half+1<(channel.first_half??1))?0:Math.round(6*channel.outlets[i]*channel.systems_per_outlet_month[i]*s.logix_demand);});
   // A European channel that buys from Logix as a dealer adds its computers to Logix's sales from the stated year, at the average revenue, cost and profit of a computer sold in the half-year.
   const dealerUnits=a.european_channel.reduce((n,c,j)=>n+(c.logix_revenue_from_year&&year>=c.logix_revenue_from_year?partnerSales[j]:0),0);
   if(dealerUnits&&vendorUnits[0]){const f=1+dealerUnits/vendorUnits[0];revenue*=f;contribution*=f;supplyCost*=f;}
   // A launch campaign beyond ordinary selling expense is added in the half-year it is spent.
   const expense=a.fixed_operating_expense_usd[i]*s.fixed_spending/2+revenue*a.variable_operating_fraction_of_retail+(a.campaign_spending_usd?.periods?.[year+'H'+(half+1)]||0);
   // On a direct sale Logix keeps the dealer's margin and pays commission, volume discount and the installing dealer's fee out of it.
   const directMargin=ds?directRetail*(ds.retained_dealer_margin-ds.commission_of_retail-ds.volume_discount_of_retail-ds.dealer_fee_of_retail)+storeRetail*ds.retained_dealer_margin:0;
   contribution+=directMargin;
   // ComputerLand's lower margin above its monthly threshold: Logix keeps the difference on that part of the chain's sales.
   const ct=a.computerland_terms;let computerlandOver=0;
   if(ct&&start>=Date.parse(ct.from)){
    const goods=offers.reduce((n,p)=>n+(p.kind==='service'?0:(sales.get(p.product_id)??0)*p.retail_price),0);
    computerlandOver=Math.max(0,Math.max(0,goods-directRetail-storeRetail)*ct.share_of_dealer_sales[year]-ct.monthly_threshold_usd*6);
    contribution+=computerlandOver*ct.margin_reduction_above_threshold;
   }
   const expenseAll=expense+directFixed;
   earnings+=contribution-expenseAll-credits;
   capital+=a.additional_capital_usd[i]*s.fixed_spending/2;
   const inventoryCapital=supplyCost*a.inventory_months/6;
   // Dealers pay after the agreed credit period; suppliers are paid sooner. The difference is capital tied up in the channel.
   const credit=dated(a.dealer_credit,start),channelCapital=credit?Math.max(0,revenue*credit.wholesale_fraction_of_retail*credit.dealer_days-supplyCost*credit.supplier_days)/182:0;
   const investedCapital=capital+inventoryCapital+channelCapital;
   // Corporate tax on the cumulative profit, once earlier losses are used up; what the owner must have put in is the capital employed less earnings kept after tax.
   const taxPaid=Math.max(0,earnings)*(a.corporate_tax?.rate||0),ownerFunding=investedCapital-(earnings-taxPaid);
   const marketAll=market+newUnits+memoryUnits;
   periods.push({segments,partnerSales,year,half:half+1,historical:base,market:marketAll,added:marketAll-base,computers:vendorUnits[0],vendorUnits,directUnits,directNewUnits:newUnits,storeUnits,computerlandAboveThreshold:Math.round(computerlandOver),memoryUnits,...(grouped?{channel:grouped.channel}:{}),directCost:Math.round(directFixed),
    revenue:Math.round(revenue),contribution:Math.round(contribution),overhead:Math.round(expenseAll),credits:Math.round(credits),
    earnings:Math.round(earnings),tax:Math.round(taxPaid),earningsAfterTax:Math.round(earnings-taxPaid),ownerFunding:Math.round(ownerFunding),inventoryCapital:Math.round(inventoryCapital),capital:Math.round(investedCapital),roi:earnings/investedCapital});
  }
  forecast[scenario]=periods;annual.push(...yearSales.values());
 }
 return {annual_sales:annual,forecast};
}
function expectedCredit(p,a){
 const credit=p.product_id==='product.academy_course_1'?p.retail_price/2:150;
 return credit*a.tuition_redemption_fraction;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {annual_sales,forecast}=generateSales();
 fs.writeFileSync(dir+'annual_sales.json',JSON.stringify({annual_sales},null,2)+'\n');
 fs.writeFileSync(dir+'sales_forecast.json',JSON.stringify(forecast,null,2)+'\n');
}
