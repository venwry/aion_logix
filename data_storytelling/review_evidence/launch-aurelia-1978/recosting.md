# Aurelia launch, step 6: sourced part costs, AION chip costs and software prices

Prepared 9 December 2026 after author instructions on bought-in parts, chip costs and software prices. Calculation layer only, plus one proposal (`change.aurelia_hardware_lead_sander`). It supersedes the figures in `first-pass-costing.md`.

## Bought-in parts: equivalents

Rule applied where no quotation exists: take a sourced price of the part or of an equivalent finished product; a bought-in assembly is taken at about 45% of an equivalent's retail price.

| Part | Was | Now | Basis |
| --- | ---: | ---: | --- |
| Shugart SA400 (computer and FlexiDisk) | 180 | 260 | USD 390 to manufacturers at introduction, September 1976 (https://en.wikipedia.org/wiki/Shugart_Associates). Two thirds of that for two years of learning and volume. Shugart expected about 110,000 minifloppy drives sold in total by the end of 1978 (https://www.computerwoche.de/article/2870863/shugart-kommt-mit-der-produktion-nicht-nach.html), so Logix at about 20,000 drives in 1978 would be one of its largest customers. |
| Sony 12-inch colour display parts | 135 | 170 | Sony 12-inch Trinitron sets at USD 300–320 on introduction in 1970 (radiomuseum.org, KV-1200U and KV-1210U); taken at about USD 380 in 1978; 45%. |
| 40-column printer mechanism | 160 | 110 | SWTPC PR-40, a complete 40-column printer kit, USD 250 in 1976 (https://deramp.com/swtpc.com/PR_40/PR_40_Index.htm); 45%. |
| Z80A | 16 | 16 | Kept. Cross-check: the 8080A sold below USD 10 in early 1978 (Kilobaud, April 1978). |
| Floppy controller set; keyboard controller | 32; 9 | 32; 9 | Estimates from the first pass; still no quotation. |

Not found: prices for the Ball display, key switches, power supply and enclosures. Their allowances are unchanged.

Supply risk noted: with Shugart's whole output so small, Logix's demand in 1979 (about 58,000 computers plus external drives) needs a supply agreement or a second drive source. This belongs to step 8.

## AION chip costs

Three assumptions were challenged.

1. **Factory loading.** The wafer cost assumed the line full at 8,000 starts a month, which only the retired 10,000-computer case supported. For 1978 it is now costed at about half loading. Working, all estimated: fixed factory cost about USD 13 million a year (about 450 staff, depreciation of about USD 30 million of plant over seven years, utilities and maintenance) plus about USD 40 of materials per wafer start. That gives about USD 175 a start at full load and about USD 310 at half load. Memory routes: 210 → 310. Logic: 230 → 330. From 1979 the earlier values stand, which assumes outside memory sales fill the line.
2. **Logic yield.** The logic route used 1.8 defects per cm² while the DRAM on the same line is recorded at 60% electrical yield on 14.2 mm², which implies 3.6. Logic now uses 3.6 in 1978, 2.8 in 1979, 2.0 in 1980 and the earlier 1.35 from 1981.
3. **AION margin.** Markup on manufacturing cost 15% → 25%, taken as about 15% for development and administration outside the factory and 10% profit. This applies to all years and all AION chips.

Resulting June 1978 costs (manufacturing; price to Logix):

| Chip | Yield | Cost | To Logix |
| --- | ---: | ---: | ---: |
| 16 Kbit DRAM | 60% | 3.01 | 3.76 |
| 4 Kbit SRAM | 50% | 5.22 | 6.52 |
| Display controller | 35% | 14.05 | 17.56 |
| Scan-out chip | 36% | 13.29 | 16.61 |
| System controller | 34% | 13.76 | 17.20 |
| FlexiBUS host controller | 52% | 5.24 | 6.55 |
| FlexiBUS device controller | 60% | 3.75 | 4.68 |

For comparison the repository's market series puts a bought 16 Kbit DRAM at USD 28.80 in June 1978 (80% of a USD 36 hobbyist advertisement). Large buyers paid far less, but AION's memory at USD 3.76 remains the largest single cost advantage of the Aurelia: 32 chips cost about USD 120.

Open for step 8: the plant is sized for 575,000 DRAMs a month, while Logix needs about 105,000 a month in 1978. Whether outside customers take the rest, and at what price, decides both the wafer cost and how soon AION Labs can repay Adam.

## Software prices

Packaged software is priced at 40% of its comparison basket instead of the midpoint. Development is not in the unit cost; volume repays it over time.

| Product | Basket | Retail | Dealer (35%) | Media and manuals | Left for development |
| --- | ---: | ---: | ---: | ---: | ---: |
| Abacus 1.x | 150 | 60.00 | 21.00 | 14.67 | 24.33 |
| AION C IDE | 200 | 80.00 | 28.00 | 18.17 | 33.83 |
| Business Tools | 300 | 120.00 | 42.00 | 34.79 | 43.21 |
| Developer Package SDK | 100 | 40.00 | 14.00 | 21.67 | 4.33 |

## Result at 15 June 1978

| Offering | Cost | Dealer | Basket | Retail | Contribution | Note |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Aurelia Monochrome system | 1,066.83 | 533.42 | 3,550 | 2,133.66 | 533.41 | cap |
| Aurelia Color system | 1,169.85 | 584.92 | 3,950 | 2,339.70 | 584.93 | cap |
| Small-business accounting bundle | 1,453.12 | 726.56 | 5,125 | 2,906.24 | 726.56 | cap |
| FlexiDisk | 389.71 | 140.67 | 595 | 562.69 | 32.31 | |
| FlexiPrint40 | 224.91 | 112.46 | 900 | 449.82 | 112.45 | cap |
| Color Monitor I | 271.69 | 131.67 | 650 | 526.68 | 123.32 | |
| Monochrome Monitor I | 168.66 | 59.81 | 250 | 239.23 | 10.76 | |
| FlexiBUS keyboard | 115.43 | 38.48 | 150 | 153.91 | 0.00 | floor |

Monochrome system cost by group: bought-in parts 692.01; AION chips 175.34 plus 43.84 margin; assembly, test, overhead and loss 107.64; licences 25.00; first-year support 23.00.

Baseline sales: 19,696 computers in 1978 (unchanged) and 58,146 in 1979 (58,549 before). Modelled cumulative Logix earnings reach zero in the first half of 1979.

## Weak products

- **FlexiBUS keyboard (separate sale):** at the floor, no contribution; its cost of USD 115 is high against a USD 150 basket. 104 keys with a microcontroller and a custom bus chip is a rich design for 1978.
- **Monochrome Monitor I (separate sale):** USD 11 contribution.
- **FlexiDisk:** USD 32 contribution; it carries a drive mechanism, a floppy controller, a microcontroller, a bus chip and its own power supply.
- **Developer Package SDK:** USD 4 contribution.

## Validation

`node tools/validate-calculation.js` passed with the local stand-in for the schema library; all calculation files checked against their schemas with Python jsonschema, 0 errors. `node --test tests/calculation/*.test.js`: 23 pass, 1 fails (six November 1984 offerings without a comparison basket, as before). Three tests pinned to the former wafer cost and 15% markup were updated to the new inputs. Proposal `change.aurelia_hardware_lead_sander`: schema 0 errors; accepted by the server approval code. Browser tests not run.
