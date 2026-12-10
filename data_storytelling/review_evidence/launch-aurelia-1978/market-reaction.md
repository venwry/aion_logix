# Aurelia launch, step 10: market reaction

Date: 10 December 2026. Status: analysis for decision. It covers the reaction to Aurelia from June 1978 to the Berenice launch of December 1979; later reactions belong to later launches.

## 1. What the market sees

A complete business computer with disk drive, monitor, CP/M and a spreadsheet at USD 2,289 (colour 2,519), about a third below an equivalent configuration from anyone else, sold through ComputerLand and independent dealers with a training school behind it. Baseline sales: 11,000 in 1978 and 53,359 in 1979.

For scale: Apple sold 7,600 computers in its fiscal year 1978 and 35,100 in fiscal 1979 (to 30 September), and 78,000 in fiscal 1980. Aurelia in 1979 is therefore about one and a half times the historical Apple II.

## 2. Recorded reactions and whether they still fit

| Reaction | Recorded | Verdict |
| --- | --- | --- |
| Apple: recruits business software (July 1978), dealer demonstrations (September 1978), Peachtree accounting (January 1979), business promotions (April 1979), successor compatibility review (September 1979) | five market responses | Fits. The dates follow the launch by five weeks and more, and no VisiCalc or Apple III is pulled forward. |
| Tandy: Model II cooperation, talks November 1978, agreement 27 November 1978, release 15 October 1979 | seven market responses and one agreement | Fits. Talks start after five months of visible dealer sales. |
| Independent peripheral makers | one summary response (September 1980) and 40 vendor offerings from November 1979 | Fits, with the changes in section 4. |

## 3. Reactions that are missing

1. **S-100 and CP/M system makers.** They are the suppliers hit hardest: a CP/M system from Cromemco, North Star, Vector, IMSAI or Processor Technology with terminal and disk cost well above Aurelia, and Aurelia runs the same operating system. No reaction is recorded before the S-100 cards of June 1979 and the clone agreements of 1981–82. Plausible reaction in the second half of 1978: price cuts on complete systems, a turn to multi-user and hard-disk configurations Aurelia does not offer, and early interest in the S-100 FlexiBUS interface. Processor Technology ceased operations in May 1979 and IMSAI filed for bankruptcy in October 1979 in real history; Aurelia makes both more likely, not less, and the story need not move either date.
2. **Memory makers.** AION Labs sells about 3.5 million 16 Kbit DRAMs outside in 1978 and 8.5 million in 1979 at 15% under the market. A new British supplier at that volume and price will be noticed by Mostek, Intel, Texas Instruments and the Japanese makers and by large buyers, who will ask to qualify it. This raises attention on the Cambridge process, which bears on Adam's secrecy rule. Nothing is recorded. The size of the 1978–79 market could not be verified, so the share AION takes is unknown.
3. **Prices.** No price reaction of any competitor is recorded, and the comparison baskets in the pricing model follow historical prices (3,550 → 3,110 → 2,730 for the Monochrome configuration). With Aurelia a third below, competitors would cut faster than history. The cap sets Aurelia's own price until mid-1980, so its price is unaffected until then; its advantage narrows, which the model's weak price response would show as a few per cent of units.
4. **Commodore, Atari, Texas Instruments.** No reaction needed: they sell to homes and schools, and Logix sells in the US only, so Commodore's European business is untouched.

**Inconsistency in the sales model.** It gives Apple 37,099 computers in calendar 1979, slightly more than Apple really sold without Aurelia in the market, and 64,289 in 1980 against 78,000 real. Losing no sales in 1979 to a cheaper and better-equipped business computer is not plausible. Apple's 1979 weight in the vendor table should be lower by roughly a fifth (my estimate); the buyers go to Logix only up to the dealer limit, the rest to other vendors, so Logix's own figures barely change.

## 4. Peripherals

### Threshold of 60%

The existing assessment (`review_evidence/aurelia-vendor-variants/assessment.json`) rates 201 peripherals and selected those at 70% or more: 46 records, 40 offerings. No product lies between 60% and 70%; the nearest group is 60 products at 57.5%. Lowering the threshold to 60% therefore selects nothing new.

### Re-assessment

The assessment assumed strong Aurelia sales and full interface help; both still hold. What changed since: Logix no longer sells keyboards or Monitor I separately, treats printers as a launch-only line, and AION Labs sells controllers to other makers. I went through the groups below 70%:

| Group | Old | New | Reason |
| --- | ---: | ---: | --- |
| Leedex monitor, Sanyo monitor, Netronics keyboard (already selected) | 82.5 / 72.5 / 77.5 | higher; release earlier | Logix has left the field. Leedex and Netronics can ship in November 1979 instead of March 1980, six months after the programme, with Logix's help now a priority. Sanyo stays at May 1980. |
| Micropolis 1015-II disk subsystem | 55 | 62.5 | Logix storage stays single-density and thin-margin; a higher-capacity subsystem sold by Micropolis has clear room. Passes 60%. |
| Texas Instruments 810 printer | 57.5 | 57.5 | Logix leaving printers helps, but the Centronics bridge already connects it; a TI-branded variant is not needed. |
| PerSci, North Star disk systems | 57.5 | 57.5 | The Morrow 8-inch system and Percom 5¼-inch system already cover the need; North Star's own computers compete. |
| Tandy peripherals (11) | 57.5 | 57.5 | Tandy sells through its own shops for its own computers. |
| Heath, SWTPC, Percom, Micro Works and others: products that are not the vendor's selected project (about 35) | 57.5 | 57.5 | Host-specific cards and terminals; nothing has changed for them. |
| Terminal makers' monitor derivatives | 30–42.5 | about 45–50 | Logix leaving monitors helps, but Leedex and Sanyo are there first. Still under 60%. |
| Cromemco, Vector, Matrox, Atari, HUH | 50–55 | unchanged | Host expansion boards. |

Result: one new offering (Micropolis) and two earlier release dates. The gap in which S-100 and Apple II card buyers find no keyboard or monitor shrinks from nine months to five (June to November 1979).

### Further devices as a quota

The catalogue is a sample of the 1977–79 market. Of its 177 applicable products, 47 are now selected (27%). Assuming the same rate for makers outside the catalogue, about 20 further compatible devices appear by the end of 1980, in addition to the 41 recorded. At 60% using AION controllers and ROMs, and about 0.4 third-party devices sold per Aurelia in use per year, AION sells roughly 25,000–30,000 controllers to other makers in 1980, worth under USD 0.5 million. That is too small to change AION Labs' finances, so I would not model the quota beyond this note.

## 5. FlexiPrint40

Recorded third-party printer options: the Centronics bridge (November 1979), Epson TX-80 (January 1980), Anadex (February), two IDS models and Qume (March), Comprint, Heath H14 and SWTPC PR-40 (April), Diablo and NEC (May 1980). By the Corinna launch of 19 May 1980 eleven are on sale, among them a direct 40-column equivalent.

Recommended end of FlexiPrint40: the Corinna launch, 19 May 1980.

Two obstacles:

- A product record has no field for the end of sales, and the sales model sells every product forever with a slow decline. An end date needs either a schema change or, without one, an event ("FlexiPrint40 leaves the price list") plus an end-of-sales table in the sales assumptions that points at it.
- Six later offerings include a FlexiPrint40: the accounting bundles of Aurelia, Berenice and Corinna and three 1981 systems. They need another printer or none. That belongs to those launch reviews.

## 6. Sources

- Apple unit sales by fiscal year: https://www.oreilly.com/library/view/fire-in-the/9781680500455/f_0057.html ; https://www.apple2history.org/?p=365 ; https://oldcomputers.net/appleii.html
- Apple II Plus, June 1979: https://en.wikipedia.org/wiki/Apple_II
- Processor Technology, May 1979: https://en.wikipedia.org/wiki/Processor_Technology
- IMSAI, October 1979: https://en.wikipedia.org/wiki/IMS_Associates,_Inc.

## 7. Not verified

- World shipments of 16 Kbit DRAMs in 1978 and 1979, and so AION's share.
- Calendar-year (not fiscal-year) Apple sales; one 1979 magazine figure of 25,000 for 1978 conflicts with Apple's 7,600 for fiscal 1978.
- 1978 prices of complete S-100 CP/M systems; the statement that they cost well above Aurelia rests on the comparison baskets already in the pricing model.
- Every probability and release date for vendor offerings is a judgment, as in the original assessment.

## 8. Decisions of 10 December 2026 and what was done

The author accepted all four recommendations.

1. Proposal `change.aurelia_wider_market_reaction`: two market responses with their events and one small process (CP/M system makers, October 1978; memory buyers and makers, March 1979). Texas Instruments stands for the established memory makers because Mostek and Intel are not actors in the foundation; the text says "such as". The second event also records that AION Labs admits customer auditors to test and reliability areas only.
2. Sales model: Apple's vendor weight lowered from 20 to 16 for 1979 and from 22 to 18 for 1980. Apple then sells about 30,600 computers in 1979 and 54,100 in 1980 in the baseline. Logix: 11,000 in 1978 and 54,056 in 1979.
3. Proposal `change.aurelia_vendor_offerings_reassessed`: Leedex monitor and Netronics keyboard move from March 1980 to November 1979 (the two offerings and their three source records); new offering `external_product.micropolis_disk_aurelia` for August 1980 with a link from the Micropolis 1015-II record. Its text follows the Percom disk offering.
4. Proposal `change.flexiprint40_end_of_sale`: a decision added to the Corinna launch event. The sales assumptions (`sales_end`) point at that event; FlexiPrint40 sells 6,463 units in 1979, 1,300 in 1980 and none afterwards.
