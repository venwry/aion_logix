# 1972 review: evidence and rationale

Prepared 2026-12-07 for the proposals `change.y1972_identity_and_ability`, `change.y1972_birmingham_frankfurt`, `change.y1972_trading` and the discussion `change.y1972_open_points`. This file is supporting evidence. It is not a foundation dataset and authorizes nothing.

## Author decisions recorded in the conversation

- The jump ability has three dimensions (time, place, reality). Cargo is what he wears, carries or touches with a bare hand.
- Only one Vincent in any reality can jump. He may jump to an earlier moment of his current reality; this starts a new branch, and two of him can then exist at once. He uses this with care.
- Scouting routine: printed notes left around 8 pm in a dedicated room he avoids between 9 and 10 pm; he jumps to 9:30 pm on a later day, collects them and returns. Never twice to the same day.
- Choosing an alternative reality directly is a last resort, used only for the first jump.
- Trading stays diverse so that it does not move the prices he has scouted.
- Adam's money must come from known, official sources. He travels by plane where a journey leaves records and uses jumps only for meetings with people outside his circle.
- Vincent and the original Adam are twenty-one. Vincent gains the ability at nineteen and prepares for two years.
- The original Adam applied to Harvard before he died.
- Lottery seed of about USD 155,000. Returns rise so that the old balance path is rejoined, after costs and tax.
- Split of about 20% Frankfurt, 30% Hong Kong, 50% United States. London at zero until 1975.
- One liquid account; no distinction between cash and securities accounts.

## Historical checks

| Point | Finding | Source |
| --- | --- | --- |
| Lottery prize ceiling | Prizes were capped at DM 500,000 from 1956 until 1974. | DLTB fact sheet, https://www.presseportal.de/en/download/document/63c6862b270000fd2cebceee-2023-01-10-dltb-info-zahlendatenfakten-neue-ziehungsger-te-lotto-6aus49.pdf |
| Draw date | Draw 852 is dated Sunday 6 February 1972 (numbers 2, 9, 22, 25, 33, 44; additional number 21). The televised draw was held on Saturdays from September 1965. | https://www.lotteryextreme.com/lotto_de/lotto-results_history(1972-2); https://www.fernsehserien.de/ziehung-der-lottozahlen |
| Payout date | 20 February 1972 was a Sunday; moved to Friday 25 February. | Calendar |
| Hotel name | The building opened in 1972 as a Holiday Inn and was renamed Leonardo Royal in 2014. Opening month not confirmed. | https://en.wikipedia.org/wiki/Leonardo_Royal_Hotel_Frankfurt |
| Emigrant's allowance | GBP 5,000 per family for emigrants to non-sterling countries. | Hansard, 18 July 1972, https://api.parliament.uk/historic-hansard/written-answers/1972/jul/18/sterling-area |
| Foreign currency | UK residents had to offer foreign currency to an authorised dealer. | Hansard, 21 March 1972, https://api.parliament.uk/historic-hansard/written-answers/1972/mar/21/foreign-bank-accounts |
| Age of majority | New York lowered it from 21 to 18 on 1 September 1974. | https://www.leagle.com/decision/197735789misc2d2681300 |
| Harvard tuition | USD 2,800 in 1971–72. Tuition, room and board were USD 4,745 in 1972–73; room and board were USD 1,825 in 1973–74 after an USD 80 rise, giving USD 3,000 tuition for 1972–73. | Harvard Crimson, 5 January 1971, 10 February 1973, 21 December 1973, 3 June 1997 |
| Harvard deadline | Applications for the class of 1976 were due around 1 January 1972. | Harvard Crimson, 13 January 1972 |
| US visas | British visitors needed a visa. A student visa needs the school's certificate issued after admission. | Hansard, 24 October 1979; https://hrlibrary.umn.edu/immigrationlaw/chapter7.html |
| Soviet grain purchases | Contracted between 5 July and 9 August 1972; domestic wheat rose from USD 1.80 in July 1972 to USD 3 in May 1973. | https://www.cia.gov/readingroom/node/1916286; Congressional Record, 7 September 1973 |
| Wheat position limit | 2 million bushels for speculative positions. | https://www.cftc.gov/node/118851 |
| Hang Seng | About 440 in mid-1972, over 840 at the end of 1972, peak 1,775 in March 1973. | https://hkintexts.histsyn.com (FCO 40 records); https://dewiki.de/Lexikon/Hang_Seng_Index |
| London market | FT 30 fell from 543 in May 1972 to about 150 at the end of 1974. | The Spectator, 28 December 1974 |
| Margin on stocks | 55% from 6 December 1971; 65% from 24 November 1972. | https://www.federalreserve.gov/boarddocs/rptcongress/annual07/sec5/c1t08.htm |
| US tax on a non-resident | Flat 30% on US-source capital gains in a year with 183 days or more of presence (current wording of a 1966 rule; the 1972 text was not checked). | https://www.irs.gov/node/1801 |

Not checked against a source: the conversion rates (DM 3.2225 and USD 2.6057, the December 1971 central rates, from memory), the GBP 300 travel money, passport and visa processing times, the German three-month registration rule, German tax residence, and the absence of capital gains tax in Hong Kong.

## Ledger arithmetic (USD)

| Entry | Liquid account |
| --- | ---: |
| Travel money, GBP 300 at 2.6057 | 781.71 |
| Lottery prize, DM 500,000 at 3.2225 | 155,159.04 |
| Estate transfer, GBP 4,700 at 2.6057 | 12,246.79 |
| Living costs, two half-years | −9,000.00 |
| Harvard tuition | −3,000.00 |
| Trading gain, Q2 | 110,000.00 |
| Trading gain, H2 | 912,160.66 |
| Tax provision, 30% of 1,022,160.66 | −306,648.20 |
| Balance at 31 December 1972 | 871,700.00 |

The previous balance at the same date was USD 871,700.00, so no later balance changes. The estate of GBP 6,000 (USD 15,634.20) is recognised once as an opening balance: USD 781.71 liquid and USD 14,852.49 held by the solicitor under `asset.other_investments`. After the May transfer USD 2,605.70 (GBP 1,000) remains there.

Living costs of USD 4,500 per half-year are an estimate covering a hotel apartment, flights and, in the second half, Harvard room and board for the autumn term.

## Model findings

- No schema change is needed. Assumptions carry the ability rules as ordered statements. The ledger already has one liquid account (`asset.trading_portfolio`), a tax expense account and an opening-balance account.
- The origin of the ability was stated in both `assumption.identity` and `assumption.future_origin`. It is now stated once, in `assumption.future_origin`; rules are in the new `assumption.jump_ability`; secrecy and travel discipline are in `assumption.identity`.
- `event.new_york_flight` keeps its ID and becomes the March visit. The September move is the new `event.boston_move`, which ends `process.frankfurt_stay`.
- `event.harvard_admission` is owned by `process.frankfurt_stay` and is the explained prerequisite of `process.harvard_education`.
- Top-level `subject_ids` on `event.lottery_payout` is emptied because the deposit is no longer at First National City Bank.

## Validation

`npm ci` could not run in the preparation environment, so the repository validators were not executed. A separate check applied the three proposals in order to a copy of the foundation and verified: JSON Schema validity of all sixteen datasets, resolution of every reference, unique step numbers, non-reversed periods, balanced postings, narrative parameters, exact before snapshots, and the ledger balances above.
