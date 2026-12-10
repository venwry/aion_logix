# Aurelia launch, step 7: sales estimate — analysis before decision

Prepared 9 December 2026. Nothing in the calculation layer is changed by this note.

## What the model says now

Baseline: 19,696 Aurelia computers in 1978 (from 14 June) and 58,146 in 1979, at about USD 2,035–2,240 a system. That is USD 39.7 million at retail in the second half of 1978.

## Checks against history

| Fact | Source |
| --- | --- |
| Apple sold 25,000 Apple IIs in 1978; its 1978 sales were USD 15–17.5 million. | Time, "Shiny Apple" (https://time.com/archive/6846259/business-shiny-apple); Business Week, 16 April 1979 (https://tech-insider.org/personal-computers/research/1979/0416.html) |
| Radio Shack sold about 100,000 TRS-80s in 1978 through about 3,500 stores. | https://carleton.ca/scs/vintage-computing/item/vin216/ ; https://lowendmac.com/2015/radio-shacks-original-trs-80-family-of-computers/ |
| ComputerLand: 24 stores and USD 1.5 million of sales in 1977; 147 stores and USD 75 million in 1980. | https://www.encyclopedia.com/books/politics-and-business-magazines/computerland-corp |
| More than 500 stores sold microcomputers in the United States by July 1977. | https://atariarchives.org/deli/entering_the_store_age.php |
| Apple had over 180 dealers in 1977. | Apple private placement memorandum, Computer History Museum 102724802 |

Findings:

1. **The market baseline is low.** The model takes 125,000 US computers for 1978. Tandy and Apple alone sold about 125,000. With Commodore, S-100 and other makers, about 175,000 is a better working figure (my estimate).
2. **The 1978 volume is not credible.** In six and a half months Logix would take twice Apple's whole-year revenue, starting with no dealers.
3. **The recorded channel cannot carry it.** ComputerLand had perhaps 50 stores on average in the second half of 1978. In 1980 a ComputerLand store bought about USD 0.5 million a year across all brands. 17,000 Aurelias through 50 stores in half a year is about USD 500,000 per store at wholesale, more than a store's whole annual trade two years later.

## Channel-based estimate

Assumptions, all mine: ComputerLand averages 50 stores in the second half of 1978 and 80 in 1979; a store sells 10 Aurelias a month in 1978 and 14 in 1979, helped by Logix carrying the stock; an Academy city sells 60 a month in 1978 (five cities) and 90 in 1979 (eight cities); an independent dealer sells 5 a month in 1978 and 6 in 1979.

| Case | Channel | 1978 | 1979 |
| --- | --- | ---: | ---: |
| A | As recorded: ComputerLand and the Academy | about 5,200 | about 22,000 |
| B | A plus independent dealers (150 signed by late 1978, 300 on average in 1979) | about 8,200 | about 44,000 |
| Model today | Market share model without a channel limit | 19,696 | 58,146 |

Demand is not the limit in either case: a complete system with disk, display, CP/M and a spreadsheet at about USD 2,000 has no equal in 1978. The limit is how many places can demonstrate and sell it.

## Consequences of a lower estimate

- Logix's own memory need falls to about a tenth of the line in 1978, so outside memory sales matter even more for AION Labs.
- The San Jose plant and the disk supply are sized for about 700–3,500 computers a month in 1978–79, not 10,000.
- Logix's break-even moves later, so Adam lends more and for longer.
- The standard spreads more slowly in 1978–79 unless the dealer base is opened.

## Recommendation

Case B: Logix signs independent dealers from the launch, on the same terms as ComputerLand (the agreement is already non-exclusive). Mid case 8,000 computers in 1978 and 42,000 in 1979, with low and high cases of 5,000/22,000 and 11,000/55,000. It needs one foundation change, an event or agreement opening the channel to independent dealers, and a channel limit in the sales model for 1978–79.

## Addendum: could hype lift a store to three sales a day? (9 December 2026)

Author question: with "a computer like no other", Abacus as the killer application and a price far below an equivalent Apple, could ComputerLand stores sell more than three a day instead of three a week?

Analogues:

| Case | What happened | Source |
| --- | --- | --- |
| Osborne 1 (1981), a complete system with bundled software at a breakthrough price | 11,000 units in the first eight months, 50,000 on backorder, peak of 10,000 a month about a year later | https://en.wikipedia.org/wiki/Osborne_Computer_Corporation |
| VisiCalc (1979), the first killer application | 1,293, 1,077, 1,888 and 1,903 copies in its first four months; more than a quarter of Apple IIs sold in 1979 were reportedly bought for it | https://benlo.com/visicalc/visicalc4.html ; https://en.wikipedia.org/wiki/VisiCalc |
| IBM PC (1981), with the IBM name | fewer than 100,000 in the first year | https://fr.slideshare.net/posselist/40-years-later-lessons-from-the-rise-and-quick-decline-of-the-first-killer-app |

Arithmetic: three a day in 50 ComputerLand stores from 14 June is about 25,000 computers in 1978 from that chain alone, equal to Apple's whole year and about a seventh of the US market in units.

Assessment (judgement, not measurement): a chain average of three a day in 1978 is very unlikely, under 5%. An average of one a day by the second half of 1979 is plausible in a hype case, perhaps 30–40%. Three a day is plausible for flagship stores in peak weeks. Reasons: even a killer application spreads over months; the ticket price of about USD 2,035 is above Apple's entry price of USD 1,298 and far above the TRS-80's USD 599, although far below an equivalent Apple configuration; a first-time business buyer needs hours of demonstration; in June 1978 there is no installed base to spread the word. In Logix's favour: heavy advertising, the Academy's try-before-buy courses, a complete package, dealer stock financed by Logix, and Adam's ability to repeat a failed launch.

Hype case, by analogy with the Osborne 1: about 11,000 computers in 1978 and about 55,000 in 1979, reaching 6,000–8,000 a month late in 1979. Because the story records the course that succeeded, this high case can be taken as the story's single estimate.

## Decision and result (9 December 2026)

Author decision: use the hype case, about 11,000 computers in 1978 and 55,000 in 1979, with independent dealers added to the story.

Foundation: proposal `change.aurelia_independent_dealers` adds one event, the opening of the dealer programme to independent stores on 8 June 1978, owned by the Aurelia partnership process. Terms stay in the ComputerLand agreement. Schema 0 errors; accepted by the server approval code.

Calculation (`sales_assumptions.json`, `tools/generate-sales.js`):

- 1978 US market baseline 125,000 → 175,000.
- `logix_channel_limit`: Logix computers capped per half-year. Baseline 600, 10,400, 22,000 and 33,000 for the four halves of 1978–79; conservative 8,000 and 42,000 a year; upside 14,000 and 65,000.
- `attach_rates_per_new_computer`, through December 1979: Abacus 0.45, Business Tools 0.20, AION C IDE 0.04, Developer Package 0.04 separate purchases per new computer. The earlier weight-based split sold more C compilers than spreadsheets.

Baseline result: 11,000 computers in 1978 and 53,730 in 1979 (the second half of 1979 falls just under its cap). By offering:

| Offering | 1978 | 1979 |
| --- | ---: | ---: |
| Aurelia Monochrome system | 3,399 | 14,563 |
| Aurelia Color system | 3,239 | 14,138 |
| Office productivity bundle | 1,528 | 6,832 |
| C development bundle | 1,509 | 6,826 |
| Small-business accounting bundle | 1,325 | 5,798 |
| Abacus 1.x, sold separately | 4,719 | 24,179 |
| Business Tools, sold separately | 2,097 | 10,746 |
| AION C IDE, sold separately | 419 | 2,149 |
| Developer Package | 419 | 2,149 |
| FlexiDisk | 589 | 1,809 |
| FlexiPrint40 | 981 | 2,955 |
| Monochrome Monitor I | 875 | 2,510 |
| Color Monitor I | 700 | 2,115 |
| FlexiBUS keyboard | 1,006 | 2,625 |
| CP/M cartridge | 1,899 | 5,441 |
| Academy courses, all five | 1,126 | 5,545 |

Modelled cumulative Logix earnings: −6.6 million at the end of 1978, −3.2 million in mid-1979, +3.4 million at the end of 1979.

Still weak: the three bundles share buyers equally by weight, so the C development bundle takes about 14% of systems, which is too many for 1978. The separately sold keyboard, monitors and CP/M cartridge have no obvious buyer in 1978, when every system already includes them. Both come from the model's add-on pool and should be reviewed with the product list in the baseline step.

## Addendum: offering corrections (10 December 2026)

Author decisions: make the C development bundle's share realistic, and remove the separately sold keyboard, monitors and CP/M cartridge from the offering.

**C development bundle.** The generic bundle weight gave it about 14% of systems. `system_mix_weights` in the sales assumptions now sets its weight to 0.14 (was 0.55), which gives 433 of 11,000 systems in 1978 (3.9%) and 1,969 in 1979. With the separately sold C IDE at 4% of new computers, about 8% of buyers program in C. Both figures are estimates; no measured share of programmers among 1978 buyers was found. The Berenice development bundle uses the same weight so the two families do not diverge before that launch is reviewed.

**Keyboard, monitors, CP/M cartridge.** Proposal `change.aurelia_launch_offering_trim`:

- The CP/M cartridge offering is removed. Every Aurelia and Berenice system includes the cartridge and nothing later needs it on its own. The 1981 networking cartridge stays.
- The keyboard and the two Monitor I offerings are not removed but start at NCC 1979 (4 June 1979). Chosen on the author's behalf, for two reasons found in the records: from that day the S-100 FlexiBUS interface and the S-100 and Apple II video cards give owners of other computers a reason to buy a Logix keyboard or digital monitor, and nineteen external-product records (thirteen terminals, two monitors, one keyboard and three vendor variants) compare against these offerings from 1979. Removing them completely needs a second proposal that rewrites those nineteen records and leaves card buyers without a Logix keyboard or monitor until the third-party variants of 1980.

Effect on the baseline once the proposal is authorized and the calculation regenerated (figures from a staged copy): 11,000 computers in 1978 and 53,685 in 1979, unchanged. The hardware add-on pool of 0.55 per new computer is then shared by the two remaining 1978 peripherals: FlexiDisk 2,269 (21% of buyers) and FlexiPrint40 3,781 (34%; the accounting bundle adds a printer for another 14%). Modelled Logix earnings: USD -6.5 million at the end of 1978 and USD +3.6 million at the end of 1979. Until authorization the published calculation still contains the four separately sold items.

After authorization one calculation input must follow: the `operations` entry for `product.software_cpm_aurelia` in the cost assumptions is removed, otherwise the calculation validator reports an unknown cost input.

## Addendum: keyboard and Monitor I removed from the product list (10 December 2026, later the same day)

The first offering proposal was authorized (CP/M cartridge removed; keyboard and monitors moved to NCC 1979). The author then decided that the keyboard and the two Monitor I offerings leave the product list entirely: they remain devices inside Aurelia systems, and separately sold keyboards and monitors are left to other makers. Proposal `change.keyboard_monitor_offerings_removed` removes the three products and the comparison rows that pointed at them in eighteen external-product records. The Netronics ASCII keyboard had no other row and is compared with the S-100 FlexiBUS interface instead (wording mine).

Consequences:

- From June 1979 the S-100 and Apple II cards are sold without a Logix keyboard or Monitor I to go with them. The first compatible keyboard and monitors from other makers are recorded for March to May 1980 (Netronics, Leedex, Sanyo). The 1979 card sales in the model do not take this gap into account; it belongs to the NCC 1979 launch review.
- Monitor II (mono and colour, December 1979) is still on the product list. The same reasoning may apply; left for the Berenice review.
- After authorization the three `operations` entries for these products are removed from the cost assumptions and the calculation regenerated. On a staged copy the baseline stays at 11,000 computers in 1978 and 53,685 in 1979; 1983 has 102 baseline offerings (the sales test pins this count).
