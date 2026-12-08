# 1972–1974 review: follow-up after the author's replies of 8 December 2026

Proposals: `change.y1972_hong_kong_stay`, `change.y1973_1974_tax_paid_in_june`, `change.y1974_jet_cost`,
`change.y1975_no_office_at_aion_software`, and the discussion `change.y1972_1974_followup_open_points`.
The two earlier open-point entries were answered in full and are removed.

## Author decisions

- Hotel assumed operating in 1972; lottery prize confirmed at the DM 500,000 ceiling.
- Four months in Frankfurt, then Hong Kong until the move to the United States.
- 1972 tax provision released.
- Parents arrive on 20 June 1940.
- Adam holds no position in any company; the AION Software chairmanship goes to a nominee.
- Tax is paid in the June after the gain year.
- Aircraft cost to be estimated for an average of 30,000 miles a month.
- Valuations for the reviewed years to be recalculated if the method is sound.

## Checks

- German controls on non-residents: bond purchases needed approval from 29 June 1972, extended to shares and funds on 5 February 1973, lifted in February 1974; interest on non-resident deposits needed Bundesbank approval from May 1971. https://www.tandfonline.com/doi/full/10.1080/13563467.2013.849675 and https://www.nber.org/system/files/working_papers/w9787/w9787.pdf
- Polish arrivals: first airmen on 8 December 1939; about 30,000 servicemen left France for England between 18 and 24 June 1940. https://www.iwm.org.uk/history/the-polish-pilots-in-the-battle-of-britain and https://historynet.com/the-forgotten-few-polish-airmen-fought-during-the-battle-of-britain/
- United Kingdom exchange control was extended to the overseas sterling area, including Hong Kong, on 23 June 1972. https://en.wikipedia.org/wiki/Sterling_area
- Gulfstream II fuel burn 450–600 gallons an hour at 445–465 knots. https://www.aopa.org/news-and-media/all-news/2000/december/pilot/turbine-pilot-(6)
- Foreign student present 183 days or more owes 30% on US-source capital gains; no withholding by brokers (current IRS guidance). https://www.irs.gov/individuals/international-taxpayers/the-taxation-of-capital-gains-of-nonresident-students-scholars-and-employees-of-foreign-governments

Not verified: the German six-month residence rule, the 1972 text of the United States rule, Hong Kong's treatment of trading gains, and every aircraft cost input except fuel burn.

## Ledger (USD)

1972: tax provision of 306,648.20 removed; H2 gain lowered from 912,160.66 to 605,512.46. Year gains 715,512.46. End-1972 liquid 871,700.00, unchanged.

1973: gains 3,675,285.71; tax owed 1,102,585.71 on 31 December, paid June 1974. End-1973 liquid 4,444,785.71 with 1,102,585.71 owed; net 3,342,200.00, unchanged.

1974: aircraft for two months at 1,250,000 a year = 208,333.33. Gains 11,063,880.94 (H1 4,503,615.04; Q3 2,852,289.52; Q4 3,707,976.38); tax owed 3,319,164.28, paid June 1975. End-1974 liquid 12,717,347.61 with 3,319,164.28 owed; net 9,398,183.33, unchanged.

1975–1976: aircraft 625,000 per half-year. Liquid is 250,000 lower at end-1975 and 375,000 lower from mid-1976 than before this follow-up, and 1,050,000 lower than the original path. Left for the 1975–1976 review.

## Aircraft estimate, about 30,000 statute miles a month

About 750 flying hours a year. Lease 600,000 (12% of an assumed 5,000,000 aircraft); fuel 170,000 (375,000 gallons at 0.45); maintenance and engine reserves 150,000; crew of four with travel 160,000; insurance and hangar 110,000; landing, handling and catering 60,000. Total 1,250,000.

## Valuations (calculation layer, not Changes confirm)

Assessment: the generator values each private company at a multiple of assumed "normalized" earnings and interpolates between anchor years. That is a reasonable scenario device once a company trades, but it gave weeks-old companies more value than had been paid into them. At a founding date the sound basis is cost.

Changed in `tools/generate-equity-valuations.js` and regenerated:

- Logix, December 1974: 708,000 (paid-in 500,000 plus 208,333 for the aircraft) instead of 1,000,000; ownership 90%.
- AION Labs, December 1974: 750,000 (paid in) instead of 1,440,000; ownership 100% under the founding agreement.
- DRI, December 1974: 833,000 (implied by 250,000 for 30%) instead of 750,000.

Because values between anchors are interpolated, 1975–1977 figures also moved (Logix to mid-1977, Labs to mid-1976, DRI to mid-1978). Later anchors are untouched. The Logix figure assumes the aircraft proposal is authorized.
