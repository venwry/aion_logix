// Nominal USD millions. Private-company earnings are scenario estimates.
import fs from 'node:fs';
const forecasts = [
  {company:'labs', share:1000000, basis:'Adam holds 100% under the founding agreement of 25 November 1974.',
   sources:['event.companies','agreement.logix_labs_founding','process.cambridge_logic_expansion','process.era_fourth_generation_development'],
   earnings:[[1974,0.0625],[1976,0.5],[1978,2],[1980,8],[1984,75],[1986,140],[1989,300]],multiple:12,
   rationale:'Normalized earnings potential grows with qualified memories, ERA production and the later processor and graphics launches.'},
  {company:'aion', sources:['agreement.cap_acquisition','process.frescoui_digital_office_development'],
   earnings:[[1975,0.45],[1978,1.5],[1980,5],[1984,32],[1989,85]],multiple:12,
   rationale:'London contract work supports the opening earnings estimate; Kinetix and commercial application licensing support later growth.'},
  {company:'dri', share:300000,basis:'Use the contractual 30% fully diluted interest as the economic ownership proxy.',
   sources:['agreement.dri_founding','agreement.dri_cpm'],
   earnings:[[1974,0.0833],[1978,0.5],[1981,4],[1984,8],[1989,12]],multiple:10,
   rationale:'CP/M licensing grows with adoption, then slows as Kinetix expands.'}
];
const rows=[];
function valueBetween(points,time) {
  if(time<=points[0][0])return points[0][1];
  const i=points.findIndex(([year])=>year>=time);
  if(i<0)return points.at(-1)[1];
  const [a,start]=points[i-1],[b,end]=points[i];
  return start*(end/start)**((time-a)/(b-a));
}
function add(company,year,half,millions,method,basis,sources,parameters,share,shareBasis) {
  const date=year+(half?'-06-30':'-12-31');
  rows.push({id:'company_equity_valuation.'+company+'_'+date.replaceAll('-','_'),company_id:'actor.'+company,as_of:date,occasion:half?'mid_year':'year_end',
    equity_value_usd_cents:Math.round(millions*1000)*100000,method,basis,source_ids:sources,description:'Rough total common equity value in nominal USD.',parameters,
    ...(share!==undefined?{ownership_proxy_ppm:share,ownership_basis:shareBasis}:{})});
}
for(const f of forecasts)for(let y=f.earnings[0][0];y<=1989;y++)for(const half of [true,false]){
  if(half && y===1974)continue;
  const earnings=valueBetween(f.earnings,y-(half?0.5:0));
  add(f.company,y,half,earnings*f.multiple,'earnings_multiple',f.rationale+' Estimated normalized annual after-tax earnings times '+f.multiple+'.',
    f.sources,[{key:'earnings_usd_millions',value:earnings.toFixed(3)},{key:'multiple',value:String(f.multiple)}],f.share,f.basis);
}
// Use a common franchise-value/sales ratio calibrated to the disclosed pre-IPO equity value.
const sales=JSON.parse(fs.readFileSync('data_calculation/sales_forecast.json')).baseline;
const annual1984=sales.filter(p=>p.year===1984).reduce((s,p)=>s+p.revenue,0);
const ratio=3750e6/annual1984;
for(let year=1974;year<=1984;year++)for(const half of [true,false]){
  if(year===1974&&half)continue;
  const time=year-(half?0.5:0);
  const end=sales.findIndex(p=>p.year===year&&p.half===(half?1:2));
  let value=valueBetween([[1974,0.708],[1977,14]],time);
  let method='scenario_estimate',basis='Prelaunch equity estimate increases from paid-in capital of $0.708m at the end of 1974 to $14m at the end of 1977 as the system approaches release.';
  if(end>=0){
    const turnover=sales[end].revenue+(sales[end-1]?.revenue||0);
    value=year===1984&&!half?4411.76:Math.max(14,ratio*turnover/1e6);
    basis='Trailing two half-years of modeled US retail sales times '+ratio.toFixed(3)+', calibrated to the 1984 pre-issue equity value. Retail sales proxy for commercial scale.';
    if(year===1984&&!half){method='issue_price';basis='Carry the November gross post-money issue valuation to December; Adam has exited.';}
  }
  add('logix',year,half,value,method,basis,['event.companies','agreement.logix_labs_founding','agreement.logix_nyse_1984'],[],900000,'Adam holds 90% under the founding agreement; Comstock holds 10% founder shares. Recorded ownership changes override this proxy.');
}
fs.writeFileSync('data_calculation/company_equity_valuation.json',JSON.stringify({company_equity_valuation:rows},null,2)+'\n');
