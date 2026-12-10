import {$,el,human,loadData,titleOf} from './shared.js';
import {pointBounds,resolvePoint} from './temporal.js';
import {resizeColumns} from './table-columns.js';
import {capitalSnapshots,transactionBalances,halfYearTransactions} from './adam-capital.js?v=4';

const tabs = [...document.querySelectorAll('[role=tab]')];
function select(tab) {
  for (const button of tabs) {
    const active = button === tab;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    $(button.getAttribute('aria-controls')).hidden = !active;
  }
}
for (const tab of tabs) {
  tab.onclick = () => select(tab);
  tab.onkeydown = event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const offset=event.key==='ArrowRight'?1:-1;
    const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1) : tabs[(tabs.indexOf(tab)+offset+tabs.length)%tabs.length];
    select(next); next.focus();
  };
}
const money = cents => (cents/100).toLocaleString('en-US',{style:'currency',currency:'USD'});
function postingLabel(account) {
  return account === 'asset.trading_portfolio' ? 'Liquid capital (cash and investments)' : human(account);
}
function link(id,label) {
  const a = el('a','',label);
  a.href = 'browser.html#'+encodeURIComponent(id);
  return a;
}
const journalColumns = [
  {label:'Date',sort:'date',content:r=>r.date},
  {label:'Transaction',sort:'title',content:r=>[link(r.t.id,r.title),el('span','',r.narrative)]},
  ...['debit','credit'].map(side=>({
    label:human(side),
    content:r=>r.t[side]?.map(line=>postingLabel(line.account)+' '+money(line.usd_cents)).join(' · ') || '—'
  })),
  {label:'Amount (USD)',sort:'amount',content:r=>r.amount===null?'Ownership only':money(r.amount)},
  {label:'Liquid balance after (USD)',sort:'balance',content:r=>r.balance===undefined?'—':money(r.balance)},
  {label:'Story links',content:r=>Array.from(r.refs,([id,name])=>link(id,name))}
];

function renderChart(snapshots,index) {
  if (!snapshots.length) {
    $('chart').textContent = 'Capital history will appear when the first dated transaction is authorized.';
    return;
  }
  const styles = new Map([
    ['asset.liquid_capital',['Liquid capital (cash and investments)','#356ba1']],
    ['actor.labs',['AION Labs (shares and loans)','#b56821']],
    ['actor.aion',['AION Software (shares and loans)','#79568e']],
    ['actor.dri',['DRI shares','#b94d69']],
    ['actor.logix',['Logix (shares and loans)','#648036']],
    ['asset.loan_to.aion_labs',['Loan to AION Labs','#418f99']],
    ['asset.loan_to.logix',['Loan to Logix','#8aa35b']],
    ['asset.loan_to.aion_software',['Loan to AION Software','#a58abf']],
    ['asset.equipment',['Equipment','#72695d']],
    ['asset.other_investments',['Other investments','#577489']]
  ]);
  const keys = [...new Set(snapshots.flatMap(s => [...s.amounts.keys()]))];
  const label = key => styles.get(key)?.[0] || index.get(key)?.name || human(key.split('.').slice(1).join(' '));
  const color = key => styles.get(key)?.[1] || '#656375';
  const positiveAssets = snapshot => [...snapshot.amounts].filter(([key,value]) => !key.startsWith('liability.') && value > 0);
  const totals = snapshots.map(snapshot => positiveAssets(snapshot).reduce((sum,[,value]) => sum + value,0));
  const maximum = Math.max(...totals);
  const legend = el('div','cap-legend');
  const table = el('table'), head = table.createTHead().insertRow(), body = table.createTBody();
  for (const name of ['Period',...keys.map(label),'Recorded net assets','Coverage']) head.append(el('th','',name));
  for (const key of styles.keys()) {
    if (!keys.includes(key) && !key.startsWith('actor.')) continue;
    const item = el('span','cap-key',label(key));item.style.borderColor = color(key);legend.append(item);
  }
  $('chart').append(legend);
  for (const [i,s] of snapshots.entries()) {
    function stakeDetail(key) {
      const stake=s.stakes.get(key);
      if (!stake?.quote) return '';
      const {holding,quote,loan}=stake;
      return ' · '+(holding.economic_ppm/10000)+'% of '+money(quote.equity_value_usd_cents)+(holding.estimated?' (ownership proxy)':'')+(loan?' + loans '+money(loan):'');
    }
    const row = el('div','cap-row'),bar = el('div','cap-track');
    row.append(el('span','',s.date),bar,el('strong','cap-total',money(totals[i])));
    for (const [key,value] of positiveAssets(s)) {
      const segment = el('span');segment.title = label(key)+' '+money(value)+stakeDetail(key);
      segment.style.width = (100*value/maximum)+'%';segment.style.backgroundColor = color(key);bar.append(segment);
    }
    $('chart').append(row);
    const tr = body.insertRow(),net = [...s.amounts.values()].reduce((sum,v) => sum+v,0);
    for (const value of [s.date,...keys.map(k=>s.amounts.has(k)?money(s.amounts.get(k))+stakeDetail(k):'—'),s.missing.length?'Incomplete':money(net),s.missing.join(' · ') || 'Recorded balances']) tr.insertCell().textContent = value;
  }
  $('balances').append(table);
}
try {
  const [data,response,coverageResponse] = await Promise.all([loadData(),fetch('../data_calculation/company_equity_valuation.json',{cache:'no-store'}),fetch('../data_calculation/adam_ledger_coverage.json',{cache:'no-store'})]);
  if (!response.ok) throw Error('Could not load company valuations.');
  if (!coverageResponse.ok) throw Error('Could not load ledger coverage.');
  const {coverage} = await coverageResponse.json();
  const valuations = (await response.json()).company_equity_valuation;
  const transactions = data.collections.financial_transaction;
  for(const summary of halfYearTransactions(transactions,data.index)) {
    const row=$('half-year-rows').insertRow();
    for(const text of [summary.period,money(summary.income),money(summary.expenses),money(summary.balance)]) row.insertCell().textContent=text;
  }
  const story = new Map();
  for (const r of data.records) {
    for (const [field,items] of [['step',r.steps],['outcome',r.outcomes]]) {
      for (const item of items || []) if (item.transaction_id) {
        const refs = story.get(item.transaction_id) || new Map();
        refs.set(r.id,titleOf(r)+' · '+field+' '+item.number);story.set(item.transaction_id,refs);
      }
    }
  }
  const balances=transactionBalances(transactions,data.index,coverage);
  const rows = transactions.map(t => {
    const refs = new Map((t.source_ids || []).map(id=>[id,titleOf(data.index.get(id) || {id})]));
    if (t.time.precision === 'event') refs.set(t.time.value,titleOf(data.index.get(t.time.value)));
    for (const [id,label] of story.get(t.id) || []) refs.set(id,label);
    const date = resolvePoint(t.time,data.index)?.value || '';
    const params = new Map(t.parameters.map(p=>[p.key,p.value]));
    const narrative = t.description.replace(/\{(\w+)\}/g,(_,key)=>params.get(key) ?? key);
    const amount = t.debit?.reduce((sum,line)=>sum+line.usd_cents,0) ?? null;
    const search = [t.id,t.title,narrative,date,JSON.stringify(t),...[...(t.debit || []),...(t.credit || [])].map(line=>postingLabel(line.account)),...refs.values(),amount===null?'':money(amount)].join(' ').toLowerCase();
    return {t,title:t.title,date,end:pointBounds(t.time,data.index)?.end ?? 0,balance:balances.get(t.id),amount,narrative,refs,search};
  });
  for (const y of [...new Set(rows.map(r=>r.date.slice(0,4)).filter(Boolean))].sort()) $('year').add(new Option(y,y));
  renderChart(capitalSnapshots(transactions,valuations,data.index,coverage),data.index);
  const table = $('rows').closest('table');
  const headers = journalColumns.map(column => {
    const th=el('th');
    th.scope='col';
    const title=el('span','column-title');
    if (column.sort) {
      const button=el('button','',column.label);
      button.dataset.sort=column.sort;
      title.append(button);
    } else title.textContent=column.label;
    th.append(title);
    return th;
  });
  table.tHead.rows[0].replaceChildren(...headers);
  let sort = 'date', direction = 1;
  function render() {
    const q = $('search').value.trim().toLowerCase();
    const result = rows.filter(r=>r.search.includes(q)&&r.date.startsWith($('year').value));
    result.sort((a,b)=>direction*(sort==='date'?a.end-b.end:sort==='title'?a.title.localeCompare(b.title):(a[sort]??-Infinity)-(b[sort]??-Infinity))||a.t.id.localeCompare(b.t.id));
    $('rows').replaceChildren();
    for (const row of result) {
      const tr=$('rows').insertRow();
      for (const column of journalColumns) {
        const content=column.content(row);
        tr.insertCell().append(...(Array.isArray(content)?content:[content]));
      }
    }
    $('count').textContent = rows.length ? result.length+' of '+rows.length+' transactions' : 'No transactions have been recorded yet.';
    for (const button of document.querySelectorAll('[data-sort]')) button.parentNode.setAttribute('aria-sort',button.dataset.sort===sort?(direction===1?'ascending':'descending'):'none');
  }
  for (const button of document.querySelectorAll('[data-sort]')) button.onclick=()=>{
    direction=sort===button.dataset.sort?-direction:1;sort=button.dataset.sort;render();
  };
  $('search').oninput=render;$('year').onchange=render;render();
  const group = document.createElement('colgroup');
  const weights = journalColumns.map(({label},i) => {
    group.append(el('col'));
    const cells = [...$('rows').rows].map(row => row.cells[i].textContent.length);
    return Math.max(label.length,cells.reduce((sum,n)=>sum+n,0)/Math.max(1,cells.length));
  });
  table.prepend(group);
  resizeColumns(table,journalColumns.map(column=>column.label),weights);
  $('status').hidden=true;
} catch(error) { $('status').textContent=error.message; }
