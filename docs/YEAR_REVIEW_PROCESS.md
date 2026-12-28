# Year review process

The foundation is reviewed one story year at a time, in order. A year is opened once, each product launch in it is reviewed in turn, and the year is closed once. A year without a launch has only its opening and its closing. The [editing rules](EDITING_RULES.md) apply throughout; the [calculation guide](CALCULATION_GUIDE.md) describes the cost, price and sales models.

Each step ends with the author's decision. Foundation changes are proposals; calculation inputs are changed directly and reported. Open points that belong to a later year become discussions of that year.

## Steps

| Part | Step | What is done | Result |
| --- | ---: | --- | --- |
| Open the year, once | 1 | **Discussions of the year.** Every discussion carries the year whose review resolves it; Changes confirm lists them by year. Read all discussions of this year. Settle each finding, or move it to the discussion of the later year where it falls due and say why. | Trimmed discussions; a list of what this review must resolve |
| | 2 | **The year outside the products.** Review Adam's enterprises in Europe and Japan, the Polish programme, the research strands and the timeline of every lane for the year, against real history. Check each blueprint that another session left for this year, comment on it, and turn it into proposals once the author is sure. | Proposals on events, processes, actors, agreements and assumptions |
| Each launch of the year | 3 | **Offering.** List what is announced and sold at the launch. Remove offerings that do not serve the company's purpose; check each launch date and campaign link. | Proposals on products |
| | 4 | **Design, parts and cost.** Check each device's composition against what could be built at that date and cost it in the same pass: name real bought-in parts with period prices, choose the cheapest part that does the job, and derive in-house chip costs from wafer cost and yield. Cost is minimised here, whatever the later price. After a design change, check every other product that must still work with it. | Proposals on devices, parts and technology; calculation inputs |
| | 5 | **What must be ready before the launch.** Check that every prerequisite (recruitment, licence, supply, facility) is recorded and falls before the launch, and real people against their real history. Check dealer terms, direct sales, support and training capacity. | Proposals on events, processes, actors, agreements and assumptions |
| | 6 | **Price and sales.** For every computer on sale at the launch, new or continuing, show four price positions (`node tools/price-scenarios.js`): P1 to P4 at 20%, 40%, 60% and 80% of the way from break-even to the comparable rival system. One table per computer, one row per position and one for the price in force: price, profit per unit, units in the launch year, profit in the launch year from that computer, and Logix's result for the year. Add one table with all computers at the same position. The author chooses a position for each computer; a list price never rises, so a position above the price in force keeps that price. Other offerings follow the pricing rules. The final cost, price and sales run follows. | Position tables; author decision; calculation run |
| | 7 | **Market reaction and campaign.** Review how competitors, suppliers, partners and makers of compatible products respond, and whether recorded responses still fit the new numbers. Review the campaign with it: what happens before, during and after the launch event, compared with the strongest campaigns of the period, built on what the products do in use. | Proposals on market responses, external products and the campaign |
| | 8 | **Launch baseline.** Freeze the result of the launch with `node tools/generate-launch-baseline.js <launch>`. | Baseline file |
| Close the year, once | 9 | **Capacity and investment.** Size assembly, chip production and bought-in supply for the high case of the year's launches together. Derive plant, staff and stock, and when the money is needed. If capacity limits sales, return to step 6 of the launch concerned and freeze its baseline again. | Proposals on capabilities and facilities |
| | 10 | **Companies and loans.** Derive the result and cash need of each company of Adam's for the year. Record Adam's loans, one per company per year, and apply the repayment rule. | Proposals on financial transactions |
| | 11 | **Adam's personal year.** Review tax, spending, where he lives, his public role and the payments to his ventures. Check month by month that his trading portfolio keeps its level. | Proposals on financial transactions |
| | 12 | **Close.** Remove what is finished from the year's discussions and move what was not verified or is carried forward into the discussions of the year where it falls due. Update the list of reviewed years below. | No finding left on a closed year |

The price positions show the direction and rough size of the effect of price on sales. The sales model moves Logix's share with value for money against a comparable rival; the strength of that effect is an estimate.

Prices are chosen at a launch before the year's capacity and money are reviewed at its close. A change at the close that alters sales sends the review back to step 6, and the launch baseline is frozen again.

## Rules settled by earlier reviews

- From 1980 Adam's trading portfolio must not fall below USD 400 million in any month; step 11 checks it with `node tools/adam-portfolio.js`, and so does every change that adds a payment; when a month falls below, the author is warned before anything else is done. The level does not shape the plans beforehand: a breach is reported and then mitigated. Where it would, the review resolves it by changing the plans or by extra financing (he may, for one, borrow USD 150 million for one year). If it is left unresolved, the recorded trading gains are no longer realistic and have to be recalculated.
- Later money from Adam is an interest-free loan. A company repays what exceeds its needs for the next half-year. No dividends while a company has no public shareholders.
- Logix peripherals are a start-up line. Logix does not sell keyboards or monitors separately, and its own printers end in May 1980.
- Pricing, margin and experience rules are listed in the [calculation guide](CALCULATION_GUIDE.md#rules-in-force).
- An offering whose launch has not been reviewed may be parked as not yet modelled.

## Reviewed so far

The years 1972 to 1978 and the Aurelia launch of June 1978, including its campaign and Adam's personal years to 1978; the Aurelia64 launch of December 1979, including its campaign, Adam's personal year 1979, AION Software's result and the Poland programme of 1979. The Corinna launch of May 1980, including its campaign, the market reactions, Adam's 1980 account to the launch and the three companies' positions; COMDEX 1980 (Berenice, Corinna Mono HD, Abacus 3.0 and Pulse 3.0), including its campaign, the market reactions, corporate tax and the loan to Logix for 1980, and Adam's 1980 account. NCC 1981 (the network, Corinna Server, Kinetix 1.2, GlyphOS CP/M 2.0 and the Messenger Service), including the price positions of all computers, the 1981 add-on rates, capacity for 1981, its campaign, the market reactions, the 1981 loans and Adam's 1981 account. The Team Edition launch of November 1981 is being finished under the earlier launch-by-launch method. The yearly process below starts with 1982; nothing from 1982 onward has been through it.
