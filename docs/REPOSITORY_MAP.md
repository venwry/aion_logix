# Repository map

Every directory and file, its purpose, and whether the application uses it. "Application" means the browser pages and the saving service. Files not used by the application are tools, tests or guides for people working on the repository. The root [README](../README.md) lists all guides.

## Root

| File | Purpose | Used by application |
| --- | --- | --- |
| `README.md` | Project description, directory overview, list of guides. | Shown in the document viewer |
| `index.html` | Entry page; opens the Timeline. | Yes |
| `package.json`, `package-lock.json` | Dependencies and commands. | Build and server |
| `Dockerfile`, `render.yaml`, `.dockerignore` | Deployment of the saving service. | Deployment |
| `playwright.config.cjs` | Browser-test configuration. | No |
| `.gitignore` | Excludes dependencies, generated assets, test output and secrets. | No |

## `data_foundation/` — the story

One JSON file per dataset; contract 0.23.0, seventeen datasets. All are read by the application and changed only through authorized proposals.

| File | Records |
| --- | --- |
| `actor.json` | People, companies and organisations. |
| `agreement.json` | Agreements and their clauses, including share splits. |
| `assumption.json` | Rules of the world and of Adam's conduct. |
| `base_part.json` | Components that devices are built from. |
| `campaign.json` | Marketing campaigns with their steps. |
| `device.json` | Hardware definitions and compositions. |
| `event.json` | What happened on a day. |
| `external_products.json` | Real and competing products. |
| `financial_transaction.json` | Money movements in Adam's ledger. |
| `location.json` | Places. |
| `manufacturing_capability.json` | Production lines and recipes. |
| `market_response.json` | How the market reacts to the story. |
| `process.json` | Sequences of steps over time. |
| `product.json` | Offerings that are sold. |
| `software_edition.json` | Software releases. |
| `standard_contract.json` | Published specifications. |
| `technology.json` | Architectures, interfaces and methods. |

## `data_storytelling/` — review state

No subdirectories and no rationale files. See the [storytelling file reference](data_model/STORYTELLING_FILE_REFERENCE.md).

| File | Purpose | Used by application |
| --- | --- | --- |
| `change.json` | Pending proposals and discussions. | Read and written |
| `authorization.json` | Which record content the author has authorized. | Read and written |
| `authorization_decision_index.json` | One row per past decision. | Read and written |
| `change_review.json` | Feedback on proposals. | Read and written |
| `annotation.json` | The author's notes on records. | Read and written |
| `manifest.json` | Contract version and dataset list. | Read |
| `reconciliation_issue.json` | Older open editorial questions. | Shown in the document viewer; checked by the model validator |
| `source.json` | Source list from the first import. | Shown in the document viewer only |

## `data_calculation/` — calculated estimates

Data only; see the [calculation guide](CALCULATION_GUIDE.md). Files ending in `_assumptions.json` are inputs edited by hand; the rest are generated.

| File | Purpose | Used by application |
| --- | --- | --- |
| `manufacturing_cost_assumptions.json` | Cost inputs: parts, labour, yields, experience, parked offerings. | Pricing page details |
| `manufacturing_costs.json` | Generated cost of every offering at each June and December. | Pricing page |
| `ram_cost_scenarios.json` | Generated memory sourcing comparisons. | Pricing page |
| `product_pricing_assumptions.json` | Price inputs: comparisons, margins, caps. | Generators |
| `product_pricing.json` | Generated list prices and margins. | Pricing page |
| `sales_assumptions.json` | Sales inputs: market, shares, channel limits, campaign money, credit. | Linked from the Sales page |
| `annual_sales.json` | Generated units per offering and year. | Sales page |
| `sales_forecast.json` | Generated half-year programme and earnings. | Sales page |
| `company_equity_valuation.json` | Generated company values. | Adam's ledger |
| `adam_ledger_coverage.json` | Which ledger periods are complete. | Adam's ledger |
| `oem_assumptions.json` | OEM inputs: units and price rules per line, factory capacity, development cost. | No |
| `oem_sales.json` | Generated OEM sales per line and the yearly AION Labs statement. | No |
| `launch_baseline_assumptions.json` | Inputs for frozen launch results. | No |
| `launch_baseline_aurelia_1978.json` | Frozen result of the Aurelia launch review. | No |
| `launch_baseline_berenice_1979.json` | Frozen result of the Aurelia64 launch review. | No |

## `schemas/`

| Path | Purpose | Used by application |
| --- | --- | --- |
| `*.schema.json` | One schema per foundation dataset, plus shared `common`, `composition` and `technical` definitions. | Saving service and validators |
| `storytelling/` | Schemas for authorizations, decisions, feedback, annotations and discussions. | Saving service |
| `calculation/` | Schemas for calculation files. | Validators only |
| `profiles/catalogue-product.schema.json` | Optional strict product profile. | Validators only |

## `code/` — the browser application

All files are used by the application.

- `index.html`, `timeline.html`, `timeline.js`: the Timeline, with `timeline-layout.js`, `timeline-lanes.js` and `temporal.js` for display.
- `browser.html`, `browser.js`: the Data browser, filtering and batch authorization.
- `product-catalog.html`, `product-catalog.js`, `product-catalog-model.js`, `product-catalog.css`: the Product Catalog.
- `changes-confirm.html`, `changes-confirm.js`, `proposal-review.js`, `comparison-diff.js`: Changes confirm.
- `manufacturing-costs.html`, `manufacturing-costs.js`, `manufacturing-costs.css`, `manufacturing-cost-model.js`, `product-pricing-model.js`, `ram-cost-scenarios.js`, `ram-cost-view.js`: Product Pricing and the cost and price models, which the generators also use.
- `sales.html`, `sales.js`, `sales.css`: the Sales page.
- `adam-ledger.html`, `adam-ledger.js`, `adam-capital.js`, `adam-ledger.css`: Adam's ledger and capital structure.
- `shared.js`, `compact-details.js`, `composition.js`, `table-columns.js`, `app.css`: loading, references and shared rendering.
- `model-contract.js`: contract version, dataset names and paths.
- `product-launches.js`, `campaigns.js`, `campaign-transition.js`: launch validation and campaign display.
- `technology-specification.js`, `technical-specification.js`, `external-products.js`, `market-impacts.js`, `manufacturing-capabilities.js`, `standard-contract.js`: rendering and checks for the technical record types.
- `api-client.js`, `annotations.js`, `editorial.js`, `review-log.js`: connection to the saving service, drafts, feedback and content hashes. `code/review-log.js` is the hash helper despite its name.

## `assets/` and `docs/viewer.html` — the document viewer

| File | Purpose | Used by application |
| --- | --- | --- |
| `docs/viewer.html` | The page that displays guides and data files. | Yes |
| `assets/main.js` | Viewer logic and its list of documents. | Yes |
| `assets/style.css`, `assets/*.png` | Styles and images. | Yes |
| `assets/app.js`, `assets/chunks/` | Built by `npm run build`; not stored in Git. | Yes |

## `server/` — the saving service

All files are used by the application.

| File | Purpose |
| --- | --- |
| `index.js` | HTTP interface and static file server. |
| `model.js` | Validation and the atomic authorization transactions. |
| `editorial.js` | Feedback, revisions and conflict handling. |
| `github.js` | Reads from and commits to GitHub without forcing. |
| `staging.js` | Working copy for one save. |
| `json-stream.js` | Streams large JSON uploads. |

## `tools/` — not used by the application

| File | Purpose |
| --- | --- |
| `validate-foundation.js`, `validate-model.js`, `validate-catalogue.js` | Check foundation records, references and the product profile. |
| `validate-calculation.js`, `validate-manufacturing-costs.js`, `validate-product-pricing.js` | Check calculation files and that they match the foundation. |
| `validate-documentation.js` | Checks guide links, the viewer list and the markdown rules. |
| `generate-manufacturing-costs.js`, `generate-product-pricing.js`, `generate-sales.js`, `generate-equity-valuations.js` | Regenerate the calculation files. |
| `generate-oem.js` | Generates OEM sales and the AION Labs statement. |
| `generate-launch-baseline.js` | Freezes the result of a finished launch review. |
| `proposal_metadata.py` | Normalizes `created_at` and `priority` on proposals. |
| `review/check-proposals.py` | Checks pending proposals against the schemas. |
| `review/approve-proposals.mjs` | Runs pending proposals through the server's approval code. |
| `review/make-ajv-standin.sh` | Creates a stand-in for the schema package where it cannot be installed. |

## `tests/` — not used by the application

| Path | Purpose |
| --- | --- |
| `*.spec.cjs` | Browser tests of the application pages. |
| `model/` | Tests of validation rules. |
| `server/` | Tests of the saving service. |
| `review/` | Tests of proposal handling. |
| `calculation/` | Tests of the cost, price, sales and capital models. |
| `fixtures/snapshots/` | Small saved proposal sets that rule tests use as sample input. |
| `expand-timeline-lanes.cjs` | Helper for browser tests. |

## `docs/`

The guides listed in the root [README](../README.md), with model guides under `docs/data_model/`. No other markdown files exist in the repository; see the [editing rules](EDITING_RULES.md).
