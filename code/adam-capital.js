import {pointBounds} from './temporal.js';

// Legacy postings remain readable during Changes confirm review.
export function capitalAccount(account) {
  return ['asset.cash','asset.trading_portfolio'].includes(account) ? 'asset.liquid_capital' : account;
}

export function capitalSnapshots(transactions, valuations, index, coverage = []) {
  const dated = transactions.filter(t => t.status === 'authorized')
    .map(t => ({t, bounds: pointBounds(t.time, index)})).filter(row => row.bounds);
  if (!dated.length) return [];
  const years = dated.map(row => new Date(row.bounds.end).getUTCFullYear());
  const quotes = new Map(valuations.filter(v => ['mid_year','year_end'].includes(v.occasion))
    .map(v => [v.as_of + '/' + v.company_id, v.equity_value_usd_cents]));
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
      const amounts = new Map(), atCost = new Set();
      for (const [account,balance] of accounts) {
        if (account.startsWith('asset.equity.')) {
          const company = {aion_labs:'actor.labs',aion_software:'actor.aion',logix:'actor.logix',dri:'actor.dri'}[account.split('.').at(-1)];
          if (balance > 0) {
            amounts.set(company,balance);
            atCost.add(company);
          }
          if (balance && !holdings.has(company)) missing.add('Ownership unknown: ' + account);
        } else if (account.startsWith('asset.') || account.startsWith('liability.')) amounts.set(account,balance);
      }
      for (const [company,holding] of holdings) {
        const value = quotes.get(date + '/' + company);
        if (!holding.economic_ppm || value !== undefined) atCost.delete(company);
        if (!holding.economic_ppm) amounts.set(company,0);
        else if (value === undefined) missing.add('Valuation missing: ' + (index.get(company)?.name || company));
        else amounts.set(company,Number((BigInt(value)*BigInt(holding.economic_ppm)+500000n)/1000000n));
      }
      snapshots.push({date,amounts,atCost,missing:[...missing]});
    }
  }
  return snapshots;
}
