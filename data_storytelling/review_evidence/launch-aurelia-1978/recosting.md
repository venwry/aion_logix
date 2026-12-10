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

## Addendum: AION memory cost against market prices, and fab loading (9 December 2026)

Author guidance: Logix's own peripherals exist to make the first computers usable and may earn little; other makers are expected to take them over, printers first. Spare fab capacity is accepted as preparation for 1979–80. 50–70% of FlexiBUS-compatible peripherals are assumed to use AION controllers and ROMs. The fixed factory cost estimate stands.

### 16 Kbit DRAM, USD per chip

| Year | AION cost | Price to Logix | Industry average | US single-chip advertisement |
| --- | ---: | ---: | ---: | ---: |
| 1978 | 3.01–3.12 | 3.76–3.90 | 5.89 | 36 (April) |
| 1979 | 2.27–2.41 | 2.84–3.02 | 3.74 | no observation |
| 1980 | 2.40–2.50 | 2.99–3.12 | 2.37 | 9.95 (January, 250 ns) |
| 1981 | 1.84–1.91 | 2.30–2.39 | 2.38 | 5.25 (April, 150 ns) |
| 1982 | 1.97 | 2.46 | not found | 1.95–2.95 |

Sources. Industry average: DRAM bits per packaged dollar of 2,780 (1978), 4,380 (1979), 6,900 (1980) and 6,880 (1981), from https://www.singularity.com/charts/page58.html, converted to 16,384 bits; it averages all DRAM generations, so it is an indication, not a 16 Kbit price. Advertisements: Jameco and JDR prices transcribed at https://stardot.org.uk/forums/viewtopic.php?t=12982, and the April 1978 BYTE figure already used by the cost model.

Reading: AION's 16 Kbit chip costs about half the industry average in 1978 and about 60% in 1979; by 1980 the industry average has fallen to AION's cost, and by 1982 single chips are advertised below it. The modelled AION cost stops improving after 1981, which needs review when the later launches are costed. The model's first 64 Kbit DRAM costs USD 16.84 in December 1979 against an industry average of about USD 15 per 64 Kbit of memory; its advantage appears from 1981 (cost about USD 9–10 against a USD 49.95 advertisement in April 1981).

### Logix's own demand against the installed line

Counted from the baseline sales estimate and the compositions (US, all Logix offerings):

| Year | 16 Kbit DRAMs | 64 Kbit DRAMs | Share of the 6.9 million a year the line is accepted for |
| --- | ---: | ---: | --- |
| 1978 (seven months) | 630,272 | 0 | about 16% of the monthly rate |
| 1979 | 1,761,984 | 44,584 | about 26% |
| 1980 | 1,622,824 | 322,864 | about 40%, counting a 64 Kbit chip as 3.5 smaller ones (my factor) |
| 1981 | 4,675,488 | 3,900,920 | far above 100% |

So the line is about two years ahead of Logix's own need and is fully needed in 1981. In 1978–80 its cost per wafer depends on outside memory sales. Custom controller chips do not fill it: at 60% of third-party FlexiBUS peripherals they amount to tens of thousands of small chips a year, a few hundred wafers.

## Addendum 2: outside sales fill the line; process roadmap against the leaders (9 December 2026)

Author decision: capacity beyond Logix's need in 1978–79 is sold as memory and FlexiBUS controllers to improve AION Labs' finances; market share is not a constraint. AION Labs must keep lowering cost and prepare more advanced lithography in line with the leading companies.

### Calculation change

The 1978 wafer cost returns to the fully loaded values (USD 210 memory, USD 230 logic). The logic defect density of 3.6 per cm² and the 25% margin stay. June 1978 prices to Logix: DRAM 2.82; SRAM 4.69; display controller 13.66; scan-out chip 13.00; system controller 13.21; FlexiBUS host 5.13; FlexiBUS device 3.75. Aurelia Monochrome system: cost 1,017.42, retail 2,034.84, contribution 508.71. Color system: cost 1,119.57, retail 2,239.14.

### AION Labs 1978–79, outline only (USD million; every input an estimate)

| | 1978 | 1979 |
| --- | ---: | ---: |
| Chips sold to Logix at transfer price | 3.2 | 10.2 |
| Outside DRAM sales | 17.5 (3.5 million at 5.00) | 27.2 (8.5 million at 3.20) |
| Factory cost at 8,000 starts a month | −20.2 | −20.2 |
| Packaging and test | −3.6 | −7.8 |
| Development and administration outside the factory | −4.0 | −6.0 |
| Result | about −7 | about +3 |

Basis: outside prices 15% under the converted industry average; 1979 output of 10.7 million DRAMs from 6,000 starts a month at the model's 65% yield; 1978 outside volume limited by customer qualification and the ramp. Each further million chips sold in 1978 adds about USD 4.3 million, so 1978 breaks even at about 5.1 million outside chips. Outside controller sales are below USD 0.1 million in 1979. The company statement in the finance step replaces this outline.

Reading: outside sales carry the factory but do not make it rich, because prices fall by about a third a year while the 3 µm, 75 mm line's cost falls slowly. Cost reduction decides whether AION Labs can repay Adam before the 64 Kbit generation.

### Roadmap against the leaders

| Step | Leaders | AION as recorded | Gap |
| --- | --- | --- | --- |
| 3 µm NMOS | Intel 1977 | pilot December 1975; DRAM released September 1977 | level |
| Reduction steppers | GCA 10:1 stepper on sale 1978 | ordered January 1979, accepted September 1979 | about one year |
| 2 µm | Intel HMOS-II 1979 | 2.75 µm June 1980; 2.0 µm pilot September 1981, release June 1982 | about three years |
| 1.5 µm | Intel HMOS-III 1982; NEC 1981 | pilot March 1983, release September 1983 | about one year |
| 100 mm wafers | introduced 1976 | never; 75 mm for every NMOS process to 1983 | not adopted |
| 125 mm wafers | introduced 1981 | never | not adopted |
| 150 mm wafers | introduced 1983 | CMOS engineering line December 1984 | about one to two years |

Sources: https://en.wikichip.org/wiki/intel/process ; https://www.righto.com/2020/06/die-shrink-how-intel-scaled-down-8086.html ; https://en.wikipedia.org/wiki/1.5_%CE%BCm_process ; https://en.wikichip.org/wiki/wafer_size ; https://www.shmj.or.jp/english/pdf/em/exhibi2443E.pdf . Introduction years are first use by a leader, not the year most factories converted.

The largest gaps are wafer size and the 2 µm step. A 100 mm wafer has 1.78 times the area of a 75 mm wafer; if processing it costs about 30% more (my estimate), the cost per chip falls by about a quarter before any shrink.

Recommended target, for decision: 100 mm wafers on the stepper line in 1980; 2.0 µm released by the end of 1980 with 2.75 µm kept only as its pilot stage; 1.5 µm released by the end of 1982; 125 mm with the 1.5 µm process. These dates belong to the Berenice and Corinna launch reviews; the 1978 part is the decision to order steppers and 100 mm equipment from memory income.

## Addendum 3: feasibility check of the recommended roadmap targets (9 December 2026)

The author asked for a feasibility check before accepting the targets of addendum 2. Result: three of the four targets do not hold and are withdrawn.

| Target | Verdict | Reason |
| --- | --- | --- |
| 100 mm wafers on the stepper line in 1980 | Not feasible as stated | A published specification of the GCA DSW 4800, the stepper on sale from 1978, gives a maximum wafer of 3 inches and a 10 mm field (https://terpconnect.umd.edu/~browns/stepspec.html). GCA's 5:1 model with 100 mm and 150 mm chucks dates from 1983 (https://www.shmj.or.jp/english/pdf/em/exhibi2446E.pdf ; Cornell GCA 6300 manual). 100 mm is feasible in 1980–81 on projection aligners instead: they handled 4-inch wafers at about 50 an hour (https://www.chiphistory.org/154-perkin-elmer-micralign-projection-mask-alignment-system) and resolved about 2–2.5 µm (https://en.wikipedia.org/wiki/Micralign). |
| 2.0 µm released by the end of 1980 | Not credible | Only Intel had 2 µm in 1979. AION's own steppers are accepted in September 1979, and its record needs six months from pilot to release for the smaller step to 2.75 µm. A new node with new lithography in fifteen months is not plausible. End of 1981 is the earliest defensible date, six months before the recorded June 1982. |
| 1.5 µm released by the end of 1982 | Not credible | NEC reached it in 1981 and Intel in 1982 with far larger organisations; the 5:1 steppers suited to it arrived in 1981 (Nikon) and 1983 (GCA). The recorded September 1983 is already within about a year of the leaders. |
| 125 mm with the 1.5 µm process | Not advisable | A new wafer size and a new node together double the risk. The recorded 150 mm CMOS line of 1984–85 is the better next wafer step. |

Benchmark for pace: Inmos was founded in July 1978 with GBP 50 million, sold its first product in December 1980 and opened its Newport factory in 1983 (https://en.wikipedia.org/wiki/Inmos ; https://petritzfoundation.org/?p=103). AION's recorded pace (founded November 1974, pilot line December 1975, DRAM released September 1977) is already faster than that.

From memory, not sourced: first-generation steppers exposed roughly 10–20 small wafers an hour; 2 µm production also needs thinner gate oxide, dry etching and positive resist; DRAM makers ran the 64 Kbit generation at about 2.5–3 µm in 1980–82.

Revised recommendation:

1. Keep the recorded node dates (2.75 µm June 1980, 2.0 µm June 1982, 1.5 µm September 1983). Optionally bring 2.0 µm forward to the end of 1981 at added risk.
2. Add one thing the record lacks: a 100 mm line on projection aligners for volume memory, ordered in 1979 and in production during 1981. It is in practice a second tool set, 12–18 months from order.
3. Use the first steppers for the critical layers of new designs on 75 mm wafers, as recorded.
4. Leave 125 mm out; the recorded 150 mm line follows in 1984–85.

Cost effect of 100 mm, estimated only: about a quarter less per chip.

## Addendum 4: step 9, re-costing at the settled volume (10 December 2026)

Volume now settled: 22,000 computers built in 1978 and about 63,600 in 1979 (`capacity-and-investment.md`).

**Result: the June 1978 unit costs stand.** Aurelia Monochrome 1,017.42 and Color 1,119.57. Reasons:

- Bought-in part prices were set in step 6 as quantity prices for a production programme, and tooling is counted as investment, not unit cost.
- AION chips are priced at the fully loaded line cost plus 25%. In 1978 the line is in fact about half loaded (about 1,040 starts a month for Logix and about 2,900 for outside memory, of 8,000). The unabsorbed factory cost is AION Labs' 1978 loss, already in the lending schedule; it is not charged to Logix.
- Plant overhead in the unit cost is 20% of labour (about USD 15 a system). The plant's real fixed cost is carried by the sales model's fixed operating budget (USD 3 million in 1978, 6 million in 1979), so it is not missing.

**Two weaknesses found, for decision:**

1. *List prices rise every half-year.* The price rule is "twice cost", and cost follows consumer-price inflation (17.6% from June 1978 to December 1979). Monochrome goes 2,035 → 2,062 → 2,112 → 2,189 → 2,223 by December 1980 while its comparison basket falls 3,550 → 3,110 → 2,730. An ageing computer whose list price rises twice a year is not plausible; Apple and Tandy list prices in these years were flat or falling (from memory, not sourced).
2. *No effect of volume after launch.* Labour hours per system are fixed for the product's life and bought-in parts only follow their own slow real decline. Building 86,000 systems in eighteen months should bring experience in assembly and test, and quantity breaks on parts.

Recommended rules (estimates):

- Price hold: a product's list price never rises above its launch price; the model's price applies only when it is lower.
- Experience: assembly and test hours fall 10% for each doubling of cumulative Logix output beyond the first 11,000 systems, to a floor of 70% of the launch hours; bought-in parts for Logix products cost 5% less from 1979.

Effect on Aurelia Monochrome at December 1979 (approximate, hand calculation):

| | Cost | List price | Logix margin per system |
| --- | ---: | ---: | ---: |
| Model today | 1,094 | 2,189 | 547 |
| Price hold only | 1,094 | 2,035 | 432 |
| Price hold and experience | about 1,030 | 2,035 | about 496 |

On the 1979 baseline, price hold alone lowers Logix's margin by roughly USD 4.6 million; with experience the net is roughly USD 1.5 million. Not applied; awaiting decision.

Also corrected in the cost assumptions (wording only): the policy text still said the AION transfer price was cost times 1.15, and the DRAM route still named a retired reference demand.

## Addendum 5: test without the twice-cost cap on computers and bundles (10 December 2026)

Requested by the author. Run on a scratch copy with `cap_exempt_kinds` extended to computers and bundles; nothing was saved to the calculation files. Without the cap the price is the model's midpoint rule, (comparison basket + cost) / 1.75.

| Aurelia Monochrome | Cost | Basket | With cap: price, margin | Without cap: price, margin |
| --- | ---: | ---: | ---: | ---: |
| June 1978 | 1,017 | 3,550 | 2,035, 509 | 2,610, 940 |
| December 1978 | 1,031 | 3,550 | 2,062, 516 | 2,618, 932 |
| June 1979 | 1,056 | 3,110 | 2,112, 528 | 2,381, 729 |
| December 1979 | 1,094 | 3,110 | 2,189, 547 | 2,403, 707 |
| June 1980 | 1,136 | 2,730 | 2,209, 521 | 2,209, 521 |

From June 1980 the midpoint is below twice cost and the cap no longer binds for the plain computers (for the office bundle from June 1981). Lifting it therefore changes 1978–79 only, and the list price then falls over time instead of rising.

Baseline, with cap → without cap:

| Half-year | Computers | Revenue (USD m) | Logix margin (USD m) | Cumulative earnings (USD m) |
| --- | ---: | ---: | ---: | ---: |
| 1978 H2 | 10,400 → 10,400 | 27.2 → 34.1 | 6.7 → 11.9 | −11.3 → −6.8 |
| 1979 H1 | 22,000 → 22,000 | 58.7 → 66.7 | 14.8 → 20.9 | −7.8 → +1.6 |
| 1979 H2 | 31,685 → 29,848 | 87.4 → 93.0 | 22.1 → 29.0 | −1.0 → +14.5 |
| 1980 H1 | 41,810 → 39,888 | 144.6 → 148.5 | 35.9 → 42.6 | +9.2 → +31.0 |

Weak points of this result:

- Units do not move until mid-1979 because the channel limit of step 7 sets them, and that limit was argued from a price "way below Apple". At 2,610 the Monochrome is 26% under its basket instead of 43%.
- Where the model is free (from 1979 H2) a price 10% higher costs about 5–6% of units. That response is weak; a response of 10–15% would be more usual for a discretionary purchase (my judgment, not sourced).
- Break-even in units: the higher price earns more for Logix unless sales fall by more than about 45% in 1978 or 25% in 1979.

## Addendum 6: decision and result (10 December 2026)

Author decision: cap at 2.25 times manufacturing cost for computers and bundles, and no price increases. The experience rule of addendum 4 is applied as announced; the author did not object.

Applied to the calculation layer:

- `retail_cap_multiple_by_kind`: 2.25 for computers and bundles; other hardware stays at 2 (chosen on the author's behalf, because the question concerned computers and bundles and peripherals are a bootstrap line).
- `price_hold_kinds`: a list price never rises above the previous dated price for computers, bundles, other hardware and packaged software. Services are excepted because their cost is labour. The break-even floor can still override.
- `experience` in the cost assumptions: labour at 90%, 80%, 73% and 70% of launch hours after 0.5, 1, 1.5 and 2 years; bought-in parts 5% cheaper from the second year. Applied to every offering by its own age.

| Aurelia Monochrome | Cost | List price | Logix margin |
| --- | ---: | ---: | ---: |
| June 1978 | 1,017.42 | 2,289.19 | 699.47 |
| December 1978 | 1,021.78 | 2,289.19 | 695.11 |
| June 1979 | 999.37 | 2,248.58 | 687.06 |
| December 1979 | 1,028.14 | 2,248.58 | 658.29 |
| June 1980 | 1,062.67 | 2,167.24 | 562.76 |
| June 1981 | 1,074.28 | 1,999.59 | 425.41 |

Color starts at 2,519.03, the office bundle at 2,388.38. At launch the Monochrome is 36% under its comparison basket (43% at twice cost).

Baseline: 11,000 computers in 1978 and 53,359 in 1979. Modelled Logix earnings: USD −9.5 million at the end of 1978, +7.9 million at the end of 1979; break-even in the second half of 1979. The dealer limits of step 7 are unchanged; they were argued at the lower price, so they are now somewhat more optimistic.

Effect on the lending schedule (to be settled in the finance step): Logix earns about USD 2 million more in the second half of 1978 and about USD 8 million more in 1979 than in `capacity-and-investment.md`, so it needs correspondingly less.
