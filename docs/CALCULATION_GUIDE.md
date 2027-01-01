# Calculation guide

Costs, prices, sales, company values and Adam's ledger are calculated, not stored in the foundation. The files in `data_calculation/` are data for the application and the generators; they are not meant to be read directly. Inputs end in `_assumptions.json` and are edited by hand. Everything else there is generated and must not be hand-edited.

## Rules in force

- **Price position:** where the author has chosen one for an offering (`competition_position_by_product`), its list price sits that share of the way from break-even (cost divided by one minus the dealer margin) to the comparable rival system, from the given date. It replaces the midpoint and both caps; the first positioned price may be above the previous one, after which the price never rises again. The six computers of 1980 are positioned: Aurelia64 Base, Aurelia64 Mono, Corinna Base and Corinna Mono at 40%, Aurelia64 Color and Corinna Color at 60%. From NCC 1981 every computer sits at 40% (Corinna Color moves down from 60%, Corinna Server starts there) except Berenice Color, which stays at 60%. Where the author sets a list price for an offering (`retail_price_by_product`), it replaces every rule except the break-even floor: Abacus 3.0 at USD 120 and Pulse 3.0 at USD 40 from November 1980.
- **Dealer margin:** 25% of retail on hardware, 35% on packaged software, none on services; from 1 July 1980, 20% on hardware and software alike, and 15% for ComputerLand on its sales above USD 10 million a month.
- **List price:** the midpoint between break-even and the competition, capped at 2.25 times cost for computers and bundles and twice cost for other hardware. A list price is never raised after launch, except for services and where break-even requires it. From NCC 1982 the list prices of computers, peripherals and kits are rounded to the nearest price ending in 95, and below USD 1,000 to the nearest ending in 5 (`list_price_endings`). This protects the same computer over time: a revision that enhances a computer makes it a different one, and its price is set anew at that revision (`price_hold_resets_by_product`). A margin cap may be set for a single offering (`margin_cap_usd_by_product`): Logix keeps at most USD 650 on an Aurelia64. Packaged software is priced at 40% of its comparison.
- **AION chips to Logix:** fully loaded factory cost plus 25% until the end of 1981. From 1 January 1982 AION Labs sells to every computer maker on the same terms: cost plus 50% for controllers, video chips and programmed ROM sets, cost plus 60% for the processor and the memory management unit; memory stays at cost plus 25% for Logix.
- **Kinetix licence:** nothing until the end of 1981; from 1 January 1982 every new computer carries a licence bought from AION Software, USD 85 and USD 135 for the server edition, one level for every maker, Logix included, with no quantity scale (author decision, 1 January 2027). A cartridge update carries none.
- **Duty on AION chips:** the chips are made in Cambridge, England. Logix imports them into the US and pays the duty on integrated circuits on the transfer price: 6% to 1979, 5.8% in 1980, 5.6% in 1981, 4.2% from 1982 (`aion_chip_import_duty`; cost category `import_duty`). Sales inside the United Kingdom and the EEC carry no duty.
- **Cheaper chips, lower prices:** when AION Labs makes a chip more cheaply (larger wafers, better yield), the saving passes into Logix's launch prices through the pricing rules; it is not kept as extra margin.
- **AION chips to other makers:** commodity memory at the market price, and only while that price is above cost; chips unique to AION Labs on equal terms with Logix, at a margin set per line and year.
- **Experience after launch:** labour falls to 90%, 80%, 73% and 70% of launch hours at half a year, one, one and a half and two years; bought-in parts cost 5% less from the second year.
- **Sales estimate:** one estimate per offering with a low and a high case; money figures use the middle.
- **Dealer credit:** dealers pay in 90 days (60 days from January 1981, 45 days from July 1981), suppliers are paid in 30; the difference is working capital.
- **Tax and owner's funding:** corporate tax at 51% is taken on Logix's cumulative profit. Each half-year shows tax, earnings after tax and the owner's funding: capital employed less earnings kept after tax, which is what Adam must have put in as shares and loans by then.
- **Owner loans:** Adam's later money is an interest-free loan, one per company per year. The capital page of his ledger shows each company as the value of his shares plus his loans to it.
- **Not yet modelled:** offerings listed under `not_yet_modelled` in `manufacturing_cost_assumptions.json` are left out of cost, price and sales until their launch is reviewed.

## Regenerating

Run after every authorized foundation change and after every input change:

```
node tools/generate-manufacturing-costs.js
node tools/generate-product-pricing.js
node tools/generate-sales.js
node tools/generate-equity-valuations.js
node tools/generate-oem.js
node tools/generate-launch-baseline.js aurelia_1978
node tools/generate-launch-baseline.js berenice_1979
node tools/generate-launch-baseline.js corinna_1980
node tools/generate-launch-baseline.js comdex_1980
node tools/generate-launch-baseline.js ncc_1981
node tools/generate-launch-baseline.js comdex_1981
npm run validate:calculation
```

## Datasets

These files are estimation data outside foundation authorization and Changes confirm. Product Pricing use **nominal USD at each snapshot date**; see the [cost model guide](#manufacturing-costs-and-product-pricing) and [Product Pricing page](../code/manufacturing-costs.html). Run `npm run validate:calculation` to validate both datasets.

### Annual sales estimates

`annual_sales.json` has envelope `{"annual_sales": [...]}` and is validated against `schemas/calculation/annual_sales.schema.json`. It is intentionally outside foundation datasets, authorization hashes and Changes confirm. Scenario estimates are generated from sales assumptions and dated prices. See the [sales and ROI methodology](#sales) and [interactive results](../code/sales.html).

Run `npm run validate:calculation` (or `node tools/validate-calculation.js path/to/file.json`). Validation checks the schema, actual product references, duplicate scopes, consistent units, ranges and pre-release sales warnings. It never writes foundation records or authorization data.

| Attribute | Required | Meaning |
| --- | --- | --- |
| `id` | Yes | Unique `annual_sales.*` ID. |
| `product_id` | Yes | Existing `product.*` or `external_product.*`. |
| `year` | Yes | Calendar year, integer 1–9999. |
| `geography` | Yes | Nonblank geographic label. |
| `segment` | Yes | Nonblank customer segment label. |
| `unit` | Yes | `computer`, `peripheral`, `software_license`, `service_enrolment`, `service_contract`, `other`. |
| `unit_description` | If unit is `other` | Explain what one unit means; also useful for multi-user licences. |
| `estimated_units` | Yes | Nonnegative integer estimate of end-customer sales during the year. |
| `low_units`, `high_units` | No; both together | Nonnegative integers satisfying low ≤ estimate ≤ high. |
| `basis` | Yes | Nonblank explanation of the estimate and counting convention. |
| `scenario` | No | Omission means `baseline`. |
| `assumptions` | No | Nonempty list of nonblank scenario assumptions. |
| `foundation_revision` | No | Full 40-character lowercase Git SHA assessed. |
| `updated_at` | No | RFC 3339 timestamp with timezone. |

Use stable labels such as `US`, `Western Europe`, `World` and `business`, `education`, `all`. Do not mix spelling variants. There are no geography or segment entities.

Within each effective scenario, a product/year/geography/segment combination is unique. Unit must remain consistent across records for a product. Zero is meaningful. Unknown estimates are omitted rather than stored as null or invented quantities.

Do not add World to its constituent regions, all to its constituent segments, different scenarios, or different units. Free-text scopes cannot be proven disjoint by the validator. Select an explicit non-overlapping scope when reporting totals. Do not count both dealer shipments and end-customer resale, or both a computer bundle and its included computer. Optional peripheral sales are not inferred from host sales. Software licences do not necessarily equal computers or unique users.

A partial launch year remains that calendar year; explain the selling period in the basis. Positive estimates before a known release produce reassessment warnings. A foundation update does not automatically recalculate estimates. Revenue, market share and ROI are derived in the companion sales forecast. Manufacturing cost estimates are maintained separately in the files described above.

Manufacturing model 1.1.0 includes AION chip costs with a 25% markup, equivalent-part cost checks and dated RAM alternatives in `ram_cost_scenarios.json`. The [cost guide](#manufacturing-costs-and-product-pricing) explains the market evidence, qualification limits and regeneration.

Product Pricing adds `product_pricing_assumptions.json` and generated `product_pricing.json`, with calculation-only schemas. Use `npm run calculate:pricing` to refresh costs, RAM alternatives and all four pricing values together. See [the pricing guide](#product-pricing-and-competition-reassessment) for provisional comparisons and the dealer margin on retail value.

### Launch baselines (temporary)

`launch_baseline_<launch>.json` freezes the result of a finished launch review: each offering's cost, list price and margin at launch, its estimated units by scenario, the Logix programme by half-year and the company estimates of that review. It is written by `node tools/generate-launch-baseline.js <launch>` from the generated calculation files and from `launch_baseline_assumptions.json`, and records the SHA-256 of its sources. Baselines are review aids, not foundation data, are not checked by the calculation validator, and are deleted when the whole story review is finished. Regenerating a baseline after later launch reviews overwrites the frozen figures; do that only on purpose.

## Manufacturing costs and Product Pricing

The [Product Pricing page](../code/manufacturing-costs.html) lists every internal `product.*` offering against June 15 and December 15, from June 1978 through December 1984. **Every amount is nominal USD for its column date**, suitable for comparison with a selling price in dollars of that same period. These are recurring supply-cost estimates, not retail prices, recorded expenditure or net-profit figures. No authorization or Changes confirm step is required.

### Files and regeneration

- `manufacturing_cost_assumptions.json`: editable per-part procurement/fabrication allowances, dated fabrication learning states, labour, assembly operations, service scope, licensing allowances and currency indices.
- `manufacturing_costs.json`: generated estimates with product/launch references, composition version, category breakdown, sensitivity range and source fingerprints.
- `ram_cost_scenarios.json`: reproducible dated chip, complete RAM assembly and host-population alternatives; does not replace the recorded product BOMs. Its [schema](../schemas/calculation/ram_cost_scenarios.schema.json) is calculation-only.
- [Assumption schema](../schemas/calculation/manufacturing_cost_assumptions.schema.json) and [estimate schema](../schemas/calculation/manufacturing_costs.schema.json) validate these calculation-only files. They do not extend the foundation contract.

Edit assumptions directly, reassess their relationship to current foundation data, then run:

```sh
npm run calculate:manufacturing
npm run validate:calculation
node --test tests/calculation/*.test.js
```

Generation never writes foundation records or authorizations. Assumptions exist for each base part and each assembly/software/product operation; there is no silent unpriced-component fallback. A missing component, quantity, dated root composition or fabrication route stops generation. Input hashes detect stale foundation or assumption data. A calculation-only schema version is stored independently of the foundation runtime version.

### Dates, currency and product identity

A snapshot is populated only on or after the product's launch event. A June 16 launch therefore has an empty June 15 cell. Each dated root composition is selected using start-inclusive/end-exclusive bounds. Descendant composition versions remain those explicitly pinned in the BOM; the engine does not substitute the latest module or processor. Unknown or conflicting child revision dates are retained as visible calculation flags. A future foundation revision must be reviewed before regenerating.

The model continues to estimate the cost of supplying the recorded offering through 1984, without asserting continued sales or production. External products are not separate rows, although third-party software supplied within an internal offering can contribute a licence allowance. Assemblies are recursively expanded; only their incremental assembly/test operations are added to their constituent parts.

Engineering monetary anchors are expressed in June 1978 dollars. Dated historical RAM market observations instead use nominal dollars directly; they are normalized internally and converted back exactly once, without an extra inflation charge. Component-specific real price changes, process learning and yield changes are applied first. The result is converted **once** to nominal dollars using the relevant month's US CPI-U divided by June 1978 CPI-U. This also applies to service labour, licence allowances and purchased-component engineering allowances; it does not re-inflate the dated nominal market series. Costs need not decline monotonically: inflation, changed bundles or new parts can outweigh production improvements.

The fourteen historical index observations are from [BLS CPI-U, all items, U.S. city average, not seasonally adjusted, via FRED (CPIAUCNS)](https://fred.stlouisfed.org/data/CPIAUCNS), retrieved 13 November 2026. June/December monthly averages approximate the corresponding 15th; there is no daily CPI observation. This retrospective convention does not imply the full month's index was available on the 15th. CPI is a broad dollar-cost escalation proxy, not a semiconductor purchasing index. Cambridge costs are dollar-denominated planning budgets without a separate sterling exchange-rate model. The real component-price assumptions supply the industry-specific learning effects.

### Manufacturing and fulfilment scope

Included: purchased components/materials, AION fabricated chips, incremental assembly/testing, assembly-site overhead, unrecovered assembly/rework loss, third-party licensing allowances and expected delivery of included services. AION chip costs include a **25% markup on manufacturing cost** (15% until 9 December 2026), shown separately as `aion_chip_markup`: transfer price = manufacturing cost × 1.25. The author asked for a margin covering AION Labs’ operating costs outside the factory and a small profit; 25% is taken as about 15% for development and administration and 10% profit. This is a markup, not a selling-price margin. It is charged once on every fabricated AION chip and explicitly AION-made ROM/BIOS allowance, including chips inside composite assemblies. Purchased commercial chips and complete modules do not receive another AION markup. These are costs to Logix; a consolidated Logix/AION profit calculation would eliminate the internal markup. Wafer processing costs include raw wafers, fab labour, utilities, maintenance and normal depreciation; these costs are not charged again at final assembly.

Excluded: retail/dealer margins, sales tax, corporate marketing and general administration, non-recurring R&D/mask/launch work, outbound freight, finance and additional idle/expansion capital. A selling price less this estimate is a **modelled unit contribution before those exclusions**, not net company profit. Manufacturing and service costs included in a computer are not separately added again when interpreting its total.

For an AION chip:

```text
accepted die per wafer start = gross candidate die × wafer completion × electrical yield × grade fraction
manufacturing cost per accepted packaged chip = (loaded wafer cost / accepted die per start + package/test cost) / final acceptance yield
AION transfer cost per chip = manufacturing cost × 1.25
```

Use the declared wafer diameter and available die-size parameters. Where the accepted early-memory plan supplies candidate die counts, use those counts: 260 for 16 Kbit DRAM and 160 for 4 Kbit SRAM. Other routes use an area/edge-loss estimate. The 1978 DRAM model uses 90% wafer completion, 60% electrical yield and 95% final acceptance; SRAM uses 50% electrical yield. The compact first-generation 4116 baseline includes three years of Cambridge scale-up. Its loaded cost uses the 444,000 good chips/month planning case (344,000 internal plus 100,000 externally allocated). Dated states represent cumulative learning without assuming actual sales. From June 1981 the route uses 95% completion, 84% electrical yield, 98% final acceptance and June 1981 nominal allowances of $250 per wafer and $0.60 for packaging/test. Store these in June 1978 dollars and apply CPI once. The dated packaging allowance overrides the part default. Subsequent snapshots hold these real inputs until new evidence supports a change.

A logic chip can move to a finer process on a date of its own: the part's input names the route, the date from which it is open to that chip (`route_from`) and the chip's area on it (`die_area_by_route`). The three graphics chips move to 2.0 µm from February 1982 and the ERA processor from July 1982, each at 55% of its 3 µm area.

Later 64 Kbit routes are gated by their actual release/review events. A month-only June release becomes available at June 30, so it cannot improve the June 15 estimate. The initial route receives no repair benefit. Repair approximates recovery of a stated share of single-defect die, not a validated redundancy simulator. From February 1981 the repaired 3 µm memory is also costed on the second line's 125 mm wafers; the 2 µm memory follows in July 1981 and the 1.5 µm memory in January 1983. A route is selected only if cheaper than an available qualified route. The generic 4164 can use the lowest-cost released compatible recipe; an explicitly 2 µm part remains on that route. ERAv1 remains 3 µm, including the 8 MHz grade. Conservative grade costing gives no credit for selling rejected/lower-speed bins. Process availability is not proof of a particular custom chip's electrical qualification.

The existing 4164 planning anchors of $235/$255 per wafer have no recorded currency base. This calculation explicitly interprets them as June 1978-dollar anchors before CPI conversion. ERA²/Danica receives provisional estimates despite the legacy note excluding it from earlier cost studies; the calculation does not claim new production qualification or modify that note.

### Uncertainty and service units

Experience after launch (10 December 2026): conversion labour and the overhead charged on it fall with the offering's age (90% of launch hours after half a year, 80% after one year, 73% after eighteen months, 70% from two years), and bought-in parts cost 5% less from the second year. The table is in `experience` in the cost assumptions; it is sized on the Aurelia build plan and is an estimate. Dated market price series and AION chips are excluded.

Purchased parts use explicit engineering allowances, not supplier quotations. A generic functional-set record is costed as its named set, while individual keyboard switches, keycaps and diodes follow their individual BOM quantities. The unresolved CP/M module RAM implementation uses an explicit eight-chip AION 64K×1 allowance plus local interconnect, confined to calculation inputs. Existing generic packout lines remain included; possible overlap requires separate foundation review.

Software estimates cover media/documentation, duplication, fulfilment and applicable third-party rights. Estimated royalties are not signed contractual terms. Support costs are expected delivery per covered year; unlimited reasonable support does not imply every customer consumes unlimited labour. Cartridge exchanges include the replacement BOM and handling, with no assumed salvage credit.

Training is costed per student enrolment using eight students per class and the defined course duration; Pulse and General Ledger courses use explicitly provisional two-/three-day assumptions. Undefined compatibility-support and certification offerings use stated eight-/24-engineer-hour budget units. These assumptions do not establish commercial entitlements. Updating them does not require foundation authorization.

The product displayed range is 70%–150% of the central estimate, an initial sensitivity allowance rather than a statistical confidence interval. The page exposes cost categories, component/activity quantities, assumptions and fabrication inputs. Small rounding differences between detailed lines and category totals can arise because categories are rounded only after summing their unrounded constituents.

### Page behaviour

Search and offering-type filters retain the full date grid. Product names link to Data browser. Selecting an amount opens its saved breakdown and, when source hashes match, its detailed reproducible calculation. Source changes produce a visible stale-estimate notice and disable detailed live recomputation; the saved breakdown remains available. Current launch dates still suppress pre-launch cells. A new product without estimates displays **Not estimated**, not an empty pre-launch cell. CSV export includes the visible products, unit convention and nominal-dollar basis. Saving service visibility follows the other application pages, but calculation editing and regeneration happen directly in Git.

### Reassessed monetary bases and equivalent parts

Calculation model 1.1.0 fixes two unsupported discrepancies. The Danica and Danica Server 256 KiB ROM storage banks now share the same $35 June-1978-dollar allowance at their June-1983 learning anchor. The physical chip organization remains unresolved: equality removes an unsupported Server discount, but does not turn that allowance into a quote. All five Shugart SA450 identities use the same bare-mechanism price curve, including the Danica drives. Controller/cable and integration costs remain separate. `equivalent_cost_groups` is validated to prevent the same part acquiring a different cost because its host name changes.

Six of the AION-made ROM allowances have since become wafer-costed: the ROM chip sets of the six system and program cartridges are costed as fabricated chips, `chip_count_parameter_by_route` and `die_area_parameter_by_route` naming the parameters of the part's specification that hold the number of chips in the set and the die area for each route (a count may also be a dated list, as for the Kinetix set of eight chips until May 1981 and twelve after). The cost of the set is the cost of one chip times the count, and the wafers of these sets count against the chip lines in the AION Labs statement. The twelve other AION-made ROM and BIOS parts (boot ROMs, card firmware, the Danica system ROM) still use provisional AION manufacturing allowances with the 15% markup; their amounts are kept until size, chip count and yield are specified, and their wafers are not counted. A part entry may carry `purchased_from` (a date and a basis, with either the bought-in part it is costed as or a unit cost in reference dollars with its base date and yearly change): from that date the part is costed inside products as a bought-in part and no longer from the wafer, and its wafers leave AION Labs' load. A direct quote of the AION chip still gives its wafer cost, for comparison. It is used for the 16 Kbit memory and the 4 Kbit static memory, which Logix buys from other makers from 1982.

The remaining large functional sets, unquoted purchased mechanisms, generic operation times and flat assembly loss remain estimates. Shared price curves correct internal inconsistencies; they are not evidence of supplier commitments. Six cartridge storage definitions still lack complete chip organization, and Danica mainboard sets still need costed internal scope. The model does not automatically invent those technical definitions.

RAM module conversion now distinguishes package counts: 0.08 handling hours plus 0.0015 placement hours per DRAM, followed by 0.20 operator test hours. A 64-chip module therefore no longer receives the same placement allowance as a 32-chip module. These are explicit production-planning assumptions, not observed factory timings; PCB dimensions and batch fixture throughput remain unresolved.

### RAM market evidence and comparisons

The previous smooth purchased-RAM learning curve is replaced by dated nominal acquisition scenarios. `sources` and `market_series` in the assumptions record the provenance and basis for each observation. Historical evidence comes from a [transcription of Jameco/JDR advertisements](https://stardot.org.uk/forums/viewtopic.php?t=12982), indexed [April 1978 BYTE advertising](https://vintageapple.org/byte/pdf/197804_Byte_Magazine_Vol_03-04_The_TDL_System.pdf), indexed [June 1983 Radio-Electronics advertising](https://www.worldradiohistory.com/Archive-Radio-Electronics/80s/1983/Radio-Electronics-1983-06.pdf), and the [1979 Mostek databook](https://www.bitsavers.org/components/mostek/_dataBooks/1979_Mostek_Memory_Data_Book_and_Designers_Guide.pdf). Accessed 13 November 2026; original advertisement scans were not independently verified. These remain low-confidence inputs, not wholesale contracts.

Where only small-lot advertised prices are available, the central scenario assumes acquisition at 80% of that price. This OEM allowance is a modelling choice. The June 1982 16-Kbit observation uses the transcribed 100-piece price directly, with no additional discount. Early values without a suitable dated quotation are explicitly labelled planning estimates. Dates supported only by later evidence identify that evidence as a retrospective cross-check. Commercial 64-Kbit comparisons start in June 1980, conservatively after a 1979 catalogue entry; this does not claim that no samples existed earlier or that production-volume supply was assured.

The 16-Kbit curve targets the 150/200 ns access class. A cheaper 250 ns access device can have a 410 ns cycle and is not automatically compatible with AION's 375 ns-cycle contract. For 64-Kbit sources the quoted access grade varies with the evidence. Access, cycle, setup/hold, power rails, pinout, refresh and loading still need complete electrical qualification. AION 4164 itself has open electrical release details in the foundation. Price comparison is not a substitute for qualification.

**RAM comparisons** on the cost page shows:

- Chip acquisition cost, with AION manufacturing cost and markup separated.
- Full module or fixed-memory-subsystem alternatives, including their actual chip quantity, PCB/passives, conversion and assembly loss.
- Exact-capacity host populations from whole modules available at the date, within the declared socket count; modules of three-supply chips only in long sockets. If the maximum socket count is unknown, use no more than the recorded fitted population.
- Excluded module options and their reasons. One 256 KiB module does not replace two matched 128 KiB modules, and a 64-Kbit chip is not treated as a drop-in 16-Kbit replacement.
- A lowest central estimate and sensitivity result. Commercial chip costs vary by −25%/+25%; AION manufacturing costs vary by −20%/+25%, with markup following the changed cost. Board/conversion costs stay fixed in this comparison. These are scenario ranges, not statistical confidence intervals or assurance of a supplier order.

The comparison covers DRAM modules and Aurelia and Aurelia64 main-memory subsystems. It does not redesign graphics/sprite memories or create an unsourced commercial SRAM alternative. Prototypes with unknown release dates are omitted from dated choices. Hypothetical host capacity targets come from recorded product compositions across their versions; availability still follows the host and module dates, not an assertion that every target was sold on every date. The recorded BOM remains the main product-cost grid; alternatives require separate technical review before changing product definitions.

### Product Pricing and competition reassessment

The page is now **Product Pricing**; `code/manufacturing-costs.html` remains its stable URL. Each eligible date shows manufacturing cost, competition price, retail price and profit. The existing manufacturing breakdown and RAM alternatives remain available. `npm run calculate:pricing` (or the retained `calculate:manufacturing` alias) regenerates manufacturing, RAM and pricing datasets together. `npm run validate:calculation` checks all three outputs.

Since 9 December 2026 the dealer margin is a share of **retail value**, as in the authorized ComputerLand agreement: 25% on computers, bundles and other hardware, 35% on packaged software. Services are sold by Logix and its Academy directly and carry no dealer margin in this model. The earlier rule (a fee of 20% of manufacturing cost) is retired. Rates and the cap exemption are stored in `channel_policy` of `product_pricing_assumptions.json`.

```text
margin = dealer share of retail for the offering kind
break-even = manufacturing cost + margin × retail
competition = arithmetic mean of normalized comparable retail baskets
retail halfway between break-even and competition  =>  retail = (competition + manufacturing cost) / (2 − margin)
retail is capped at 2.25 × manufacturing cost for computers and bundles and at 2 × for other hardware; packaged software is outside the cap; a list price never rises above the previous dated price (services excepted; the break-even floor can override)
packaged software instead: retail = 40% of the comparison basket
retail is never below manufacturing cost ÷ (1 − margin)
fee = round(margin × retail, 2); profit = retail − manufacturing cost − fee
```

Amounts are nominal USD, rounded to cents. Profit is unit contribution before the excluded corporate expenses, development, financing and tax; it is not accounting net profit. Packaged software is outside the cap by author decision, because its manufacturing cost is only media and manuals; its development cost is still not in the unit cost and must be recovered from contribution in the company statements. No offering is priced below break-even: where the comparison basket is too cheap, retail is raised to cost ÷ (1 − margin) and the contribution is zero. Pre-launch dates remain empty. The output field keeps the name `computerland_fee`.

`product_pricing_assumptions.json` stores independently editable, dated competition profiles, evidence links and explicit scope mappings. `product_pricing.json` stores the four amounts, fee, break-even and full comparison basket for each product/date. Their schemas are in `schemas/calculation/`. These files are calculation data and do not create foundation prices or require Changes confirm. Fingerprints cover the foundation, manufacturing output and pricing assumptions; stale inputs produce a page warning, and stale pricing files are not paired with new costs. CSV includes all four fields for every date.

#### What the competition figures mean

The author explicitly authorized **clearly labelled provisional estimates from comparable components/services** where documented equivalent offerings are unavailable. All current comparisons carry that label. They are functional retail equivalents, not quotations for an identical Logix configuration and not claims of interface or processor-performance equivalence.

The calculation walks the approved dated product composition, retaining pinned descendant revisions and actual quantities. At a mapped complete device/software/service it stops: its internal BOM is not charged a second time. For each supplied element it averages the independently specified comparable retail alternatives after explicit scope normalization, then sums those averages. This equals the average across every complete basket formed from those independent alternatives; it is **not** a market-share-weighted survey of named competing systems. Included certificates and packout have an intentional zero incremental retail price. Training uses the same course duration and per-student unit as the cost model; engineering and support comparisons keep their declared engagement/year units.

Profiles use nominal annual planning observations, held through June and December of that year. Historical references include Apple II/Disk II, Microsoft's SoftCard and mouse, AutoCAD and the March 1983 IBM retail list. Earlier-year trajectories, non-identical hardware, advanced host premiums, network products, server rights and service rates are explicitly provisional. Later evidence may inform a retrospective earlier planning allowance; it does **not** establish that the later competitor existed then. No extra CPI is applied to these nominal retail profiles, and none is derived from our manufacturing cost. The page exposes each anchor, source, scope adjustment and quantity. Narrower contemporary quotes should replace the corresponding profile observations as evidence improves.

Larger RAM, graphics and hub profiles use explicit capacity/port multipliers. They do not establish linear performance scaling or physical interchangeability, and can overestimate a more integrated competitor's price. Advanced 32-bit/server host allowances are particularly uncertain. The model is a transparent pricing scenario, not proof of market willingness to pay; a GlyphUI/standards premium is not silently added. Switching `allow_planning` off leaves unsupported competition/retail/profit unpriced instead of inventing zero prices.

## Sales

[Open Sales & ROI](../code/sales.html). Select a scenario and year to inspect the computer market, financial return, rival brands and sales of individual offerings. Each half-year is an estimate of final purchases. Annual sales are the sum of the two periods. Annual share divides summed units by summed market units. Annual ROI is the December cumulative figure.

### Market and competition

The US is the primary geography because the foundation quantifies its post-launch market expansion. Historical domestic sales of 1.11, 3.53, 6.90 and 7.61 million PCs in 1981–84 come from Future Computing/Datapro, reproduced in [US Statistical Abstract table 1278](https://www2.census.gov/library/publications/1993/compendia/statab/113ed/1993-07.pdf#page=24). For 1978–80 the base is 150,000, 225,000 and 330,000 computers; see [customer groups and channels](#customer-groups-and-channels-197880). Their category coverage differs across sources. Early shares carry greater denominator uncertainty. Allocate 45% of annual units to January–June and the remainder to July–December.

The foundation's post-NCC market expansion is 10–15%. Use its 12.5% midpoint after 5 June 1978, prorating the first half by days. Training before purchase, tuition credits, a consistent interface, supported peripherals and accessible dealers help previously unserved households, schools and businesses enter. All suppliers can win these buyers. This uplift is a scenario premise; it is not an empirically identified effect of Academy spending. In 1983 the baseline adds 862,500 US buyers to 6.90 million historical sales.

Split the period market among three mutually exclusive primary purchase needs before allocating vendor units. Annual segment proportions and vendor fit multipliers in [the assumptions](../data_calculation/sales_assumptions.json) are estimates, not measured customer surveys. Within each segment multiply annual vendor reach by fit and launch exposure, then normalise to its buyer count. Logix’s reach weight is held at 16 in 1980–81; the home boom enters explicitly via buyer mix. The scenario preference factor applies once. For office and advanced buyers, apply the eligible Logix systems’ mix-weighted complete-basket price advantage (maximum 1.5). For entry buyers the low Logix fit represents the upfront cost of a complete system, so no complete-basket premium applies.

In 1981 the assumed mix is 55% entry, 37% productivity and 8% beyond 8-bit. An Apple II Plus with 48 KB was advertised at $1,129–1,250; adding its drive and controller brings the same dealer baskets to $1,648–1,810 before a dedicated monitor. Aurelia Mono includes drive, display, CP/M and support for $1,830.64 in December. Sources: [August BYTE](https://byte.tsundoku.io/pdfs/198108_Byte_Magazine_Vol_06-08_Smalltalk.pdf#page=178) and [October Mini’app’les](https://mirrors.apple2.org.za/ftp.apple.asimov.net/documentation/magazines/miniapples/miniapples_v04n10_1981-10.pdf#page=7). Historical ads calibrate the relative fit; they are not counterfactual invoices. Apple retains office demand for Peachtree, native applications, existing peripherals and familiar dealers. CP/M, business applications, Academy support and integrated peripherals favour Logix in complete systems. Entry Logix purchases use single-host 8-bit computer configurations. Beyond-8-bit Logix purchases require actual Corinna or Danica hosts. Independent Unix/workstation and multiuser suppliers compete in the residual group; the 8-bit Apple II has no advanced allocation. Later IBM and qualified partner brands enter on their scenario release dates. Separate future competitor architectures without a scenario-supported launch are not given a product-specific sales forecast.

Tandy and Apple retain their independent sales and benefit from software or peripheral compatibility. Commodore and Atari compete for growing home demand; the central IBM alternative enters in December 1981 with service reach and a limited initial OS ecosystem. The partner makers (the `Partner makers` row: ERAline-32 and CP/M Alliance computers of other makers, Tandy's included) enter in January 1982 and count once, under their own brands. Remaining suppliers share a residual group. Vendor shares are counterfactual estimates, not historical vendor measurements. Detailed shares for every small peripheral supplier cannot be inferred. The scenarios jointly vary US expansion, Logix preference and capital/fixed spending; they are sensitivity cases, not statistical confidence limits.

For 1984 the assumed buyer mix is 60% entry, 30% productivity and 10% advanced. This shifts demand toward office systems after the 1983 home boom. Existing US licensed manufacturers receive a 15% relative increase in reach, prorated from the November separation. Equal access can expand distribution, but the model assumes no immediate new brand launch.

### Customer groups and channels, 1978–80

For 1978–80 the sales estimate is built from customer groups and counted channel capacity (`customer_groups` in the assumptions). Later years stay on the three-segment method above until their launches are reviewed, so 1981 is not yet comparable with 1980.

**Why.** The first method split the market by fixed shares, capped Logix by four numbers taken from the Osborne 1 launch and gave each salesman a handful of computers a month. It could not say who buys a Logix computer, through whom, or what happens to a buyer who cannot be served.

**US market base.** 150,000, 225,000 and 330,000 computers for 1978–80. Sources disagree by up to a factor of two (Dataquest gives 175,000, 284,000 and 500,000 worldwide; Reimer and Time give 258,000, 580,000 and 724,000 worldwide). The only direct US figure is IDC's 327,000 desktop computers for 1980, taken as the anchor; 1978 and 1979 follow the US share of world sales value in the Dataquest table (78% and 67%). The 1981 base of 1.11 million comes from a wider count that includes the low-cost home computers appearing that year; it is kept, and those computers form their own group (see below).

**Five groups.** Sizes are Dataquest's split of 1977–80 sales by user, reproduced in appendix B of [Farner, MIT 1982](https://core.ac.uk/download/4414036.pdf), applied to the US base: business, technical, education, and hobby with home use. Business is divided into small firms buying one computer and larger firms and institutions buying several (70/30 in 1978–79, 60/40 in 1980; an estimate). Accounting software is an add-on share inside small business, not a group.

**Logix effect.** Each group is larger than in real history by its own factor (`logix_effect`). The large one is business: in real history business sales took off in 1980, after the spreadsheet arrived in late 1979 (60,000 computers worldwide in 1979, 200,000 in 1980). With Abacus on sale from June 1978 that take-off comes about eighteen months earlier, so the business groups are about doubled in 1978–79 and 35% larger in 1980. Education (+20 to 30%) and technical (+15 to 20%) gain from the Academy, GlyphUI and service; home and hobby gains 3%. All makers can win the added buyers. These factors replace the flat 12.5% for 1978–80 and are estimates; the foundation's 10–15% market expansion is exceeded in the business groups.

**Fair share.** Logix's share of a group is its fit to the group (`fit`: 45–50% of business, 25–35% of technical, 20% of education, 3% of home) times its value for money against a comparable rival system, relative to `reference_value`, raised to the year's price elasticity, and never above `share_cap`. The fit stands for what the computer does, service, software, peripherals and a predictable future, which decide most of a purchase; the elasticity (`price_elasticity`) says how many buyers a price difference moves: 2.7 in 1978–80, rising evenly to 7.5 in 1989 as computers become more alike. A rival system counts as at most 1.5 times the Logix price. The scenario preference factor applies once. The other makers share the rest of each group by their yearly weights and their fit to the group's kind of buyer (`rival_fit`).

**From 1980: the channel follows demand** (`demand_driven_from`). Dealers have no limit; the period reports `dealersNeeded`, the shop sales divided by `computers_per_busy_dealer_month` (15). Logix employs as many salesmen as the orders need: a group's `deal` gives the computers per contract and the contracts a salesman closes a month (institutions 25 and 0.75, education 12 and 2; other groups use the general figures). A Logix Store takes its own share of shop buyers: `reach_per_centre` (1% of shop buyers per centre) times `preference` (40%). Each group buys its own mix of lines (`line_share` over the lines in `lines`; every other computer belongs to `default_line`), limited to the lines on sale, and its value for money is that of the lines it buys; within a line the offerings share by their weights. Course places are sold per new computer by group (`course_places_per_computer`) and split among the four courses by `course_weights`. All these figures are estimates.

**1981** runs on the customer groups provisionally. The four working groups continue the 1980 story market on an even growth path of about 82% a year (about 500,000 computers in 1981); home and hobby desktop buyers continue at about 150,000; `home_low_cost` holds the low-cost home computers, where Logix has no computer and no share, and is left out of the market that cheaper memory enlarges. The line shares of 1980 are used for 1981 until the launches of late 1980 and 1981 are reviewed.

**Channels.** Each group sends a set share of its Logix demand to the salesmen (`direct_share`: three quarters of institutions and education, 30% of technical, 5% of small business) and the rest to dealers.

- Dealers: the number of signed dealers per half-year (`dealers`, 130 in late 1978 rising to 700 in late 1980) times 10 Logix computers a month. For comparison, ComputerLand grew from 24 stores in 1977 to 147 in 1980 and averaged about USD 0.5 million a store in 1980; Apple sold about 78,100 computers in fiscal 1980 through about 800 US and Canadian dealers.
- Salesmen: contracts a month (3 in 1978, 5 from 1979) times six computers a contract. A 1980 McGraw-Hill survey put an industrial sale at 4.3 calls of USD 137 each; three calls a day would give about twelve sales a month, and less than half of that is taken for a new kind of product. The model reports the salesmen needed for the demand (with 15% slack) beside the salesmen planned in `direct_sales`, and charges the cost of those needed.
- A buyer who cannot be served: half wait and are added to the same channel's demand in the next half-year; half buy from another maker (`waiting_share`).

**Changes of 1980.** `dealer_margin_changes` in `channel_policy` of the pricing inputs lowers the dealer margin to 20% from 1 July 1980. In the sales inputs, `direct_sales.changes` sets what Logix keeps on a direct sale from that date (20%, no installing dealer's fee), `direct_sales.pace_changes` opens one Academy centre a month from January 1980 with no upper limit, `dealer_credit.changes` sets wholesale value to 80% of retail, and `computerland_terms` adds back 5% of the part of ComputerLand's sales above USD 10 million a month; ComputerLand's share of dealer sales is an estimate. `direct_sales.stores` describes the Logix Stores, open from 20 May 1980: they serve every buyer whom dealers and salesmen cannot serve, without a limit of their own, so no buyer waits or is lost once they are open. Logix keeps the dealer margin on a store sale and pays a fixed cost per store and one clerk for every 40 computers a month; both costs are unverified estimates. Stores do not take buyers from dealers who have capacity, and store sales are not modelled from 1981 until the customer-group model is extended; the stores' fixed cost is charged all the same.

Each period reports `channel`: dealers, dealer capacity and demand, salesmen planned and needed, direct demand, buyers waiting and buyers lost. Its `segments` are the five groups, each with dealer and direct units.

**Weakest estimates.** The business pull-forward, Logix's fit per group, the division of business into one-computer and larger buyers, computers per dealer per month and the share of each group that buys from salesmen have no period measurement behind them.

### Other dated inputs

`memory_market_enlargement` adds buyers for other makers from 1980, because AION Labs' outside memory sales make memory cheaper and easier to get: 4% of the base market in 1980 and 5% afterwards, three quarters to the CP/M Alliance makers inside other suppliers. `attach_rates_by_host` is a list of dated spans, each setting add-on purchases per new computer of a named group of computers (hardware add-ons in 1978 and 1979, all add-ons of the Aurelia64 models in 1980); those computers then leave the general add-on pool for that kind of offering. For 1981 the span covers every hardware and software add-on, so nothing is left to the general weighting except services. A span may also name a computer that follows other computers (`computers_following_hosts`): Corinna Server is counted by networks alone, one for every five connected computers, because its higher cost pays off there; the buyers the weighting would give it beyond that take the other Corinna models named, and the few servers bought for other work are not counted. Through December 1979 the four Aurelia launch programs use explicit attach rates per new computer (`attach_rates_per_new_computer`) instead of the weight-based split. A product whose last composition in the foundation has ended is costed and priced up to the half-year in which it ends, with that last composition, so that its remaining stock has a price; it still needs its `sales_end` entry, which is what stops its sales. An ended offering that is put on sale again as an enhanced revision names the event in `resume_event_id` and counts as newly launched from that day. `sales_end` stops an offering on the date of a named foundation event (FlexiPrint40 at the Corinna launch; the 1978 Aurelia systems and the first FlexiDisk at the Aurelia64 launch); in the half-year of the end it sells only for the days before it. Sales of an ended offering are not modelled after that day; where the end-of-sale entry gives a stock share, that share of the half-year's units before the end is the stock left in the warehouses, which is all sold in the same half-year at the list price less the stated clearance discount (price decides how fast it sells, not how many). An upgrade is sold to owners, not to buyers of new computers: a stated share of all copies of the earlier offering sold buys it, spread evenly over a stated number of months after its launch. `direct_sales` holds the Academy centres over time, the planned salesmen per centre, the dealer margin Logix keeps on a direct sale less commission, volume discount and the installing dealer's fee, and the fixed cost of salesmen and centres. For 1978–80 the customer-group model decides what the salesmen sell; from 1981 the older formula (computers per salesman per month, six sales in ten counted as new customers) still applies until those years are reviewed. `external_host_attach` sizes the cards Logix sells for other makers' computers (Apple II, S-100) as a share of that maker's new computers, not of Logix's own. `campaign_spending_usd` adds launch-campaign money beyond ordinary selling expense in the half-year it is spent (USD 0.5m and 3.5m in the two halves of 1978). `dealer_credit` adds the capital tied up by the 90-day credit of the retail agreement, less 30 days of supplier credit, to capital employed. 1982 was added to the customer groups and to the rate spans at the capacity step of the COMDEX 1981 review, so that production can be sized up to NCC 1982; its group sizes, fits and rates are reviewer estimates to be reviewed at NCC 1982, and offerings launched at NCC 1982 still follow the general weighting. `rival_use_estimates` keeps the reasoning behind a rival's weight for a year: purchases of each customer group split by use, the rival's chance in each use and why. The generator does not read it; it is the basis for the rival's weight and for Logix's fit in that year, and the starting point for the next year's estimate.

### Selling quantities and capacity

Allocate branded host units across released system offers according to comparable-price advantage, retail affordability, launch exposure, age and specialist demand. Count physical base computers recursively through pinned compositions. Allocate multi-host packages in whole numbers and assign rounding residues to single hosts. The catalogue mix is provisional; price profiles do not establish benchmark or feature parity. Use the June/December price as the period representative. For an offering first released after the 15th, use the next available price as a proxy for its few selling days. Standalone hardware, software and service demand are separate purchasing pools per new branded computer. Distribute them across eligible offers; bundled contents generate no extra sale. These rates approximate aggregate incremental purchases, including cross-platform customers and installed-base upgrades. They do not measure orders or enforce individual host ownership. Multi-computer bundles are reported in packages in annual_sales.json; the market denominator counts physical computers.

The plan reserves forecast demand plus 5% good-output capacity. The first-year baseline sells about 11,000 computers after launch. Later scale depends on funding and qualifying additional capacity. Annual or half-year averages do not demonstrate monthly peak supply. External memory reservations are not host sales. The European channel panel estimates West German, French, Spanish and UK units from assumed productive outlet counts and sell-through per outlet/month beginning in 1982. Partner sales and Byte Shop’s British sales are excluded from US branded share and ROI. No worldwide market share is inferred.

### Combined platform adoption

The Sales page reports combined CP/M Alliance and ERAline-32 platform adoption across the modeled US and European channels. Partner inputs pool the two architectures, so separate platform shares cannot be inferred. Tandy’s partially compatible Model II remains in the Tandy vendor group. Count Byte Shop’s UK sell-through once, irrespective of where its machines were built; it starts in the first half of 1980 (`first_year`, `first_half` on the channel), the other European channels in 1982. The European channels are counted in units only and add nothing to Logix’s revenue, with one exception: Byte Shop buys from Logix as a dealer, and from 1982 (`logix_revenue_from_year`) its computers are added to Logix’s revenue, cost and profit at the average of a computer sold in the half-year; they are not added to the unit counts of single products. Two terms of the November 1981 offer are too small to model: the reduction for owners of Messenger Service who buy the Productivity Suite, and the exchange of a Business Tools cartridge for two client seats. SKS, Goupil and EINA form the continental subtotal. Period totals count units sold across these covered markets. Combined US platform share divides covered US platform units by all US PC sales. The buyer segment table uses each segment’s US buyer count and shows IBM and independent IBM clones separately. IBM alone sells its closed-OS platform. Independent IBM clone demand is zero in every segment. Independent manufacturers can supply licensed configurations. Logix branded share is already included in combined platform share. Peripheral or software compatibility alone does not count a host as a standard computer.

### Financial scope

Revenue is complete offerings sold times dated retail. Contribution deducts recorded recurring supply costs and the dealer margin on retail (25% hardware, 35% packaged software, none on services). The model measures the US Logix programme at transfer prices and excludes external chip profits, clone royalties without priced contracts, independent publisher income, Adam's securities portfolio and unrealised equity valuations.

Cumulative operating earnings start with an $11.3m pre-launch development, organisation and launch expense; with the first half of 1978 this is $13.0m to June 1978, built bottom-up from staff numbers and the launch campaign. Deduct separately budgeted fixed operations, a variable 14% of retail for programme administration, selling, logistics and ongoing development, and promotional purchase credits. Expected redemption is 35% of qualifying standalone Academy enrolments, once per course sale: half tuition for Fundamentals, $150 for the other three. This is a period-average proxy for redemption timing. Recurring service fulfilment, manufacturing overhead and channel fees are already charged in the pricing model. Fixed programme expenses cover central staff, marketing/Academy infrastructure and engineering outside unit fulfilment. The annual 1981 envelope includes Team engineering; its development provision is not added twice.

Capital employed starts at $4.5m for plant, tooling, Academy sites and laboratories to the end of 1977; with the 1978 first-half addition this is $6.5m before launch (same evidence file). Subsequent capital additions follow the annual budget in the assumptions, split equally between halves. Add one quarter of inventory at the half-year supply-cost run rate as a working-capital proxy for advance funding; release/revalue this balance each period. The denominator is contributed programme capital plus this inventory requirement. The numerator is cumulative operating earnings before financing and tax. Capital additions enter the denominator; normal factory depreciation is already loaded in recurring cost. ROI is a nominal cumulative return, not annualised IRR, enterprise valuation or Adam's personal return. The foundation's $251.6m 1977 portfolio value is not a record of capital invested in this programme. Budgets, SKU demand, conversion, spending and factory loading remain assumptions. Actual cost accounts and end-customer sales are unavailable.

The Logix public offering finances the company. The shareholder buyout transfers ownership. Neither transaction earns operating income. Adam’s trading gains and AION Labs’ independently financed semiconductor investments are outside this programme. Development projects enter sales only when the foundation defines a released commercial offering.

### Price positions

`node tools/price-scenarios.js <launch date> <first year> <last year> <product id> ...` runs the sales model four times for the computers named, each at a different price position: P1 to P4 at 20%, 40%, 60% and 80% of the way from break-even to the comparable rival system (`--positions=` gives other positions). Later prices of the same offering keep their proportion to the launch price. For each computer it prints the price, the profit per unit, the units and the profit of the first year; then the computers' units, all Logix computers, retail sales, margin and the Logix result over the years asked for. It writes nothing. Run it for each computer alone and for all together. The author chooses a position for each computer from the tables.

The positions show direction and rough size only. Logix's share moves with value for money against the rival system through the price elasticity, within limits; from 1981 the older method hardly reacts to price. With an elasticity of 2.7 the December 1979 computers lose half their units at a price 43% higher, and the higher price still earns slightly more: after the dealer's 25% and the 14% of retail for selling and administration, the most profitable price at that elasticity is about 2.6 times cost, above the cap of 2.25. With the 20% dealer margin from July 1980 it is about 2.4 times cost, and about 2.3 times at the 1981 elasticity. Pricing below it is a choice for market share. The most profitable price falls to about 1.75 times cost at an elasticity of 7.5 with the 20% margin.

### Reproduction

Run `npm run calculate:sales` after updating prices or scenario inputs, followed by `npm run validate:calculation`. The generator writes all three scenarios to annual_sales.json and all 14 half-years per scenario to sales_forecast.json. Sum only one scenario and a single unit convention. The calculation does not modify foundation records or the authorisation queue.

## OEM sales and the AION Labs statement

OEM offerings are foundation products with the category `oem_component` or `oem_licence`. They are released by an event alone, have no retail launch campaign, and are left out of the retail cost, price and sales files.

`oem_assumptions.json` holds, for each OEM line, the units sold to makers outside the Logix family and the price rule: a market price per year for commodity memory, or a multiple of cost for chips only AION Labs makes. `node tools/generate-oem.js` writes `oem_sales.json` with two parts:

- **Lines:** units, price, cost, revenue and profit per line and year.
- **Statement:** for AION Labs per year, revenue from outside makers and from Logix (Logix's chip use is taken from the bills of materials and the baseline sales estimate), the cost of the chips, wafers used against the line's capacity, the unused share of the factory's fixed cost, development and administration, and the result. `wafers_over_capacity` shows where demand exceeds the factory.

Commodity memory is split by destination (`destinations`): half to US buyers, who pay the US duty, so AION Labs keeps the market price less the duty; 15% to the United Kingdom and 35% to the other EEC countries, duty-free, at 10% above the US price because American and Japanese chips pay 17% duty there. Each memory line reports units, duty and net price per destination. Chips only AION Labs makes are not split; their buyer pays any duty.

`aion_software` adds a yearly statement of AION Software's product business to the same file (`aion_software_statement`): the margin on its own programs after the dealer's 35% and the package cost, the margin on editions sold through another maker's shops (Abacus for the Tandy Model II), development cost and the result. With `tax_rate_by_year` the statement also shows company tax (British corporation tax at 52%, after earlier losses are set against the profit) and the result after tax.

The model covers 16 Kbit memory and the FlexiBUS controllers for 1977–81. Later lines are added launch by launch. The statement does not yet feed the company valuation.

## Equity valuations

The June and December series values the entire common equity of each company in nominal USD. The ledger multiplies that value by Adam’s economic fraction at the reporting date. Transactions determine ownership whenever available, including the complete 1984 Logix exit. The private estimates represent a central scenario. Their uncertainty is greatest before commercial releases and after the US sales forecast ends in 1984.

| Company | Valuation inputs | Ownership |
| --- | --- | --- |
| Logix | Prelaunch estimates grow from paid-in capital of $0.5m in December 1974 to $14m in December 1977. From launch use trailing modeled retail sales and a multiple calibrated to the $3.75bn pre-IPO valuation divided by full-year 1984 sales. Keep the $14m prelaunch floor. December 1984 uses the $4.412bn post-issue price. | 90% at founding under the founding agreement, with Comstock holding 10% founder shares. Apply the recorded 1978 transfer of 20%, the 1982 grant, the dilution and the November 1984 sale. |
| AION Labs | 12 times scenario normalized annual earnings, in millions: 0.0625 (1974, so that the value equals the $0.75m paid in at founding), 0.5 (1976), 2 (1978), 8 (1980), 75 (1984), 140 (1986), 300 (1989). These estimates reflect the transition from pilot silicon to memory production and later processor and graphics releases. | 100% under the founding agreement. |
| AION Software | 12 times estimated earnings, in millions: 0.45 (1975), 1.5 (1978), 5 (1980), 32 (1984), 85 (1989). Contract services give way to a larger licensing business. | 70% at the CAP acquisition. Letwin’s unexercised option creates no issued stake. |
| DRI | 10 times estimated earnings, in millions: 0.0833 (1974, so that the value equals the $0.833m implied by $250,000 for 30%), 0.5 (1978), 4 (1981), 8 (1984), 12 (1989). Later growth moderates as Kinetix expands. | 30% fully diluted as an economic proxy under the founding agreement. |

Private earnings figures are assumptions about sustainable profits, including development potential at founding. Standalone audited earnings are unavailable. Intervening dates use constant compound growth between December anchors. Estimates are rounded to the nearest $1,000. The Logix multiple uses later IPO information retrospectively. Generate the series with `node tools/generate-equity-valuations.js` after revising the forecasts or assumptions.

## Adam's ledger: posting rules

`node tools/adam-portfolio.js [first year] [last year]` prints Adam's trading portfolio at the end of each month from the ledger records, with the lowest month of each year. A yearly entry (a year's trading gain, a year's loan) is spread evenly over the twelve months; an entry dated by an event falls in the month of that event. From 1980 a month below USD 400 million is marked and the run ends with a warning for the author. It writes nothing.

- Use nominal USD and positive integer cents on both sides. Each side can have multiple postings. Sum with exact integer arithmetic and require equal totals. The account field uses stable identifiers from the schema. Group owned assets, liabilities, opening equity, income and expenses by their prefix. Distinct asset accounts identify the holding being acquired or sold.
- Accept one time object. A literal calendar year, month or day follows the common date convention. An event anchor uses e.g. `{"value":"event.logix_separation_1984","precision":"event"}` and resolves against the current event. A missing event or unresolved date prevents booking. Annual postings count in the closing year balance. For a midyear query, report unresolved within-period activity separately until the whole recorded period has elapsed.
- Validate unique transaction IDs, existing owner and source records, nonblank descriptions, unique parameter keys and resolution of every local `{key}`. Render the narrative using the existing substitution convention. The postings supply the authoritative amounts. Render them alongside the narrative. Use sources for traceability and check for duplicate economic activity even when two records cite different sources.
- Derive a closing asset account balance as cumulative debits less credits. Liability balances use credits less debits. Personal net assets at carrying value equal total assets less liabilities. Keep cash, trading portfolio, private-company investments, income and expenses visible separately. Record a supported opening position once per account at the start of coverage. Mark balances incomplete for holdings whose opening amounts remain unknown. Share percentages and market valuations require independent evidence.
- For corrections, authorize a replacement through Changes confirm. For a real subsequent refund, repayment or reversal, book a new dated entry. Derive subtotals and closing balances in the calculation layer. Use published story totals as reconciliation checks.
