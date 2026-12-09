# Aurelia launch (June 1978), steps 1–4: rationale

Prepared 9 December 2026. Supporting evidence only; it authorizes nothing.

Proposals, in file order:

1. `change.funding_later_money_as_loans`
2. `change.labs_contributions_as_loans` (needs 1)
3. `change.aurelia_memory_supply_without_sales`
4. `change.computerland_margin`
5. `change.aurelia_video_two_chips`
6. `change.aurelia_named_parts`
7. `change.aurelia_hardware_prerequisites` (needs 5)

## Author decisions (9 December 2026)

- A cluster of dated events is one launch; AION chip releases are prerequisites of the launch they feed.
- Adam's money to a company after its founding capital is an interest-free loan, repaid to him alone. Dividends are separate and go to all shareholders. The jet payments and the 1979–89 AION Labs contributions are loans.
- Company statements live in the calculation layer; the foundation holds only real Adam-to-company money.
- Peripheral catalogue: re-assess the 200 existing items and apply a 60% threshold; additional devices by quota.
- Baselines are temporary calculation files.
- Trading gains: estimate needs first, decide financing afterwards.
- Future technology covers chip design as well as masks. After Corinna the companies build their own design software; a period mask writer is a separate problem.
- The foundation carries no sales data.
- Software leaves the "twice manufacturing cost" price cap.
- Video controller: two chips (option B).
- Dealer fee: propose a rate adequate to the period.

## Revision after author feedback (9 December 2026, evening)

Proposals 1, 2, 4 and 5 are authorized. Proposals 3 and 7 were revised before authorization; their hashes changed.

Author feedback: no sales assumptions in the foundation, no bill-of-materials detail in an assumption, and the event `event.aion_aurelia_memory_supply` does not describe a meaningful occurrence.

Assessment of the event: it recorded an internal review on 15 May 1978 at which AION and Logix "accepted" memory in the boards and a reserved stock of 344,000 DRAMs. The stock figure was one month of the removed 10,000-computer case. The board tests are engineering work, not a dated story event. The real memory milestone is the sustained-output acceptance of 31 March 1978, which stays.

Where each statement of the old assumption went:

| Old statement | Now |
| --- | --- |
| Adam funds equipment and staff; early revenue does not set the pace | Rule 2 keeps the principle. Amounts become loan transactions in the finance step. |
| Compact 4116 die | Already in the DRAM development process. |
| Memory offered to outside customers | Rule 1. |
| 10,000 and 20,000 computers a month; 30% card attachment; derived chip totals | Removed. Volumes are estimated in the calculation layer. |
| 32 DRAMs and two SRAMs per computer | Removed. The device compositions hold it. |
| 100,000 DRAMs a month for outside customers | Removed; it is a sales estimate. |
| One month of launch stock (344,000 DRAMs) | Removed with the event. |
| 8,000 wafer starts and their split | Already in step 4 of `process.aion_yield_engineering`. |
| 575,000 DRAMs a month at the March acceptance | Already in `event.aion_3um_repeatable`. |
| Shared factory; allocations move only after checks | Rule 3. |
| Demonstrated output, not forecasts | Rule 4. |
| Stock for Logix held apart | Rule 5. |
| Recruitment conveys no trade secrets | Rule 6. |
| Research must not consume committed output | Rule 7. |

Proposal 7 now also removes the event, ends `process.aion_yield_engineering` at the March acceptance (its April–May stock step, its May milestone and its board-qualification outcome go), points the launch at the March acceptance, adds the memory board tests to hardware development, and rewords one acceptance criterion of the Cambridge line. The discussions `change.closeout_capacity_model` and `change.closeout_aurelia_ram_first_use` no longer name the event.

Still sized for the removed case and to be proposed again after the sales estimate: 8,000 wafer starts a month and 575,000 DRAMs a month. `data_calculation` documents and the dram16 cost route still cite 344,000 internal and 100,000 external chips a month as a reference demand.

Checks repeated on commit 07810fa for the three proposals still pending (3, 6 and 7; 4 and 5 were authorized meanwhile): JSON Schema after each step 0 errors; server approval code in order, alone and together accepted (7 now stands alone because 5 is approved).

## Schema change (outside Changes confirm)

`schemas/financial_transaction.schema.json` gains three posting accounts: `asset.loan_to.logix`, `asset.loan_to.aion_software`, `income.dividends`. `asset.loan_to.aion_labs` already existed. `code/adam-ledger.js` gains chart labels for the two loan accounts, and `docs/data_model/FOUNDATION_SPECIFICATION.md` was regenerated. The schema version stays 0.22.0 because the change only adds permitted values; say if you want it raised.

## Ledger effect of the loan proposals

No amount, date or liquid balance changes. After both proposals the lifetime account totals are: Logix equity 500,000.00; loan to Logix 2,083,333.33; AION Labs equity 750,000.00; loan to AION Labs 750,000,000.00.

Consequences to handle in the finance step:

- The capital page values a shareholding at valuation × stake and a loan at face value. With USD 750 million shown as a loan, the AION Labs valuation should be read as the value of the equity after that debt. The valuation series does not do this yet.
- `tools/generate-equity-valuations.js` anchors Logix at USD 0.708 million paid in at the end of 1974 (founding capital plus the first jet payment). With the jet as a loan, paid-in equity is USD 0.5 million. Not changed yet.
- No jet transaction exists after the first half of 1976.

## Video controller: one chip or two

Repository cost model (`code/manufacturing-cost-model.js`): 75 mm wafers, processed wafer USD 230, wafer completion 0.9, grade fraction 0.9, package yield 0.93, Poisson die yield. Gross die use the model's own formula. Die areas of the pair (29 and 28 mm²) are my estimates: the 52 mm² single die divided at the pixel hand-over, plus about 4% of transistors for the interface and a second pad ring. Package and test taken as USD 4.00 for the single chip and USD 3.50 for each of the pair.

| Defect density | Single chip (52 mm²) | Pair (29 + 28 mm²) | Chip sets per 100 wafer starts |
| --- | --- | --- | --- |
| 1.8 /cm² (model's June 1978 value) | yield 39%, USD 17.06 | yields 59% and 60%, USD 16.05 | 1,802 against 2,697 |
| 4.0 /cm² (pessimistic case, mine) | yield 12%, USD 44.37 | yields 31% and 33%, USD 23.69 | 574 against 1,423 |

So the pair costs about 6% less at the assumed yield and about half as much if yields are poor, before one extra socket and a little board area. It also uses a third less wafer capacity. For comparison, the Intel 8086 of 1978 had 29,000 transistors on 33 mm² at 3 µm (https://en.wikipedia.org/wiki/Transistor_count); each chip of the pair stays below that.

Logic wafer starts needed per month at about 3,300 computers a month (the present 1978 estimate plus 5%), for all seven chips: about 280 at 1.8 defects/cm² and about 495 at 4.0. The plan reserves 500. Areas assumed for chips without a recorded estimate: FlexiBUS controllers 20 mm², monitor chips 10 mm².

The controller's legacy `technical_definition` block still describes the single chip. The guides say legacy blocks are not edited outside a reviewed migration, so it is left as stored.

## Parts named

| Part | Fact checked | Source |
| --- | --- | --- |
| Western Digital FD1771 | Listed as a new single-chip floppy formatter/controller in October 1976; single density. | https://en.wikipedia.org/wiki/Western_Digital_FD1771 |
| Intel 8048 family | First Intel microcontrollers, released 1976 (8048, 8035, 8748). | https://en.wikipedia.org/wiki/Intel_MCS-48 |
| Zilog Z80 / Z80A | Samples March 1976, on the market July 1976; the 4 MHz Z80A is in Zilog's 1977 manual. | https://en.wikipedia.org/wiki/Zilog_Z80 ; https://www.cpcwiki.eu/imgs/1/1b/Z80_CPU_Technical_Manual_1977.pdf |
| Shugart SA400 | Introduced September 1976 at USD 390 to manufacturers. | https://en.wikipedia.org/wiki/Shugart_Associates |
| Ball TV-90 | Service manual for the TV-50/90/120 data display monitors dated November 1977. | bitsavers, 5-017-1035_Ball_TV-50_90_120_Nov77.pdf |
| Mostek MK4116 | 16K generation 1976–77. | https://www.computerhistory.org/revolution/memory-storage/8/368 |

## Timeline check

Fixed existing dates: pilot line accepted 15 December 1975; mask-ROM route released 30 September 1976; DRAM released 30 September 1977; sustained output accepted 31 March 1978 (median wafer cycle at most 35 days, assembly and final test at most 14 days); memory supply accepted 15 May 1978; launch 5 June 1978.

My first draft started chip design in January 1977 and released the chip set in March 1978. That left no time to build launch stock, so the proposal moves the work earlier:

| Step | Date | Margin |
| --- | --- | --- |
| Chip design starts | July 1976 | After the Z80 appears and after Adam's graduation (17 June 1976). |
| First silicon, simpler chips | December 1976 | Five months for three small designs and one seven-week lot. |
| First silicon, two video chips | April 1977 | Three further months of design, one lot. |
| Second revisions on prototype boards | by September 1977 | Two more lots possible before the freeze. |
| Design freeze | 30 September 1977 | Same day as the DRAM release. |
| Chip set released | 16 December 1977 | Eleven weeks: three overlapping qualification lots. |
| Production starts | 1 March 1978 | Ten weeks of chip production before it. |
| Launch | 5 June 1978 | Three months of production for launch stock. |

Comparison with history, from memory and not sourced: the Z80 took about 14 months from start to samples with a team of about a dozen; Atari's three custom chips for the 400/800 took about two years. Seventeen months here is plausible only because design automation from the future removes most of the manual layout and checking time.

Weak points:

- **One designer.** Only Adam can use the facility. He designs the ROM, SRAM and DRAM in 1975–76 while at Harvard, then seven logic chips in 1976–77. This is the tightest resource in the plan. The retry rule covers failed attempts, not a shortage of hours.
- **Team sizes are not recorded.** My working figures, unverified: about 12 Logix hardware engineers in 1975 rising to about 40 in 1977, and about 120 plant staff at 3,000–4,000 computers a month.
- **Tooling.** Five months from freeze to production is short for moulded enclosures.
- **Tim Paterson** is recorded as recruited on 15 July 1977. Historically he was a student at the University of Washington until June 1978 (https://en.wikipedia.org/wiki/Tim_Paterson). He cannot be the hardware designer, and his 5% of Logix in October 1978 goes to a 22-year-old new graduate.

## Hardware engineering lead: candidates

- **Wendell Sander (recommended).** Thirteen years at Fairchild R&D as a department head working on early semiconductor memory; joined Apple in 1977 as employee 16 and designed the Apple III (https://www.ece.iastate.edu/files/2019/10/Wendell-Sander.pdf). He suits a machine built around custom chips and DRAM. Effect on history: Apple loses the Apple III's designer.
- **Lee Felsenstein.** Designed the VDM-1 video board (1975) and the Sol-20, as a consultant to Processor Technology from 1975 (https://en.wikipedia.org/wiki/Lee_Felsenstein). Effect: no Sol-20; the VDM-1 and the Pennywhistle modem are in the peripheral catalogue, so he could only join after them.
- **Unnamed role**, as with the Logix chief financial officer.

## Dealer margin

Found: ComputerLand had 24 stores in 1977 and 147 in 1980, and its franchisees paid an 8% fee and bought most products from ComputerLand at cost (https://en.wikipedia.org/wiki/ComputerLand ; https://www.encyclopedia.com/books/politics-and-business-magazines/computerland-corp). A 1980 Datapro report says many dealers discounted the Apple II by up to about 15% (bitsavers, datapro M09-100-10_8006), so dealer margins were well above 15%.

Not found: any 1978 dealer discount schedule. The 25% and 35% rates are a judgement.

Effect on prices, to be calculated in the costing step. With margin m on retail, break-even is cost + m × retail, so the halfway rule gives retail = (competition + cost) / (2 − m). For the Aurelia Monochrome system (cost USD 871.39, comparison USD 3,550) the cap of twice cost still binds: retail USD 1,742.78, dealer USD 435.70, Logix contribution USD 435.69 a unit instead of USD 697.11.

## Peripheral catalogue

In `aurelia-vendor-variants/assessment.json`, 177 of 201 products have a probability. 46 have a midpoint of 70 or more, the same 46 have 60 or more, and 111 have 55 or more: no product lies between 60 and 70. The re-assessment, not the threshold, will decide the result. It is done in the market-reaction step.

## Calculation layer: found and pending

- `npm run validate:calculation` already fails on the unchanged repository: no estimate for `product.corinna_light`, stale RAM scenario sources and stale pricing fingerprints.
- The cost assumptions have no entry for `base_part.aurelia_scanout_chip`. It is added, and costs regenerated, after proposal 5 is authorized.
- The pricing rule (dealer margin on retail, software outside the cap) changes in the costing step.
- Software priced under the cap at about USD 29 (Abacus) and USD 36 (AION C) recovers no development cost.
- The memory plan is sized for 10,000 computers a month; the present sales estimate is 19,696 computers in 1978 and 58,549 in 1979.
- Adam's recorded pre-launch funding is USD 2.58 million to Logix and USD 0.75 million to AION Labs. The sales model assumes USD 24.5 million of pre-launch spending at Logix alone. The CAP purchase has no amount.

## Not verified

- An MPI "MP-40" mechanism in 1977, the Sony KV-1204's date and Sony's willingness to supply display assemblies.
- Suppliers and prices of the power supply, key switches and enclosures.
- Transistor counts, die areas and package choices of the two video chips.
- The defect densities, which are the repository's assumption and my pessimistic case, not measured 1978 values.
- Team sizes, tooling lead times and safety-approval times.

## Validation

Run on 9 December 2026 against commit 44701ff:

- JSON Schema (Python jsonschema, Draft 2020-12) for all sixteen datasets, at the baseline and after each proposal applied in file order: 0 errors.
- The server's own approval code (`transact` in `server/model.js`) in memory: each proposal approved in file order, each alone from the baseline, and all together. All accepted; proposals 2 and 7 are refused alone until their prerequisite is approved, as intended. This covers exact before-snapshots, dependencies and the reference, ownership, date and parameter checks.
- `tools/validate-model.js` and `tools/validate-catalogue.js` on a copy with all seven proposals applied: passed (1,677 records). `tools/validate-documentation.js`: passed.
- Ledger: every transaction balances; account totals as above.

Limit: packages cannot be installed in the preparation environment. The repository tools were run with a local stand-in for the `ajv` library that accepts every schema, so their schema step was replaced by the Python check; their other checks ran as written. The browser tests and `node --test` suites were not run.
