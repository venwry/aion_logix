# Aion Logix

An alternative history of the personal-computer industry, kept as structured data with an application to read, review and authorize it.

## The story in brief

Vincent, a time traveller from the 2020s, settles in 1972 as Adam Pleskot, with knowledge of what is to come. He builds a fortune on the stock market and, to give that fortune a visible and unsuspicious origin, becomes one of the founders of the microcomputer era. He owns AION Labs (chips, Cambridge), controls AION Software (London) and founds Logix (computers, San Jose), which launches the Aurelia in June 1978 and later machines on an open platform that other makers can build to. He leaves Logix in 1984. Everything serves a later aim: to help Poland through the economic transformation that begins in 1989.

This is only an introduction. The story itself lives in the foundation records; start with the assumption `assumption.adam_purpose` in the application's Data browser.

## Directories

| Directory | Contents |
| --- | --- |
| `data_foundation/` | The story: seventeen foundation datasets of records. Changed only through proposals the author authorizes. |
| `data_storytelling/` | The review state the application reads and writes: pending proposals and discussions, authorizations, feedback. |
| `data_calculation/` | Calculation inputs and generated estimates of cost, price, sales and company value. Data only. |
| `schemas/` | JSON Schemas for all three data layers. |
| `code/`, `assets/`, `index.html` | The browser application and the document viewer. |
| `server/` | The saving service that commits authorized changes to GitHub. |
| `tools/` | Validators, calculation generators and proposal checks. |
| `tests/` | Automated tests. |
| `docs/` | All guides. |

The [repository map](docs/REPOSITORY_MAP.md) describes every file and whether the application uses it. The schema contract is **0.23.0**.

## Guides

These are all the markdown documents in the repository.

| Guide | Purpose |
| --- | --- |
| [Repository map](docs/REPOSITORY_MAP.md) | Every directory and file: purpose, and whether the application uses it. |
| [Application guide](docs/APPLICATION_GUIDE.md) | How to use the Timeline, Data browser, Product Catalog, Changes confirm, pricing, sales and ledger pages. |
| [Editing rules](docs/EDITING_RULES.md) | General rules: what needs the author's permission, where information belongs, record quality, proposals, checks, data model principles. |
| [Year review process](docs/LAUNCH_REVIEW_PROCESS.md) | The step-by-step method for reviewing the story one year at a time, with its product launches. |
| [Calculation guide](docs/CALCULATION_GUIDE.md) | How costs, prices, sales, company values and Adam's ledger are calculated, and the rules in force. |
| [Render setup](docs/RENDER_SETUP.md) | Deployment of the saving service and the static site. |
| [Model guide](docs/data_model/MODEL_GUIDE.md) | What each kind of record is responsible for. |
| [Reference rules](docs/data_model/REFERENCE_RULES.md) | How records may refer to one another. |
| [Catalogue validation](docs/data_model/CATALOGUE_VALIDATION.md) | The strict product-catalogue checks. |
| [Campaign timelines](docs/data_model/CAMPAIGN_TIMELINES.md) | How campaigns, steps and presentations are structured. |
| [External products and standards](docs/data_model/ECOSYSTEM_STANDARDS.md) | How real and competing products and standards are recorded. |
| [Market responses](docs/data_model/MARKET_RESPONSES.md) | How the market's reactions to the story are recorded. |
| [Standard contracts](docs/data_model/STANDARD_CONTRACTS.md) | How published specifications and conformance are authored. |
| [Storytelling file reference](docs/data_model/STORYTELLING_FILE_REFERENCE.md) | The structure of the review-state files. |

## Running

```sh
npm ci
npm run build
npm run preview
```

Serve the repository root over HTTP. Open `/` for the Timeline, `/code/browser.html` for the Data browser, `/code/product-catalog.html` for the Product Catalog, `/code/changes-confirm.html` for proposals and discussions, and `/docs/viewer.html` for the guides.

```sh
npm run validate:data
npm run validate:model
npm run validate:catalogue
npm run validate:calculation
npm run validate:docs
node --test tests/model/*.test.js tests/review/*.test.js tests/server/*.test.js tests/calculation/*.test.js
CHROMIUM_PATH=/usr/bin/chromium npm test
```
