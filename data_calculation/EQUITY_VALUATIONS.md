# Adam’s estimated equity holdings

The June and December series values the entire common equity of each company in nominal USD. The ledger multiplies that value by Adam’s economic fraction at the reporting date. Transactions determine ownership whenever available, including the complete 1984 Logix exit. The private estimates represent a central scenario. Their uncertainty is greatest before commercial releases and after the US sales forecast ends in 1984.

| Company | Valuation inputs | Ownership |
| --- | --- | --- |
| Logix | Prelaunch estimates grow from $1m in December 1974 to $14m in December 1977. From launch use trailing modeled retail sales and a multiple calibrated to the $3.75bn pre-IPO valuation divided by full-year 1984 sales. Keep the $14m prelaunch floor. December 1984 uses the $4.412bn post-issue price. | Infer 100% at founding from the later 30% transfer leaving 70%. Apply the recorded dilution and November sale. |
| AION Labs | 12 times scenario normalized annual earnings, in millions: 0.12 (1974), 0.5 (1976), 2 (1978), 8 (1980), 75 (1984), 140 (1986), 300 (1989). These estimates reflect the transition from pilot silicon to memory production and later processor and graphics releases. | Assume 100% for valuation; the story establishes control and direct funding but gives no exact percentage. A 70% assumption would reduce the displayed Labs stake by 30%. |
| AION Software | 12 times estimated earnings, in millions: 0.45 (1975), 1.5 (1978), 5 (1980), 32 (1984), 85 (1989). Contract services give way to a larger licensing business. | 70% at the CAP acquisition. Letwin’s unexercised option creates no issued stake. |
| DRI | 10 times estimated earnings, in millions: 0.075 (1974), 0.5 (1978), 4 (1981), 8 (1984), 12 (1989). Later growth moderates as Kinetix expands. | 30% fully diluted as an economic proxy under the founding agreement. |

Private earnings figures are assumptions about sustainable profits, including development potential at founding. Standalone audited earnings are unavailable. Intervening dates use constant compound growth between December anchors. Estimates are rounded to the nearest $1,000. The Logix multiple uses later IPO information retrospectively. Generate the series with `node tools/generate-equity-valuations.js` after revising the forecasts or assumptions.
