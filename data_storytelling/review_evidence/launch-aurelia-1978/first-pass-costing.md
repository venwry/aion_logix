# Aurelia launch, step 5: first-pass cost and price

Prepared 9 December 2026 on foundation commit e8e8e5f (all seven Aurelia proposals authorized). Calculation layer only; nothing here needs Changes confirm.

## What changed in the calculation

- **Dealer margin.** A share of retail value, as in the authorized ComputerLand clause: 25% on computers, bundles and other hardware, 35% on packaged software. The former fee of 20% of manufacturing cost is retired.
- **Services.** No dealer margin on separately sold services (support plans, Academy courses, developer licence). This is my choice: the agreement covers hardware and packaged software only, and Logix and the Academy deliver the services. To reverse it, set `channel_policy.dealer_margin_of_retail.service` in `product_pricing_assumptions.json` and regenerate.
- **Retail rule.** Halfway between break-even and the comparison basket. Because the margin depends on retail, this solves to retail = (basket + cost) / (2 − margin).
- **Cap.** Twice manufacturing cost, except packaged software (author decision).
- **Floor.** No offering is priced below break-even, cost / (1 − margin) (author decision on self-funding). Before the floor, 55 product-dates across eight peripherals had a negative contribution.
- **New chip.** `base_part.aurelia_scanout_chip` has a cost entry; both video chips use a package-and-test allowance of USD 3.50.
- **Three corrected allowances.** The floppy controller sets of the computer and the FlexiDisk and the keyboard scan controller were each costed at USD 2, a default copied from an unrelated part ("roller"). Now USD 32 (FD1771 about 25, separator and buffers about 7) and USD 9 (8048-family microcontroller). These are estimates; no quotation was found.
- Pricing model version 1.1.0. Costs, RAM scenarios, prices, sales and valuations regenerated.

## Result at 15 June 1978 (nominal USD)

| Offering | Cost | Dealer | Break-even | Basket | Retail | Contribution | Note |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Aurelia Monochrome system | 910.51 | 455.26 | 1,365.77 | 3,550 | 1,821.02 | 455.25 | cap |
| Aurelia Color system | 976.29 | 488.15 | 1,464.44 | 3,950 | 1,952.58 | 488.14 | cap |
| Aurelia Small-business accounting | 1,344.66 | 672.33 | 2,016.99 | 5,125 | 2,689.32 | 672.33 | cap |
| FlexiDisk | 306.78 | 128.82 | 435.60 | 595 | 515.30 | 79.70 | |
| FlexiBUS keyboard | 113.73 | 37.91 | 151.64 | 150 | 151.65 | 0.01 | floor |
| Abacus 1.x | 14.67 | 34.93 | 49.60 | 150 | 99.80 | 50.20 | no cap |
| AION C IDE | 18.17 | 46.28 | 64.45 | 200 | 132.22 | 67.77 | no cap |
| Business Tools | 33.57 | 70.76 | 104.33 | 300 | 202.16 | 97.83 | no cap |

All offerings and dates are in `data_calculation/product_pricing.json`.

Baseline sales are unchanged at 19,696 computers in 1978 and 58,549 in 1979, because the system prices stay at the cap and well under the basket. Modelled cumulative Logix earnings reach zero in the first half of 1979 (previously the second half of 1978), since the dealer now keeps 25% of retail instead of about 10%.

## Low confidence

- Bought-in parts are engineering allowances, not quotations: USD 575 of the USD 911 system cost. The Shugart SA400 is taken at USD 180; its only sourced price is USD 390 to manufacturers at introduction in 1976. The Ball display at USD 38 and the Sony assembly at USD 135 are unsourced.
- AION chip costs load the wafer cost at 444,000 good DRAMs a month, the volume of the removed 10,000-computer case. At the estimated volume the fixed cost per chip is higher. This is the main input for the re-costing step.
- Every comparison basket is a planning estimate. The Monochrome basket of USD 3,550 is not a matched 1978 quotation.
- Software unit cost is media and manuals only; development is recovered from contribution in the company statements.

## Found, not fixed

- Six November 1984 offerings have no comparison profile and no retail price (`aion_graphics_256kib`, `berenice_light`, `corinna_light`, `flexibus_wireless_input`, `network_switch_8`, `network_switch_16`). One calculation test fails for this reason. They belong to the 1984 launches.

## Validation

`node tools/validate-calculation.js`: passed (with the local stand-in for the schema library). Calculation files checked against their schemas with Python jsonschema: 0 errors. `node --test tests/calculation/*.test.js`: 23 pass, 1 fails for the reason above; before these changes 6 failed on stale files. Browser tests not run.
