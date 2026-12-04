# Adam’s asset ledger

Proposed foundation dataset: `data_foundation/financial_transaction.json`. One record describes one economic transaction in Adam’s personal books. The envelope, ID prefix and future registry entry all use `financial_transaction`. The [draft JSON Schema](financial_transaction.schema.json) defines the machine-readable shape. The following example illustrates existing story facts.

```json
{
  "financial_transaction": [
    {
      "id": "financial_transaction.trading_gain_1981",
      "title": "1981 international trading gain",
      "owner_id": "actor.adam",
      "time": {"value": "1981", "precision": "year"},
      "source_ids": ["process.international_market_investment"],
      "description": "Adam earns a net trading gain across {markets} and retains the proceeds in his trading portfolio.",
      "parameters": [
        {"key": "markets", "value": "New York, London, Frankfurt and Hong Kong"}
      ],
      "debit": [{"account": "asset.trading_portfolio", "usd_cents": 32500000000}],
      "credit": [{"account": "income.trading_gain", "usd_cents": 32500000000}]
    }
  ]
}
```

## Posting and reporting rules

- Use nominal USD and positive integer cents on both sides. Each side can have multiple postings. Sum with exact integer arithmetic and require equal totals. The account field uses stable identifiers from the schema. Group owned assets, liabilities, opening equity, income and expenses by their prefix. Distinct asset accounts identify the holding being acquired or sold.
- Accept one time object. A literal calendar year, month or day follows the common date convention. An event anchor uses e.g. `{"value":"event.logix_separation_1984","precision":"event"}` and resolves against the current event. A missing event or unresolved date prevents booking. Annual postings count in the closing year balance. For a midyear query, report unresolved within-period activity separately until the whole recorded period has elapsed.
- Validate unique transaction IDs, existing owner and source records, nonblank descriptions, unique parameter keys and resolution of every local `{key}`. Render the narrative using the existing substitution convention. The postings supply the authoritative amounts. Render them alongside the narrative. Use sources for traceability and check for duplicate economic activity even when two records cite different sources.
- Derive a closing asset account balance as cumulative debits less credits. Liability balances use credits less debits. Personal net assets at carrying value equal total assets less liabilities. Keep cash, trading portfolio, private-company investments, income and expenses visible separately. Record a supported opening position once per account at the start of coverage. Mark balances incomplete for holdings whose opening amounts remain unknown. Share percentages and market valuations require independent evidence.
- For corrections, authorize a replacement through Changes confirm. For a real subsequent refund, repayment or reversal, book a new dated entry. Derive subtotals and closing balances in the calculation layer. Use published story totals as reconciliation checks.

## Application to existing story records

| Story transaction | Debit | Credit | Reconciliation |
| --- | --- | --- | --- |
| 1981 net market gain | Trading portfolio $325m | Trading income $325m | All four markets combined. |
| 1981 equity contribution to AION Labs | Investment in Labs $50m | Trading portfolio $50m | $745m opening portfolio + $325m gain − $50m transferred = $1,020m closing portfolio. Adam continues to hold the Labs investment. |
| Labs orders a pair of steppers | Record only Adam’s evidenced funding in his ledger | Use the actual personal funding account | The order identifies Labs as purchaser. If a Labs contribution already covers the equipment, the order adds no second personal outflow. If Adam pays a supplier directly for Labs as an equity contribution, debit his Labs investment and credit cash on the payment date. |
| 19 November 1984 Logix exit | Cash $2.625bn gross | Investment in Logix at its carrying amount and gain on sale for the excess | Derecognize the full 59.5% holding. If carrying amount exceeds proceeds, debit the loss. Book evidenced fees and taxes separately. IPO proceeds belong to Logix. |

The sale agreement establishes gross proceeds. Complete the disposal posting once Adam’s carrying amount is supported. Meanwhile the known cash consideration can appear in the review proposal with the outstanding basis question. Treat the affected cash and net-asset reports as incomplete until booked. Never use a zero basis by default.

For the longer series, reconcile the 1979 opening portfolio of $250m and the separate $1.6m outside that account against the predecessor process. Loading earlier transactions and a second overlapping opening balance would double count. The international process ends in 1989 with $3.25bn in the trading portfolio after $3.75bn of gains and $750m of Labs contributions. This balance excludes the Logix disposal and the investment in Labs.

## Adoption

Register the schema and dataset together with validator, event-date resolution, browser detail presentation and Changes confirm support. Add semantic checks for posting equality, account balances, source references and template keys before enabling authorization. Test event rescheduling, coarse dates, split disposals, cash transfers and year-end reconciliation. Submit actual foundation entries via Changes confirm. A schema proposal or illustrative example creates no authorized transactions.
