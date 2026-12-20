// Adam's trading portfolio month by month, from the ledger records. Writes nothing.
// Usage: node tools/adam-portfolio.js [first year] [last year]
// A yearly entry (a year's trading gain, a year's loan) is spread evenly over the twelve months; an entry dated by an event falls in the month of that event.
// From 1980 the portfolio must not fall below USD 400 million in any month: a month below it is marked and the run ends with a warning for the author.
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const entries=read('data_foundation/financial_transaction.json').financial_transaction.filter(t=>t.owner_id==='actor.adam');
const events=new Map(read('data_foundation/event.json').event.map(e=>[e.id,e]));
const [first=1979,last=1984]=process.argv.slice(2).map(Number),limit=400,ruleFrom=1980,account='asset.trading_portfolio';
const flow=new Map(),add=(y,m,x)=>flow.set(y+'-'+m,(flow.get(y+'-'+m)||0)+x);
for(const t of entries){
 const sum=side=>(t[side]||[]).filter(l=>l.account===account).reduce((s,l)=>s+l.usd_cents,0),x=(sum('debit')-sum('credit'))/1e8;if(!x)continue;
 let when=t.time.value;if(t.time.precision==='event'){when=events.get(when)?.time?.value;if(!when)throw Error('No date for '+t.id);}
 const [y,m]=String(when).split('-').map(Number);
 if(m)add(y,m,x);else for(let k=1;k<=12;k++)add(y,k,x/12);
}
const years=[...flow.keys()].map(k=>+k.split('-')[0]),start=Math.min(...years);let balance=0,warnings=[];
console.log('Adam\'s trading portfolio at the end of each month, USD million');
for(let y=start;y<=last;y++){const row=[];let low=Infinity,lowMonth=0;
 for(let m=1;m<=12;m++){balance+=flow.get(y+'-'+m)||0;row.push(balance);if(balance<low){low=balance;lowMonth=m;}
  if(y>=ruleFrom&&balance<limit)warnings.push(y+'-'+String(m).padStart(2,'0')+': '+balance.toFixed(1));}
 if(y>=first)console.log(y+'  '+row.map(v=>v.toFixed(0).padStart(5)).join('')+'   lowest '+low.toFixed(1)+' in month '+lowMonth+(y>=ruleFrom&&low<limit?'  BELOW '+limit:''));}
if(warnings.length){console.log('\nWARNING FOR THE AUTHOR: the portfolio is below USD '+limit+' million in '+warnings.length+' month(s): '+warnings.join('; '));process.exitCode=1;}
else console.log('\nNo month from '+ruleFrom+' to '+last+' is below USD '+limit+' million.');
