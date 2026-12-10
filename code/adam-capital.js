import {pointBounds,resolvePoint} from './temporal.js';

// Legacy postings remain readable during Changes confirm review.
export function capitalAccount(account) {
  return ['asset.cash','asset.trading_portfolio'].includes(account) ? 'asset.liquid_capital' : account;
}

export function transactionBalances(transactions,index,coverage=[]) {
  const resets = new Set(coverage.filter(rule => rule.exclude_prior_postings_to?.some(account => capitalAccount(account)==='asset.liquid_capital')).map(rule=>rule.transaction_id));
  const ordered = transactions.map(t=>({t,end:pointBounds(t.time,index)?.end}))
    .filter(row=>row.end!==undefined).sort((a,b)=>a.end-b.end || Number(resets.has(b.t.id))-Number(resets.has(a.t.id)) || a.t.id.localeCompare(b.t.id));
  const balances=new Map();
  let liquid=0;
  for (const {t} of ordered) {
    if (t.status!=='authorized') continue;
    if (resets.has(t.id)) liquid=0;
    for(const [side,sign] of [['debit',1],['credit',-1]]) {
      for(const line of t[side] || []) if(capitalAccount(line.account)==='asset.liquid_capital') liquid+=sign*line.usd_cents;
    }
    balances.set(t.id,liquid);
  }
  return balances;
}

// Cash-flow view: split only year-precision market gains between reporting halves.
export function halfYearTransactions(transactions,index) {
  const periods = Array.from({length:36},(_,i)=>({
    period:(1972+Math.floor(i/2))+' H'+(1+i%2),income:0,expenses:0,balance:0
  }));
  function apply(i,flow) {
    if (flow>=0) periods[i].income+=flow;
    else periods[i].expenses-=flow;
  }
  for(const t of transactions) {
    if(t.status!=='authorized') continue;
    const date=resolvePoint(t.time,index);
    if(!date?.value) continue;
    const first=(Number(date.value.slice(0,4))-1972)*2;
    if(first<0 || first>=periods.length) continue;
    const amount=(side,match)=>(t[side]||[]).reduce((sum,line)=>sum+(match(line.account)?line.usd_cents:0),0);
    const liquid=account=>capitalAccount(account)==='asset.liquid_capital';
    const flow=amount('debit',liquid)-amount('credit',liquid);
    if(date.precision==='year') {
      const gain=amount('credit',account=>account==='income.trading_gain');
      const firstHalf=Math.floor(Math.min(gain,Math.max(0,flow))/2);
      apply(first,firstHalf);
      apply(first+1,flow-firstHalf);
    } else apply(first+Number(Number(date.value.slice(5,7))>6),flow);
  }
  let balance=0;
  for(const row of periods) {
    balance+=row.income-row.expenses;
    row.balance=balance;
  }
  return periods;
}

const loanCompanies={'asset.loan_to.aion_labs':'actor.labs','asset.loan_to.aion_software':'actor.aion','asset.loan_to.logix':'actor.logix'};

export function capitalSnapshots(transactions, valuations, index, coverage = []) {
  const dated = transactions.filter(t => t.status === 'authorized')
    .map(t => ({t, bounds: pointBounds(t.time, index)})).filter(row => row.bounds);
  if (!dated.length) return [];
  const years = dated.map(row => new Date(row.bounds.end).getUTCFullYear());
  const quotes = new Map(valuations.filter(v => ['mid_year','year_end'].includes(v.occasion))
    .map(v => [v.as_of + '/' + v.company_id, v]));
  const lastYear = Math.max(...years, ...Array.from(quotes.keys(), key => Number(key.slice(0,4))));
  const byId = new Map(dated.map(row => [row.t.id,row]));
  const boundaries = coverage.filter(rule => byId.has(rule.transaction_id))
    .map(rule => ({...rule, end:byId.get(rule.transaction_id).bounds.end})).sort((a,b)=>a.end-b.end);
  const snapshots = [];
  for (let year = Math.min(...years); year <= lastYear; year++) {
    for (const suffix of ['-06-30','-12-31']) {
      const date = year + suffix;
      const end = Date.parse(date + 'T23:59:59.999Z');
      if (end < Math.min(...dated.map(row => row.bounds.start))) continue;
      const accounts = new Map(), holdings = new Map(), missing = new Set();
      const active = boundaries.filter(rule => rule.end <= end);
      if (active.length) missing.add(active.at(-1).description);
      const cutoff = new Map(active.flatMap(rule => (rule.exclude_prior_postings_to || []).map(account=>[capitalAccount(account),rule.end])));
      for (const {t,bounds} of dated) {
        if (bounds.end > end) {
          if (bounds.start <= end) missing.add('Timing unresolved: ' + t.title);
          continue;
        }
        for (const [side,sign] of [['debit',1],['credit',-1]]) {
          for (const line of t[side] || []) {
            const account = capitalAccount(line.account);
            if (bounds.end < cutoff.get(account)) continue;
            accounts.set(account,(accounts.get(account) || 0) + sign * line.usd_cents);
          }
        }
        for (const effect of t.ownership_effects || []) {
          const prior = holdings.get(effect.company_id);
          // Overlapping date ranges use the documented issuer sequence, e.g. a
          // month-precision IPO before a day-precision sale in the same month.
          if (!prior || bounds.start > prior.end || (bounds.end >= prior.start && effect.sequence > prior.sequence)) {
            holdings.set(effect.company_id,{...effect,start:bounds.start,end:bounds.end});
          }
        }
      }
      const amounts = new Map(), stakes = new Map();
      for (const [account,balance] of accounts) {
        if (account.startsWith('asset.equity.')) {
          const company = {aion_labs:'actor.labs',aion_software:'actor.aion',logix:'actor.logix',dri:'actor.dri'}[account.split('.').at(-1)];
          if (balance && !holdings.has(company)) {
            const proxy=quotes.get(date+'/'+company)?.ownership_proxy_ppm;
            if (proxy!==undefined) holdings.set(company,{economic_ppm:proxy,estimated:true});
            else missing.add('Ownership unknown: ' + account);
          }
        } else if (account.startsWith('asset.') || account.startsWith('liability.')) amounts.set(account,balance);
      }
      for (const [company,holding] of holdings) {
        const quote=quotes.get(date+'/'+company);
        if (!holding.economic_ppm) amounts.set(company,0);
        else if (!quote) missing.add('Valuation missing: ' + (index.get(company)?.name || company));
        else amounts.set(company,Number((BigInt(quote.equity_value_usd_cents)*BigInt(holding.economic_ppm)+500000n)/1000000n));
        stakes.set(company,{holding,quote});
      }
      // Money Adam lends to a company he holds is part of what that company is worth to him:
      // show it inside the company's value instead of as a separate loan (author decision, 10 December 2026).
      for (const [account,company] of Object.entries(loanCompanies)) {
        const loan=amounts.get(account), stake=stakes.get(company);
        if (!loan || !stake?.quote || !stake.holding.economic_ppm) continue;
        amounts.set(company,amounts.get(company)+loan);
        amounts.delete(account);
        stake.loan=loan;
      }
      snapshots.push({date,amounts,stakes,missing:[...missing]});
    }
  }
  return snapshots;
}
