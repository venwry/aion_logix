# Launch review process

The foundation is reviewed one product launch at a time, in story order. A launch review covers everything from the previous launch up to and including this one: the offering, the people and agreements behind it, its cost and price, its sales, the capacity and money it needs, the market's reaction and the campaign. The [editing rules](EDITING_RULES.md) apply throughout; the [calculation guide](CALCULATION_GUIDE.md) describes the cost, price and sales models.

Each step ends with the author's decision. Foundation changes are proposals; calculation inputs are changed directly and reported. Open points that belong to a later launch become discussions.

## Steps

| Step | What is done | Result |
| ---: | --- | --- |
| 1 | **Discussions of the launch.** Every discussion is tied to the launch whose review resolves it; Changes confirm lists them by launch date. Read all discussions of this launch: its working list, its open points and its record backlogs (parts, devices and software, story records). Settle each finding, or move it to the discussion of the later launch where it falls due and say why. | Trimmed discussions; a list of what this review must resolve |
| 2 | **Offering.** List what is announced and sold at the launch. Remove offerings that do not serve the company's purpose; check each launch date and campaign link. | Proposals on products |
| 3 | **Design, parts and cost.** Check each device's composition against what could be built at that date and cost it in the same pass: name real bought-in parts with period prices, choose the cheapest part that does the job, and derive in-house chip costs from wafer cost and yield. Cost is minimised here, whatever the later price. After a design change, check every other product that must still work with it. | Proposals on devices, parts and technology; calculation inputs |
| 4 | **People, agreements, channel and timeline.** Check that every prerequisite (recruitment, licence, supply, facility) is recorded and falls before the launch, and real people against their real history. Check dealer terms, direct sales, support and training capacity. | Proposals on events, processes, actors, agreements and assumptions |
| 5 | **Price and sales.** For every computer on sale at the launch, new or continuing, show four price positions (`node tools/price-scenarios.js`): P1 to P4 at 20%, 40%, 60% and 80% of the way from break-even to the comparable rival system. One table per computer, one row per position and one for the price in force: price, profit per unit, units in the launch year, profit in the launch year from that computer, and Logix's result for the year. Add one table with all computers at the same position. The author chooses a position for each computer; a list price never rises, so a position above the price in force keeps that price. Other offerings follow the pricing rules. The final cost, price and sales run follows. | Position tables; author decision; calculation run |
| 6 | **Capacity and investment.** Size assembly, chip production and bought-in supply for the high case. Derive plant, staff and stock, and when the money is needed. If capacity limits sales, return to step 5. | Proposals on capabilities and facilities |
| 7 | **Market reaction and campaign.** Review how competitors, suppliers, partners and makers of compatible products respond, and whether recorded responses still fit the new numbers. Review the campaign with it: what happens before, during and after the launch event, compared with the strongest campaigns of the period, built on what the products do in use. | Proposals on market responses, external products and the campaign |
| 8 | **Finance and baseline.** Derive the result and cash need of each company (Logix, AION Labs, AION Software). Record Adam's loans, one per company per year, and apply the repayment rule. Review Adam's personal year up to the launch (tax, spending, where he lives, public role) and check his account never runs short. Freeze the result with `node tools/generate-launch-baseline.js <launch>`. Close the discussions of the launch: remove what is finished, and move what was not verified or is carried forward into the discussions of the next launch where it falls due. | Proposals on financial transactions; baseline file; no finding left on a closed launch |

The price positions show the direction and rough size of the effect of price on sales. The sales model moves Logix's share with value for money against a comparable rival; the strength of that effect is an estimate.

## Rules settled by earlier launch reviews

- From 1980 Adam's trading portfolio must not fall below USD 400 million in any month; every finance step checks it. Where it would, the review resolves it by changing the plans or by extra financing (he may, for one, borrow USD 150 million for one year). If it is left unresolved, the recorded trading gains are no longer realistic and have to be recalculated.
- Later money from Adam is an interest-free loan. A company repays what exceeds its needs for the next half-year. No dividends while a company has no public shareholders.
- Logix peripherals are a start-up line. Logix does not sell keyboards or monitors separately, and its own printers end in May 1980.
- Pricing, margin and experience rules are listed in the [calculation guide](CALCULATION_GUIDE.md#rules-in-force).
- An offering whose launch has not been reviewed may be parked as not yet modelled.

## Reviewed so far

The years 1972 to 1978 and the Aurelia launch of June 1978, including its campaign and Adam's personal years to 1978; the Aurelia64 launch of December 1979, including its campaign, Adam's personal year 1979, AION Software's result and the Poland programme of 1979. The Corinna launch of May 1980, including its campaign, the market reactions, Adam's 1980 account to the launch and the three companies' positions; COMDEX 1980 (Berenice, Corinna Mono HD, Abacus 3.0 and Pulse 3.0), including its campaign, the market reactions, corporate tax and the loan to Logix for 1980, and Adam's 1980 account. The next launch in order is NCC 1981. Everything after COMDEX 1980 has not been through this process.
