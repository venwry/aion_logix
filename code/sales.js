const el=id=>document.getElementById(id);
const count=n=>n.toLocaleString('en-US');
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',notation:'compact',maximumFractionDigits:2}).format(n);
const pct=n=>(100*n).toFixed(1)+'%';
const node=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
function row(parent,values){const tr=document.createElement('tr');for(const value of values)tr.append(node('td',value));parent.append(tr);}
function sum(rows,key){return rows.reduce((a,p)=>a+p[key],0);}
async function load(file){
 const r=await fetch('../data_calculation/'+file+'.json');
 if(!r.ok)throw Error('Could not load '+file);
 return r.json();
}
try{
 const [forecast,a,sales,costs]=await Promise.all(['sales_forecast','sales_assumptions','annual_sales','manufacturing_costs'].map(load));
 const names=new Map(costs.manufacturing_costs.map(p=>[p.product_id,p.product_name]));
 const cloneVendor=a.vendors.findIndex(v=>v.name==='North Star and Vector licensed systems');
 const ukChannel=a.european_channel.findIndex(channel=>channel.market==='United Kingdom · Aion Tech');
 if(cloneVendor<0||ukChannel<0)throw Error('Missing standard adoption channel');
 for(const year of a.years)el('year').append(new Option(year,year));
 el('year').value=a.years.at(-1);
 function draw(){
  const scenario=el('scenario').value,periods=forecast[scenario],year=Number(el('year').value);
  const selected=periods.filter(p=>p.year===year),last=selected.at(-1);
  for(const id of ['cards','history','standard-history','vendors','products','europe','segments','trend','financials'])el(id).replaceChildren();
  const units=sum(selected,'computers'),market=sum(selected,'market');
  for(const [label,value] of [['Logix PCs · '+year,count(units)],['US unit share · '+year,pct(units/market)],['Retail sales · '+year,money(sum(selected,'revenue'))],['ROI through '+year,pct(last.roi)]]){
   const card=node('article',label);card.append(node('strong',value));el('cards').append(card);
  }
  const groups=el('frequency').value==='Annual'?a.years.map(y=>periods.filter(p=>p.year===y)):periods.map(p=>[p]);
  const metric=el('metric').value;
  const values=groups.map(group=>metric==='units'?sum(group,'computers'):metric==='share'?sum(group,'computers')/sum(group,'market'):group.at(-1).roi);
  const max=Math.max(...values.map(Math.abs),0.01);
  groups.forEach((group,i)=>{
   const p=group.at(-1),value=values[i];
   const bar=node('div','');bar.className='trend-item';
   const label=group.length===1?p.year+' H'+p.half:p.year;
   const fill=node('i','');fill.style.height=Math.abs(value)*80/max+'px';if(value<0)fill.className='loss';
   bar.append(node('b',metric==='units'?count(value):pct(value)),fill,node('span',label));el('trend').append(bar);
  });
  const bridge=[['Retail sales',sum(selected,'revenue')],['Contribution after supply and channel costs',sum(selected,'contribution')],['Operating expenses',sum(selected,'overhead')],['Redeemed tuition credits',sum(selected,'credits')],['Cumulative operating earnings',last.earnings],['Capital employed at year end',last.capital],['Included inventory capital',last.inventoryCapital]];
  for(const [label,value] of bridge)el('financials').append(node('p',label+' · '+money(value)));
  for(const group of groups){
   const p=group.at(-1);
   const branded=sum(group,'computers');
   const clones=group.reduce((n,period)=>n+period.vendorUnits[cloneVendor],0);
   const uk=group.reduce((n,period)=>n+period.partnerSales[ukChannel],0);
   const europe=group.reduce((n,period)=>n+period.partnerSales.reduce((a,b)=>a+b,0),0);
   const usStandard=branded+clones;
   row(el('standard-history'),[group.length===1?p.year+' H'+p.half:p.year,count(branded),count(clones),count(usStandard),pct(usStandard/sum(group,'market')),count(uk),count(europe-uk),count(usStandard+europe)]);
   row(el('history'),[group.length===1?p.year+' H'+p.half:p.year,...['historical','added','market','computers'].map(k=>count(sum(group,k))),pct(sum(group,'computers')/sum(group,'market')),money(sum(group,'revenue')),money(p.capital),pct(p.roi)]);
  }
  // Years on the customer-group model report its groups; other years report the three buyer segments.
  const segmentNames=new Map([...a.buyer_segments,...(a.customer_groups?.groups||[])].map(x=>[x.id,x.name]));
  for(const segment of selected[0].segments.map(x=>({id:x.id,name:segmentNames.get(x.id)||x.id}))){
   const parts=selected.map(p=>p.segments.find(s=>s.id===segment.id));
   const buyers=sum(parts,'market');
   const shares=['Logix','Apple','Tandy','Commodore','IBM','Independent IBM clones'].map(name=>{
    const i=a.vendors.findIndex(v=>v.name===name);
    return pct(parts.reduce((n,s)=>n+s.vendorUnits[i],0)/buyers);
   });
   const standardUnits=parts.reduce((n,s)=>n+s.vendorUnits[0]+s.vendorUnits[cloneVendor],0);
   row(el('segments'),[segment.name,count(buyers),...shares,pct(standardUnits/buyers)]);
  }
  a.vendors.forEach((v,i)=>{
   const share=selected.reduce((sum,p)=>sum+p.vendorUnits[i],0)/market;
   const line=node('div','');line.className='vendor';const bar=document.createElement('progress');bar.max=1;bar.value=share;bar.setAttribute('aria-label',v.name+' share');line.append(node('span',v.name),bar,node('span',count(Math.round(share*market))+' · '+pct(share)));el('vendors').append(line);
  });
  for(const p of sales.annual_sales.filter(p=>p.year===year&&p.scenario===scenario).sort((a,b)=>b.estimated_units-a.estimated_units))row(el('products'),[names.get(p.product_id),count(p.estimated_units),p.unit_description||p.unit.replaceAll('_',' ')]);
  a.european_channel.forEach((v,i)=>el('europe').append(node('p',v.market+' · '+count(selected.reduce((n,p)=>n+p.partnerSales[i],0))+' computers')));
 }
 for(const id of ['scenario','frequency','metric','year'])el(id).addEventListener('change',draw);
 draw();el('dashboard').hidden=false;el('status').hidden=true;
}catch(error){el('status').textContent=error.message;}
