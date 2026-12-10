# Aurelia launch, step 8: capacity and investment

Date: 10 December 2026. Status: analysis for decision. Nothing in this file is a foundation record; every amount is an estimate in nominal USD unless a source is given. It uses the baseline of step 7 (11,000 computers in 1978, 53,685 in 1979) with the offering corrections of 10 December applied on a staged copy.

## 1. What has to be built

The supply rule (`assumption.supply_planning`) funds stock a quarter ahead and keeps 5% spare capacity. Stock at the end of a half-year is therefore taken as half of the next half-year's sales.

| Half-year | Sold | Stock at end | Built | Built per month |
| --- | ---: | ---: | ---: | ---: |
| 1978 H1 (production from 1 March) | 600 | 5,200 | 5,800 | 1,450 over four months |
| 1978 H2 | 10,400 | 11,000 | 16,200 | 2,700 |
| 1979 H1 | 22,000 | 15,843 | 26,843 | 4,470 |
| 1979 H2 | 31,685 | 20,905 | 36,747 | 6,125 |

The last stock figure depends on the 1980 forecast, which has not been reviewed. Year totals: 22,000 computers built in 1978 and about 63,600 in 1979.

## 2. San Jose plant

The cost model's labour content is about 5.4 hours per complete system (3.2 assembly, 2.2 test), summed over computer, memory, video, drive, keyboard, monitor and cartridges.

| | 1978 H2 | 1979 H2 |
| --- | ---: | ---: |
| Systems per month | 2,700 | 6,125 |
| Direct labour hours per month | 14,600 | 33,100 |
| Direct staff on one shift (160 h a month) | about 90 | about 205 |
| With peripherals (about 8% more) | about 100 | about 225 |
| Capacity to install, with the 5% reserve | 2,850 a month | 6,450 a month |

Findings:

- The plant is feasible as a leased building with one shift through 1979; a second shift is the reserve. Floor need is roughly 40,000 sq ft at launch and 100,000 sq ft by late 1979 (my estimate from station counts; not sourced).
- The first four months are the hard part. The quarter-ahead rule needs 5,800 systems by the end of June from a plant that starts on 1 March, so it must already run at the second-half rate in June. If that is judged too steep, the alternative is to accept thinner launch stock (about 3,500) and catch up in the third quarter.
- No output figure, staff number or floor area is recorded in the foundation, and none is needed there.

## 3. Bought-in parts

| Part | Need 1978 | Need 1979 | Finding |
| --- | ---: | ---: | --- |
| 5.25-inch drives (Shugart SA400 and the Berenice double-density drive) | about 25,000 | about 76,000 | **The launch's largest supply risk.** Shugart expected about 110,000 minifloppy drives sold in total from 1976 to the end of 1978 and could have sold about twice its output if production had kept up (Computerwoche, 1978). Logix's 1978 need alone equals nearly a quarter of that three-year total, on top of Shugart's historical customers. Shugart had shipped over a million SA400s by 1982 (Smithsonian), so 1979 is easier but Logix is still a very large customer. |
| Zilog Z80A | 22,000 | 64,000 | No constraint found. |
| Sony 12-inch colour display assemblies | about 10,500 | about 31,000 | Volume is small for Sony; whether Sony sold these assemblies to a computer maker in 1978 was not verified. |
| 9-inch monochrome display assemblies | about 11,500 | about 33,000 | Commodity part; no constraint found. |
| MPI printer mechanisms | about 6,000 | about 13,000 | Covered by the recorded MPI arrangement. |

The foundation has no supply agreement with Shugart. With foresight Adam knows the shortage; the plausible course is a multi-year supply agreement signed in 1977 in which Logix reserves capacity against advance payments and keeps the right to qualify a second source. Second sources that existed: Pertec, Micropolis and BASF in 1977–78, MPI and Tandon from 1978–79 (from memory, not sourced).

## 4. Cambridge factory

Wafer starts needed per 1,000 computers, from the cost model's die sizes and yields:

| | 1978 | 1979 |
| --- | ---: | ---: |
| 16 Kbit DRAM (32 per computer) | 240 | 217 |
| 4 Kbit SRAM (2 per computer) | 29 | 26 |
| Six custom logic chips | 115 | 90 |
| Total | 384 | 333 |

| | 1978 H2 | 1979 H1 | 1979 H2 |
| --- | ---: | ---: | ---: |
| Starts a month for Logix | 1,040 | 1,490 | 2,040 |
| Share of the 8,000-start line | 13% | 19% | 25% |
| of which logic | 310 | 450 | 550 |
| Recorded logic allocation | 500 | 500 | 500 |

Findings:

- The factory is not a constraint for Aurelia through 1979. Logix takes a quarter of the line at most; the rest is the outside memory business agreed on 9 December.
- The recorded logic allocation of 500 starts a month is exceeded in the second half of 1979, before counting the Apple II and S-100 cards, Berenice and controllers for other makers. About 800 starts a month are needed by then. The supply rules already allow moving an allocation after route and load checks; the 6,000 DRAM starts can give up 300.
- The line record lists probe and final-test stations for memory only. Five custom logic chips at about 60,000 a month by late 1979 need logic test stations as well. This is a gap in the record of `manufacturing_capability.aion_cambridge_nmos_line`.
- The four aligners are loaded to about 78% at 8,000 starts with ten lithography visits each (4 tools at 55 passes an hour, 75% availability, 624 hours a month).
- `event.aion_3um_repeatable` records 575,000 DRAMs a month; the cost model's own yields give about 800,000 from 6,000 starts. The lower figure is the safer acceptance threshold and Logix needs under 200,000 a month in 1979, so no change is proposed.

## 5. Investment and when Adam must lend

### AION Labs

| | 1975 | 1976 | 1977 | 1978 H1 | 1978 H2 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Plant and equipment | 6.0 | 7.0 | 14.0 | 2.0 | 1.0 |
| Operating cash result | −1.5 | −3.5 | −6.0 | −6.0 | +4.0 |
| Stock and customer credit | | | | −2.0 | −2.0 |
| Cash needed (USD million) | 7.5 | 10.5 | 20.0 | 10.0 | −1.0 |

Total to mid-1978: about USD 48 million, against USD 0.75 million of founding equity; the company funds itself from the second half of 1978. Plant total USD 30 million, the figure accepted on 9 December. Cross-checks: a factory cost on the order of USD 4 million around 1970 and fab cost doubled about every four years (Construction Physics), which gives about USD 16 million for an ordinary 1978 factory; Inmos was funded with GBP 50 million in 1978 for two factories and its development (Hansard). USD 30 million for four aligners, 8,000 starts a month and full test is at the upper end and I have kept it. The operating result is the outline of 9 December with the new Logix volume (about −6 in 1978 and +5 in 1979) before about USD 4 million a year of depreciation, which is not cash.

The recorded 1979 loan of USD 20 million (site works and pilot capacity for the next process) is separate and unchanged.

### Logix

| | 1975 | 1976 | 1977 | 1978 H1 | 1978 H2 | 1979 H1 | 1979 H2 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Development, organisation and launch, net of margin earned | −1.0 | −2.0 | −4.5 | −5.1 | +1.3 | +3.4 | +6.6 |
| Plant, tooling, Academy sites | | | −2.5 | −4.0 | −2.5 | −2.5 | −1.0 |
| Stock a quarter ahead (change) | | | | −6.9 | −7.7 | −7.2 | −14.6 |
| Cash needed (USD million) | 1.0 | 2.0 | 7.0 | 16.0 | 8.9 | 6.3 | 9.0 |
| Cumulative | 1.0 | 3.0 | 10.0 | 26.0 | 34.9 | 41.2 | 50.2 |

Founding equity covers USD 0.5 million of 1975. The second half of 1979 depends on the unreviewed 1980 forecast. Customer credit and supplier credit are taken as equal (dealers pay in 30 days, suppliers are paid in 30 days). The Gulfstream lease (USD 1.25 million a year, recorded to mid-1976) is not in this table.

Basis of the pre-launch expense, USD 12.6 million to June 1978 (bottom-up, my estimate): about 15 people in 1975, 40 in 1976, 90 in 1977 and 200 by the launch at about USD 25,000 a head loaded, plus prototypes, tooling design, approvals, pilot builds and about USD 2.5 million for the teaser, cinema and NCC campaign. The sales model assumes USD 6.5 million plus USD 1.7 million of 1978 H1 overhead, with no recorded basis. Basis of plant and equipment, USD 6.5 million before launch and USD 12.5 million by the end of 1979: assembly lines, test and burn-in equipment, enclosure and keyboard tooling, five Academy sites and engineering laboratories. The sales model assumes USD 18 million before launch and USD 27 million by the end of 1979, also without a recorded basis.

### AION Software

About USD 3.3 million of product development to June 1978 (25 developers in 1975 rising to 80; my estimate). The amounts of the CAP investment are still unrecorded, so this line is open.

### All companies against Adam's account

| USD million | 1975 | 1976 | 1977 | 1978 H1 | 1978 H2 | 1979 H1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AION Labs | 7.0 | 10.5 | 20.0 | 10.0 | | |
| Logix | 0.5 | 2.0 | 7.0 | 16.0 | 8.9 | 6.3 |
| AION Software | 0.5 | 0.8 | 1.2 | 0.8 | | |
| New lending | 8.0 | 13.3 | 28.2 | 26.8 | 8.9 | 6.3 |
| Recorded year-end account before this lending | 28.8 | 88.5 | 247.5 | | 524.3 | |
| Year-end account after cumulative lending | 20.8 | 67.2 | 198.0 | | 439.1 | |

About USD 85 million to the end of 1978 and USD 91 million to mid-1979. The recorded gains are large enough in every year; no new financing is needed. Two cautions:

- 1975 is the tight year. Adam starts with USD 12.7 million, pays USD 3.3 million of tax in June and must commit most of the pilot line in the first half, while the recorded first-half gain of USD 7.8 million needs capital in the market. The account stays positive (about USD 11 million at mid-year) but the gain is then earned on about USD 9 million on average.
- Tax on 1975–78 gains is still missing from the ledger (about USD 6 million, 18 million, 48 million and 83 million, paid each following June). The account stays positive after tax and lending in every year.

## 6. Sources

- Shugart minifloppy volume and shortage: https://www.computerwoche.de/article/2870863/shugart-kommt-mit-der-produktion-nicht-nach.html
- Over a million SA400 drives by 1982: https://www.si.edu/object/linc-computer:nmah_334322
- SA400 introduction and OEM price: https://en.wikipedia.org/wiki/Shugart_Associates
- Early-1970s fab cost and doubling: https://semiwiki.com/forum/goto/post?id=69959 (reproducing Construction Physics, "How to Build a $20 Billion Semiconductor Fab")
- Inmos funding: https://api.parliament.uk/historic-hansard/commons/1980/mar/12/national-enterprise-board ; https://en.wikipedia.org/wiki/Inmos

## 7. Not verified

- Shugart's output by year; only the cumulative figure to 1978 and the 1982 total were found.
- Prices of projection aligners, furnaces, implanters and test systems in 1975–78; the plant total is a top-down estimate.
- Lease rates, floor area and equipment cost of a 1978 San Jose assembly plant.
- Whether Sony supplied Trinitron display assemblies to other manufacturers in 1978.
- Salaries and staff numbers at Logix, AION Labs and AION Software; all are my estimates.
- CAP's size and the price of a controlling stake in 1975.

## 8. Author decisions of 10 December 2026 and their effect

1. **Lending schedule accepted.** The loans are proposed as transactions in the finance step, after re-costing.
2. **Shugart.** No agreement and no assumption is recorded; drive supply is taken as given.
3. **Cambridge line.** Proposal `change.cambridge_logic_test_and_allocation` adds two programmable logic test systems and raises the logic allocation to 800 starts a month from January 1979 (DRAM 5,700). No cost figure changes.
4. **Logix pre-launch figures applied to the sales model.** `prelaunch_expense_usd` 6.5 → 11.3 million (13.0 million to June 1978 with the model's first-half overhead) and `prelaunch_capital_usd` 18 → 4.5 million (6.5 million before launch with the first-half addition). Modelled Logix earnings become USD −11.3 million at the end of 1978, −1.2 million at the end of 1979 and +8.9 million at mid-1980; break-even moves to the first half of 1980. The money reaches Adam's ledger through the loan transactions of point 1.
5. **Launch stock of about 3,500.** The plant builds 3,500 systems from March to June 1978 (600 sold, 2,900 in stock) and reaches the quarter-ahead stock by the end of the year.

Revised build plan and Logix cash need:

| | 1978 H1 | 1978 H2 |
| --- | ---: | ---: |
| Built | 3,500 | 18,500 (about 3,080 a month) |
| Stock at end | 2,900 | 11,000 |
| Stock financed (USD million, change) | 3.8 | 10.8 |
| Logix cash needed (USD million) | 12.9 | 12.0 |
| New lending, all companies (USD million) | 23.7 | 12.0 |

Totals are unchanged: about USD 85 million to the end of 1978 and USD 91 million to mid-1979. Direct staff in the second half of 1978 rises to about 115 including peripherals.

6. **Keyboard and Monitor I leave the product list.** Proposal `change.keyboard_monitor_offerings_removed`; see the sales evidence.
