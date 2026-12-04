# Adam’s asset ledger

Implemented foundation dataset: `data_foundation/financial_transaction.json`. One record describes one economic transaction in Adam’s personal books. The envelope, ID prefix and future registry entry all use `financial_transaction`. The [active JSON Schema](../../schemas/financial_transaction.schema.json) defines the machine-readable shape. The following example illustrates existing story facts.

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

The sale agreement establishes gross proceeds. If the carrying amount is unresolved, record the evidenced gross proceeds by debiting cash and crediting disposal proceeds clearing, alongside the zero remaining ownership. Cash and share reports can then reflect the sale immediately. Show the unresolved basis in book reports and leave realized gain unknown. Once a basis is evidenced, clear the balance against the investment and gain or loss in an adjustment citing the original transaction without posting cash again. Exclude clearing from the market-value wealth report and value the disposed holding at zero.

For the longer series, reconcile the 1979 opening portfolio of $250m and the separate $1.6m outside that account against the predecessor process. Loading earlier transactions and a second overlapping opening balance would double count. The international process ends in 1989 with $3.25bn in the trading portfolio after $3.75bn of gains and $750m of Labs contributions. This balance excludes the Logix disposal and the investment in Labs.

## Adoption

Register the schema and dataset together with validator, event-date resolution, browser detail presentation and Changes confirm support. Add semantic checks for posting equality, account balances, source references and template keys before enabling authorization. Test event rescheduling, coarse dates, split disposals, cash transfers and year-end reconciliation. Submit actual foundation entries via Changes confirm. A schema proposal or illustrative example creates no authorized transactions.

## Ownership, valuation and investment funding

The sole ledger foundation dataset is the [transaction journal](../../schemas/financial_transaction.schema.json). A paid contribution records its debit and credit. A sale may also carry an ownership effect. A noncash dilution may carry only an ownership effect. Each effect identifies the issuer, sequence, reason and the resulting economic and, if known, voting fraction in parts per million. These are terms of the effective transaction. Adam’s annual positions are reconstructed from those terms.

| Proposed calculation dataset | Regeneration rule |
| --- | --- |
| [ownership_position](data_calculation/ownership_position.schema.json) | Replay authorized ownership effects by effective date and sequence. Emit a year-end position for each known holding with the determining transaction ID. |
| [company_equity_valuation](data_calculation/company_equity_valuation.schema.json) | Refresh company equity values from the selected method, financial inputs and dated deal evidence. Keep issue-date and year-end estimates distinct. |
| [investment_funding_assessment](data_calculation/investment_funding_assessment.schema.json) | Recalculate the shortfall at each payment date from available cash, obligations, reserve and commitments. Reference actual contributions from the assessment side. |

Maintain estimation inputs in the calculation layer. After an authorized transaction, linked event date, input or method changes, rebuild affected periods forward, including annual trading balances, stake values and net worth. Refreshing a valuation or projected funding gap never writes a transaction or triggers Changes confirm. A projected shortfall becomes a personal outflow only when the payment itself is established and authorized.

### Ownership and wealth report

Apply the latest effective position per holder and company at each reporting date, ordered by sequence for same-date changes. Reject duplicate sequence numbers for the same holder, company and time. Carry positions forward until changed. An explicit zero closes the holding. Missing opening percentages or intervening changes with ambiguous order leave the result unknown. Keep contingent options outside issued ownership until exercised. Control alone gives no exact economic percentage. Do not equate missing voting interest to zero.

Compute annual stake value as company equity value × economic_ppm / 1,000,000 using exact arithmetic and round once to cents. Record year-end valuations as of December 31. For a private company, document an estimate with its financial inputs and method. Record missing valuations as gaps. A dated deal price can anchor an estimate if changes since the deal are addressed. The 1984 Logix IPO implies about $4.412bn post-money. The 59.5% stake sold on 19 November falls to zero at closing, so its year-end value for Adam is zero even if Logix’s December valuation is unknown.

Calculate personal net worth from personal cash, aggregate trading capital, market value of direct stakes and other assets less liabilities. Substitute each direct stake’s estimated value for its book investment balance once. For holding companies, value the directly owned parent including its subsidiaries, or use a documented look-through calculation eliminating the parent interest. Never add corporate cash or controlled subsidiaries a second time.

Derive one trading summary per year from the journal: opening trading capital + net market gain (signed) + personal transfers in − transfers out = closing trading capital. Record one aggregate annual net result across all exchanges, inclusive of retained portfolio gains under the source convention. Separate personal cash and strategic direct shareholdings from that account. Reinvestment inside the portfolio requires no separate posting. Do not generate security trades. The 1981 summary reconciles to $1.020bn. Annual wealth reports should expose trading gains separately from changes in private-company valuations.

### Labs cash available at the investment deadline

Use nominal USD cents. Opening cash is the unrestricted balance immediately after the previous assessment (or a documented opening date). Measure operating cash and obligations over the intervening interval. Exclude the current investment payment and any flows counted in another input. Existing commitments count only if drawable by the deadline. Cash from later sales cannot fund an earlier deposit.

    cash_before_investment = opening_cash + net_operating_cashflow + committed_non_Adam_funding − other_cash_obligations
    cash_available_for_investment = max(0, cash_before_investment − minimum_cash_reserve)
    investment_gap = max(0, scheduled_payment − cash_available_for_investment)
    existing_liquidity_deficit = max(0, minimum_cash_reserve − cash_before_investment)

Adam's estimated funding requirement is the investment gap when he covers the residual. Show any pre-existing liquidity deficit separately. For sequential or simultaneous payments use one ordered company cash roll-forward. Carry forward the post-payment balance including actual funding or explicitly identified projected funding. Separate deposit, installation and acceptance payments if the contract distinguishes them. If inputs are missing, report an incomplete estimate. Retain the approved $95m 1984 contribution independently and reconcile it to project gaps, general working capital and any unallocated remainder. Never fit cash assumptions to force a match.

Example in millions, illustrative only: a $12m stepper instalment falls due with $16m opening cash, $2m operating inflow, $4m other obligations and an $8m reserve. Labs can use $6m and needs $6m from Adam if there is no other financing. His equity contribution increases his investment account; it changes his percentage only if the share terms change. A loan instead increases his receivable. Link only an evidenced payment to the journal. Compare funding assessments with actuals at project and company level, counting each actual transaction once even if it funds several assessments; any split by project requires a documented allocation.

Changes confirm applies to foundation transactions, including their ownership effects. Calculation assessments, valuations, positions and reports can be regenerated independently. These draft schemas are proposed contracts for review.

The active ledger page and story-link contract are documented in the [application guide](../APPLICATION_GUIDE.md). Midyear and year-end valuations use the [active calculation schema](../../schemas/calculation/company_equity_valuation.schema.json).
