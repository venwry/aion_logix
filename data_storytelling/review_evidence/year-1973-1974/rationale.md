# 1973–1974 review: rationale

Proposals: `change.y1973_1974_study_and_trading`, `change.y1974_business_preparation`,
`change.y1974_logix_jet`, `change.y1974_comstock_founder_shares`, and the discussion
`change.y1973_1974_open_points`. They follow the pending `change.y1972_trading` and must be
authorized in that order.

## Author decisions (7–8 December 2026)

- 1973 and most of 1974 are devoted to Harvard and trading. No individual trades and no course subjects are recorded.
- Each trading gain may carry one short statement of its main sources.
- The gap before the November 1974 foundings is filled with preparation, without many similar events.
- Adam approached Kildall early to buy DRI shares cheaply and to have Kildall extend CP/M and later build Kinetix. Kildall is not needed after the first Kinetix release in 1980. No move to London and no London DRI office.
- Adam holds no formal position and draws no salary. Kildall, Comstock and d'Agapeyeff are co-founders or continuing owners, not hires.
- Comstock: 10% founder shares from November 1974, not saleable for six years.
- Kildall and McEwen: no buyback of Adam's DRI shares for six years.
- Jet: a Gulfstream II leased by Logix; Logix funding raised as needed. Adam takes Kildall or others on trips to London.
- Foundings move from Saturdays to Mondays: 25 November and 9 December 1974. Lock-up and buyback dates follow (25 November and 9 December 1980).
- Adam rents a small flat near Harvard for appearances.
- The initial share split and its changes are kept in foundation agreements: `agreement.logix_labs_founding` is added (Logix 90/10, AION Labs 100% Adam, shareholder control without office).

## Historical checks

- PDP-11/40 introduced January 1973, so it cannot be installed on 1 January 1973: https://gunkies.org/wiki/PDP-11/40
- Harvard tuition 1974–75 was USD 3,400 after a USD 200 rise, so 1973–74 was USD 3,200: https://thecrimson.com/article/1973/12/21/tuition-goes-up-despite-the-surplus and https://thecrimson.com/article/1974/3/5/faculty-announces-raise-in-1974-75-tuition
- Foreign students present 183 days or more owe 30% on US-source capital gains (current IRS guidance; 1973 text not checked): https://www.irs.gov/individuals/international-taxpayers/the-taxation-of-capital-gains-of-nonresident-students-scholars-and-employees-of-foreign-governments
- Bear market 11 January 1973 to 6 December 1974, Dow low 577.60: https://en.wikipedia.org/wiki/1973%E2%80%931974_stock_market_crash
- Hang Seng: 843 at the start of 1973, peak 1,774 on 9 March 1973, low near 150 in 1974: https://www.scmp.com/article/655972/crash-1973-worse-says-arculli
- Soybeans reached a record in June 1973; wheat peaked in February 1974: https://farmdocdaily.illinois.edu/2019/05/a-brief-review-of-the-consequential-seventies.html
- Sugar peaked in November 1974: https://moneyweek.com/1360/why-sugar-prices-have-soared
- CP/M first ran in autumn 1974 in Pacific Grove; first licence 1975; Dorothy used her maiden name McEwen in the business: https://computerhistory.org/blog/fifty-years-of-the-personal-computer-operating-system/ and https://www.drdobbs.com/open-source/gary-kildall-and-collegial-entrepreneurs/184410428?pgno=2
- Gulfstream II: first business jet to fly the Atlantic nonstop (1968); listed range 2,625 nm or more: https://www.aopa.org/news-and-media/all-news/2013/august/pilot/quick-look-gulfstream-ii
- An F-1 student may own and fund a company but not work in it (current guidance): https://www.mintz.com/insights-center/viewpoints/2806/2022-09-30-f-1-student-employment-guidance

## Not verified

- Gulfstream II all-in lease rate of USD 1,000,000 a year. Built from an assumed aircraft value near USD 5 million, crew, fuel for about 500 hours, maintenance, hangar and insurance.
- Dollar float in March 1973, gold and silver moves, and the date of the 1974 Hong Kong low: from memory.
- German limits on share purchases by non-residents in 1973–74.
- Whether 1970s US rules taxed a foreign student's gains made on foreign exchanges.
- 1973 rules on student status and business ownership.

## Ledger arithmetic (USD)

1973: gross gains 3,675,285.71 (H1 1,225,095.24; H2 2,450,190.47); tax 30% = 1,102,585.71; net 2,572,700.00.
This equals the former gains of 2,587,500 plus 200 more tuition minus 15,000 saved by opening the office in April.
End-1973 liquid balance stays 3,342,200.00.

1974: gross gains 11,004,357.14 (H1 4,479,385.54; Q3 2,836,944.17; Q4 3,688,027.43); tax 30% = 3,301,307.14; net 7,703,050.00.
This equals the former gains of 7,627,950 plus 100 more tuition plus 75,000 more for the aircraft (166,666.67 instead of 91,666.67).
End-1974 liquid balance stays 9,398,183.33 once all four proposals are authorized.

1975–1976: the aircraft costs 500,000 per half-year instead of 275,000. Liquid balance is 450,000 lower at end-1975 and 675,000 lower from mid-1976. Not rebalanced here; see the discussion entry.

Logix ownership: Adam 90% and Comstock 10% from 25 November 1974; after the October 1978 transfer of 20% Adam holds 70%, as before.

## Tax timing

No tax is withheld on trades. A foreign student reports the year's net gains on an annual return in the following year. The ledger simplifies this to one provision on 31 December of the gain year, which is conservative: in practice the money would stay invested a few months longer.

## Calculation and storytelling files that no longer match the foundation

These are outside Changes confirm and were not changed.

- `data_calculation/company_equity_valuation.json` and `EQUITY_VALUATIONS.md`: Logix ownership is inferred as 100% at founding from a later 30% transfer; the proposals make it 90% at founding and a 20% transfer. The Labs percentage is described as not established; the proposals record 100%.
- `data_calculation/adam_ledger_coverage.json`: says early estate proceeds are only partially documented; the estate opening and remittance are now recorded.
- `data_storytelling/reconciliation_issue.json`, `reconciliation_issue.dri_paid_in`: says the DRI agreement has no dated payments; the ledger holds dated payments for 1974, 1975 and 1976.
- `docs/proposals/ADAM_ASSET_LEDGER.md`: gives the Logix holding sold in 1984 as 59.5%; the foundation has 55.25% after the 1982 Tesler grant and the offering.
- For reference: the valuation series puts DRI at USD 20 million in December 1980, so a buyback of Adam's 30% when the right opens would cost about USD 6 million.

## Validation

Checked with a Python script: JSON Schema for all datasets, references, step numbering, ownership, balanced postings, parameters, before-snapshots applied in sequence. 0 errors at every stage. The repository's own validators and tests were not run because package installs are blocked in this environment.
