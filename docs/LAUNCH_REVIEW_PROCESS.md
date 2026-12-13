# Launch review process

The foundation is reviewed one product launch at a time, in story order. A launch review covers everything from the previous launch up to and including this one: the offering, the people and agreements behind it, its cost and price, its sales, the capacity and money it needs, the market's reaction and the campaign. The [editing rules](EDITING_RULES.md) apply throughout; the [calculation guide](CALCULATION_GUIDE.md) describes the cost, price and sales models.

Each step ends with the author's decision. Foundation changes are proposals; calculation inputs are changed directly and reported. Open points that belong to a later launch become discussions.

## Steps

| Step | What is done | Result |
| ---: | --- | --- |
| 1 | **Offering.** List what is announced and sold at the launch. Remove offerings that do not serve the company's purpose; check each launch date and campaign link. | Proposals on products and bundles |
| 2 | **Design and parts.** Check each device's composition against what could be built at that date. Name real bought-in parts; check that every in-house chip has a process and a design history. | Proposals on devices, parts and technology |
| 3 | **People, agreements and timeline.** Check that every prerequisite (recruitment, licence, supply, facility) is recorded and falls before the launch. Check real people against their real history. | Proposals on events, processes, actors and agreements |
| 4 | **Channel and terms.** Check dealer agreements, margins, credit terms, support and training capacity. | Proposals on agreements and assumptions |
| 5 | **First-pass cost and price.** Regenerate costs and prices; list weak or loss-making offerings. | Calculation run and comments |
| 6 | **Sourced costs.** Replace allowances with period prices for bought-in parts, re-derive in-house chip costs from wafer cost and yield, and set software prices. | Calculation inputs |
| 7 | **Sales estimate.** Estimate units from the market, the channel's ability to demonstrate and deliver, and comparable launches. Give a low, middle and high case. | Calculation inputs; author decision on the middle case |
| 8 | **Capacity and investment.** Size assembly, chip production and bought-in supply for the high case. Derive plant, staff and stock, and when the money is needed. | Proposals on capabilities and facilities |
| 9 | **Re-cost at the settled volume.** Regenerate cost and price at the agreed volume; apply the pricing rules. | Calculation run |
| 10 | **Market reaction.** Review how competitors, suppliers, partners and the press respond, and whether recorded responses still fit the new numbers. | Proposals on market responses and external products |
| 11 | **Finance.** Derive each company's result and cash need. Record Adam's loans, one per company per year, and check his account never runs short. Apply the repayment rule. | Proposals on financial transactions |
| 12 | **Baseline.** Freeze the result with `node tools/generate-launch-baseline.js <launch>` so later launches can be compared with it. List what was not verified and what is carried forward as discussions. | Baseline file; discussions |

The **campaign** is reviewed with the launch: what happens before, during and after the launch event, compared with the strongest campaigns of the period, and whether its cost is funded in the company's loans and visible in Adam's ledger.

Adam's **personal years** between launches (where he lives, tax, spending, studies, public role) are reviewed after the launch they lead up to.

## Rules settled by earlier launch reviews

- Later money from Adam is an interest-free loan. A company repays what exceeds its needs for the next half-year. No dividends while a company has no public shareholders.
- Logix peripherals are a start-up line. Logix does not sell keyboards or monitors separately, and its own printers end in May 1980.
- Pricing, margin and experience rules are listed in the [calculation guide](CALCULATION_GUIDE.md#rules-in-force).
- An offering whose launch has not been reviewed may be parked as not yet modelled.

## Reviewed so far

The years 1972 to 1978 and the Aurelia launch of June 1978, including its campaign and Adam's personal years to 1978. The next launch in order is Berenice, December 1979. Everything after Aurelia has not been through this process.
