# Editing rules

General rules for changing this repository. The step-by-step method for reviewing one story year, with its product launches, is in the [year review process](YEAR_REVIEW_PROCESS.md). Any change to these rules is agreed between the author and the editor first.

## What needs the author's permission

- **Foundation records.** Every addition, revision or removal of a record in `data_foundation/` is a proposal in `data_storytelling/change.json`. The author authorizes each one in the application's Changes confirm tool. Nobody else writes authorization data.
- **Schemas.** A schema change cannot be authorized in the application. Describe it to the author and wait for agreement.
- **Markdown documents.** No new markdown file without the author's permission. The root `README.md` and the guides under `docs/` are the only markdown files.
- **Calculation inputs.** They are outside Changes confirm. Change them only for work the author asked for, regenerate the outputs, and report every change. Never hand-edit generated output.

## Where information belongs

| Kind of information | Place |
| --- | --- |
| The story: what exists, what happened, terms, money, rules of the world | Foundation records |
| A rule of the alternative world or of Adam's conduct | A foundation assumption |
| Unfinished work, an open question, an unverified point, an idea to consider | A discussion in `data_storytelling/change.json`, with a priority from 1 to 10 (10 is most urgent) |
| How the application, the model, the calculations and the review process work | The guides under `docs/` |
| What a particular change did and why | The proposal's `reason`, and Git history |

Rationale files, session notes, handover notes and descriptions of point-in-time changes are not kept. Before a working session is retired, everything worth keeping from it is recorded as a proposal, a discussion or an agreed guide change.

## History and the alternative story

The story is set into real history. A real event stands as it happened unless a foundation record changes or replaces it. Market responses and external-product records state what the story changes. Check real history before proposing, and record the outcome only: a discussion finding when a fact could not be verified or when a real event is overwritten. Sources are not stored.

## Quality of records

- **One purpose per record.** Assumptions hold rules only. Events say what happened on the day. Processes describe sequences. Agreements hold terms. Transactions hold money.
- **Each fact in one place.** Other records refer to it. Within a record, each kind of information has its place too: a product's description says what the product is for and who buys it; its parts are in the composition, and what a revision contains or changes is said in that revision's description.
- **No prices in the foundation.** Prices, costs and volumes are calculated.
- **Share splits live in agreements.**
- **Few, distinct records.** Avoid many similar schematic records.
- **Plain language.** Records and reports are written for a reader, not for a parser.
- **Objects stand on their own.** A part, device, standard or other shared object is named and described by what it is, never by a computer or product it may work with. Its specification describes its own design completely and takes the details of its parts from their records. Compatibility refers to a standard where one exists rather than to a list of products, which is never complete. This extends the standards guide's rule that portable requirements use the platform name.
- **Ordering codes.** An ordering code is the catalogue number under which a part is bought from its maker. Manuals, documentation and packaging carry none, and neither does a part made to Logix's or AION's own drawing. A chip that AION Labs sells to other makers has one: a chip matching an industry type keeps the industry number with its access time in nanoseconds (AION 4164-200); a chip of AION's own design gets a family letter and three digits, with the clock rate in MHz where it is sorted by speed (E processors, V video, F FlexiBUS, S sound: AION E100-8). No code names a computer.
- **No test evidence.** A record holds no test report, measurement or qualification result, and no call to test, measure or qualify something. It states only the limits a buyer meets.
- **Versions of a program.** No release is written over an earlier one. A major new version, one that changes the first number (1.2 to 2.0), is a new product with a new software edition. A minor release is a new software edition in a new revision of the same product: the product keeps its record, and each revision names the edition sold at the time, with the parts that changed.
- **Adam's intentions are not rules.** A statement of what Adam wants or hopes for explains his actions. It may be fulfilled in many ways or give way to something more important, and no later record has to satisfy it.
- **No invented rules.** A limit or restriction in a record must follow from the design or be a decision of the author. Do not write a rule the author has not confirmed. A figure that only reflects what could be built at the time, such as the most memory that fitted the sockets with the chips then available, is stated as that and not as a limit.

## Proposals

- A proposal has `id`, `category` (`foundation` or `discussion`), `created_at` (UTC), `title`, `reason`, `elements[]` and optional `depends_on_change_ids`.
- Each element has `record_type`, `record_id` and complete `before` and `after` content. `before: null` adds a record; `after: null` removes one.
- Proposals apply in file order. When several touch one record, each `before` equals the previous `after`, and the later one names the earlier in `depends_on_change_ids`.
- A discussion has `elements: []`, `affected_record_ids`, `findings[]`, a `priority` and a `year`: the story year whose review resolves it. A discussion about one product launch also names it in `launch_event_id`. A finding on a part, device, software or other element belongs to the year where that element first appears; findings left from a closed year move to the year where they fall due. Only housekeeping and records without any date have no year. A discussion's year and a finding's `when` may run to 2000, past the end of the model on 1 January 1995, so that later plans can be collected before the model is extended. A discussion may name only records that already exist; naming a record that a pending proposal will create makes every authorization fail.
- A discussion covers one topic. A new point on a topic that an existing discussion of the year already covers is added to that discussion, not put into a new one. A year has at most 15 discussions.
- Each finding is an object with a `description` and, where it concerns one record, a `record_id` that is also listed in `affected_record_ids`. A finding written as plain text makes the application refuse to save. A finding may also carry a `kind` (`decision`, `question`, `idea`, `plan`, `blueprint`, `verified`, `unverified` or `open`), a `when` (the story year, month or day it refers to) and a `source` (a short name of the session that wrote it).
- A blueprint is a draft of a foundation record that is not yet sure. It is written as a finding of kind `blueprint` with the draft in its `blueprint` field (`record_type` and `content`); the draft is not checked against the foundation and may name records that do not exist yet. It becomes a proposal at the review of its year, once the author is sure.
- Only the review session, the one the author runs the year reviews in, writes foundation proposals. Every other session writes discussions: its ideas, questions, plans and blueprints.
- A discussion that names a record blocks any proposal that removes that record.
- A proposal the author has not yet authorized may be corrected in place. A proposal that needs another one names it in `depends_on_change_ids`; the application then asks for both to be selected.
- A finished discussion is removed; a partly finished one is trimmed to what remains. Past rationales are not kept.
- JSON uses two-space indentation, UTF-8 and a trailing newline.
- Proposals are published directly to `main`. Pull before every piece of work, because the author authorizes between turns.

## Checking

Run the repository validators (`npm run validate:data`, `validate:model`, `validate:catalogue`, `validate:docs`, `validate:calculation`) and the tests that can run. Where the schema package cannot be installed, `tools/review/make-ajv-standin.sh` creates a stand-in so the graph checks run, `tools/review/check-proposals.py` checks pending proposals against the schemas, and `tools/review/approve-proposals.mjs` runs them through the server's approval code. Say plainly what was and was not run.

After any authorized foundation change the calculation files are stale. Before anything is pushed, pull, regenerate every calculation file in the order given in the [calculation guide](CALCULATION_GUIDE.md#regenerating), and run the foundation and calculation validators. This is the closing step of every piece of work; a push with a failing validator is reported to the author as a slip.

## Working together

1. Analyse and comment first, with reasoning and weak points. Check the author's rationale as well as your own.
2. Ask about real ambiguities before building.
3. Prepare proposals only after the author has decided.
4. State the consequences for later years and for Adam's ledger.
5. When a choice is made on the author's behalf, say so and say how to reverse it.
6. Report in plain language: what changed, the numbers, what is unverified, and the order in which to authorize.
7. A long report that touches several topics is divided into lettered sections (A, B, C, …). Each section ends with its own questions, numbered A1, A2, B1 and so on, and each question says enough to be answered on its own. A short report on one topic keeps a single Questions section at the end.

## Data model principles

These principles describe the current contract, version **0.23.0**, and the accepted authoring rules. Consult the [model guide](data_model/MODEL_GUIDE.md) and [reference rules](data_model/REFERENCE_RULES.md) for details.

1. Foundation JSON describes the fictional world and its technical definitions. Storytelling JSON describes author review, evidence and proposals. A foundation record never says who proposed, decided or accepted something, when that happened, or how a review went; that belongs in the proposal's reason. It gives its rationale inside the story, as what happens and why, and does not refer to real history or to the scenario from outside. Calculation data is a separate layer; annual sales estimates in `data_calculation` are directly reassessable without foundation authorization. Never import old statuses, financial projections or storytelling chronology into a technical definition without the appropriate reviewed model.
2. Entities have stable typed IDs. Owned value objects remain nested; independently maintained or independently authorized entities have their own records. Dataset type and filename are mapped by the shared registry, including singular `external_product` in plural `external_products.json`.
3. Authorization covers the entire exact-content record, including nested objects. Missing or mismatched authorization is Pending authorization. References, elapsed time and visual nesting never confer authorization. Do not fabricate intended/achieved flags or approval hashes.
4. Proposed revisions preserve complete before/after snapshots. Inseparable reference changes and removals are one atomic review group. Existing foundation records use the authorized review workflow, except for an explicitly requested direct format conversion as described below; newly imported records remain pending. Historical decisions and source snapshots are immutable. Problem-only Discussion entries have no data edits and cannot be authorized; collect remarks before preparing a concrete proposal.
5. Events, processes and timeline campaigns own their structured story dates. External products also support direct release dates and assessment dates with year/month/day precision. Preserve year/month/day precision and explicit unknowns. Technical version boundaries refer to dated carriers or remain unknown/open as allowed; do not invent dates to make a relationship fit.
6. References represent direct explained relationships. Use inputs for genuine prerequisites and outcomes for deliveries, decisions, improvement or qualification. Earlier chronology alone is not dependency. Avoid transitive predecessor lists and loose context links. Top-level event/process subjects are justified exceptions.
7. A promised future implementation is a decision target, not an existing resource or completed deliverable. A later-stage input need not exist at the whole process's start. A pilot, demonstration or qualification activity does not by itself establish a successful result or unrestricted shipment.
8. Products are Logix/AION customer-facing offerings. Devices, base parts and software editions are canonical technical definitions; external products are descriptive third-party commercial identities. Keep a licensed software implementation separate from the physical cartridge and commercial package that carry it. Do not infer OEM sales structures from parts.
9. Every internal `product` offering must identify its launch campaign and event; those product-owned links are authoritative. The current runtime schema still has compatibility exceptions, documented separately from this authoring rule. Remove redundant reverse launch lists only when equivalent replacements exist. External offerings use optional direct release dates and do not require campaigns or launch events. Later promotion and external participation are different relationships. Marketing execution does not create every promoted product; delivery outcomes belong to the responsible process and should not be copied through the hierarchy.
10. Timeline ownership comes from process steps (including campaign_id), campaign marketing-step reference_id, process boundaries, never from inputs or subject links. Maintain a single owner. Owned children leave category empty and inherit their root's category; reparenting and category cleanup form one coherent change.
11. Agreements own their clauses and govern rights and commitments. Use `agreement_id` only on the event recording signing or contractual acceptance, never on subsequent operational events, closings or processes. Do not infer signing from an offer, negotiation or fulfilment of earlier promises. Financial commitments, budgets, ownership and expenditure remain distinct. An implementation responsibility label does not transfer software or hardware ownership.
12. Schemas reject undeclared fields and validate structural constraints. Semantic directness and evidence still require author review. Obtain approval for schema extensions not already authorized, and deploy registry, consumers, tests and documentation together. Compatibility is not permission to create new ambiguous references.
13. Annotations and refinement feedback preserve immutable revision chains. A revised proposal has a new hash and requires fresh review. Preparing a proposal does not resolve its annotation; approval resolves only the unchanged current open revision.
14. The root `README.md` and the guides in `docs/` and `docs/data_model/` document current organization, behavior, rules and schemas. Historical reports and superseded guidance are not kept; Git history holds them.
15. The current model does not support pricing information. Do not put prices, fees, discounts, price histories or pricing placeholders in specifications or any other field of products, events, processes or campaigns. Do not relocate them into another record type as a workaround; pricing requires a separately designed model. The author explicitly retained Regular Support’s existing 10% depot-repair discount; preserve that specific exception without treating it as a general pricing facility.

```mermaid
flowchart LR
  Foundation[Foundation records] --> Join[Join by ID and content hash]
  Review[Storytelling authorization] --> Join
  Join --> UI[Timeline and browser]
  Proposal[Pending complete proposals] --> Compare[Changes confirm]
  Compare --> Validate[Atomic validation]
  Validate --> Commit[Author-approved GitHub commit]
  Commit --> Foundation
  Commit --> Review
```

Composition defaults follow the [model guide](data_model/MODEL_GUIDE.md): product launch or version-specific first use, shared adjacent revision boundaries and the exclusive 1995-01-01 simulation horizon. The horizon does not establish withdrawal or shipment readiness. Unknown first uses require discussion. Assumptions use short topics and ordered statements; legacy single statements remain only in historical snapshots.

Technology and external-product specifications use numbered chapters, plain-English descriptions and chapter-local named text parameters. Descriptions can interpolate `{key}` values for display; they cannot execute markup. Direct format conversion is permitted when explicitly requested by the author, with preserved review history and an auditable conversion record. Subsequent semantic or editorial rewrites still require Changes confirm.

Technical descriptions must interpret the complete component or implementation and explain its purpose, organization, operation and limits in concise, fluent prose. Source-property order and nesting do not determine chapter structure. Consolidate lists, deduplicate repeated facts, and preserve distinct constraints and uncertainty. Composition socket groups remain construction data, never specification chapters. See the [technical narrative guidance](#writing-technical-narratives).

Manufacturing recipes may share a production-line capability. Count its physical resources once, date changes in equipment configuration, and distinguish installed resources from recipe release and demonstrated output. Planning targets belong in assumptions; transferable methods belong in technologies. See the shared manufacturing resources contract in the model guide.

## Preparing, validating and publishing changes

Read the principles above, the [model guide](data_model/MODEL_GUIDE.md) and the [reference rules](data_model/REFERENCE_RULES.md). Current application controls are documented in the [application guide](APPLICATION_GUIDE.md).

### Inspect and prepare

Fetch the latest `main` and publish every project change to `main`. Preserve unrelated work. Inspect `data_storytelling/change.json`, `annotation.json` and `change_review.json` before editing proposals. Follow feedback revision chains and compare the reviewed hashes with current content. The issue register is an editorial aid, not an authoritative statement that every reference is still current.

Preserve stable IDs unless a migration is necessary. Keep technical definitions separate from commercial identities and software rights. Use only direct, explained references: prerequisites in inputs, deliveries/decisions/qualification in outcomes, and specific ownership/participant/agreement fields for those relationships. Do not mechanically move every subject to an input. Removing loose references must not silently remove meaningful story prose.

Apply saved review feedback to other proposals where the same principle applies. Preserve feedback history and original before snapshots; revise the after snapshots and rationale so the proposal receives a new content hash. For product cleanup, verify each removed technical specification against its canonical device/software destination. For composition lines, merge useful legacy `role` text into descriptive `element_type` and remove `role` in the proposed after snapshot; preserve prior classifications and the exact before snapshot. Keep commercial terms in the product, use repeatable semantic specification types, and put an explanation in `description` and the actual term in `value`. Group inseparable relocations and BOM changes; use explicit prerequisites for shared definitions without overlapping whole-record proposals.

For events/processes, minimize top-level subjects. Document any exception in editorial evidence. Product launch links are authoritative when present; do not remove the only surviving launch association before its replacement exists. Distinguish later promotion and external participation. Delivery processes own meaningful product/implementation outcomes; marketing execution processes do not create their promoted catalogues.

The current model does not support pricing information. Remove prices, fees, discounts, price histories and pricing placeholders from proposed product, event, process and campaign records; check narrative fields as well as specifications. Do not import legacy pricing or relocate it into other record types. Retain non-price service scope, duration and eligibility. Preserve Regular Support’s specifically author-retained 10% depot-repair discount; do not re-propose its removal without a new instruction. Preserve immutable before snapshots and historical decisions so review remains accurate; changes to existing foundation content still require Changes confirm.

Apply the composition and software-distribution defaults in the [model guide](data_model/MODEL_GUIDE.md). Trace first use through pinned version paths, document inferred revision assignments and retain unresolved hardware questions as discussions. Use `simulation_end` only for a final composition end. Migrate assumption text to `topic` and `statements` through complete-record proposals.

Keep the existing date precision. A later-stage resource can be an input to the relevant work without being available at the whole process's start. Do not turn a commitment, pilot or demo into a completed delivery or successful qualification. Keep child categories empty when changing ownership, and include all affected records in the same coherent proposal.

### Proposals and authorization

Every addition, revision and removal under `data_foundation/` requires author authorization through Changes confirm. Submit each proposed change in `data_storytelling/change.json`. A proposal has stable `id`, `category`, `title`, `reason` and `elements[]`; each element contains `record_type`, `record_id`, complete `before` and complete `after` snapshots. Use `before: null` for additions and `after: null` for removals. Preserve the current before snapshot when refining a pending proposal; change its after snapshot and explanation.

When a supported edit is not yet available, use a `discussion` entry with `elements: []`, `affected_record_ids` and `findings`. Explain the problem and the decision needed; never fabricate no-op before/after changes just to obtain authorization. The schema is [discussion.schema.json](../schemas/storytelling/discussion.schema.json). Discussions accept remarks and removal but cannot authorize records. When remarks support a concrete edit, preserve the ID and feedback history, replace the discussion-only fields with complete elements, and obtain fresh review of the new hash.

Group inseparable operations, including identity moves and their dependent references, in one proposal. Avoid overlapping whole-record snapshots in separate proposals. Use `depends_on_change_ids` for separable prerequisites; it is not a general scheduling engine. Use exact committed `annotation_ids` where a proposal addresses feedback. Approval resolves only an unchanged current open annotation; preparing a proposal does not resolve it.

Changes confirm selects and saves complete proposals. References do not authorize other records. Submit imports through the same proposal workflow. The author’s authorization applies the reviewed foundation changes and records the decision. Never fabricate approval or update an authorized hash simply to satisfy a validator. Historical decisions are immutable.

Schema deployment is separate from story authorization; the saving API cannot apply schema proposals. Obtain approval when a schema extension is not already authorized. Keep schemas, registry/manifest, runtime consumers, tests and documentation consistent in one deployment.

### Dataset paths

Use `datasetPath()` from `code/model-contract.js`; do not assume every filename equals its type. `external_product` uses `data_foundation/external_products.json`, while its envelope, ID prefix and proposal type remain singular. New specification entries use the technology chapter format; the former role-labelled format is readable only in historical snapshots and is rejected by the active schema. Follow [external-product and standards rules](data_model/ECOSYSTEM_STANDARDS.md).

`data_storytelling/` holds only the files the application reads and writes. Rationale, evidence snapshots and temporary exceptions are not stored there; open points go into discussions.

All guides live in `docs/` and `docs/data_model/`. Update the list in the root `README.md`, the document viewer's navigation and relative links when adding or moving a guide. Do not leave phase-status reports in the guides.

### Validation and publishing

Run checks appropriate to the change:

```sh
npm ci
npm run validate:data
npm run validate:calculation
npm run validate:docs
npm run build
node --test tests/model/*.test.js tests/review/*.test.js tests/server/*.test.js
CHROMIUM_PATH=/usr/bin/chromium npm test
```

Migration-evidence tests live in `tests/migration/`; run them when changing archives, links or migration logic. Investigate failures against the unchanged baseline rather than rewriting historical evidence to make them pass. `node tools/validate-foundation.js --complete` additionally requires every foundation record to be authorized and can legitimately fail while pending records exist.

Validate grouped proposals through the real transaction code in memory; never use a production authorization endpoint for tests. Verify no unintended foundation or authorization changes occurred. Generated viewer assets are ignored by Git and must be included in static publication.

The optional `npm run validate:catalogue` checks the stricter catalogue target against the live foundation; all current offerings pass it, but future edits can fail it even when the compatibility schema accepts them. It is separate from the active schema and saving service. See [catalogue validation](data_model/CATALOGUE_VALIDATION.md) for proposal simulation and the required activation order.

The maintained branch is `main`. Publish the authorized implementation and reviewable proposals there, leaving content authorization to the author. Check the resulting remote commit. Frontend, backend and `AION_BRANCH` must agree with the schema version; see [Render setup](RENDER_SETUP.md).

### Specifications and current migrations

Use the [model guide](data_model/MODEL_GUIDE.md), [standards guide](data_model/ECOSYSTEM_STANDARDS.md) and [market-response guide](data_model/MARKET_RESPONSES.md). All current campaigns use timeline records and all external products use technology-style chapters. Their legacy schema variants are retired. Preserve legacy standard IDs until their specifications and references migrate together through Changes confirm. Use contract revision history for published editions. Market-response impact sections are available, but migrating existing subjects and descriptions remains a later reviewed task.

Root device/software/base-part technical specifications are current. Populated legacy technical definitions still coexist in stored records and remain schema-supported; the viewer prefers the root narrative. Do not maintain competing definitions or delete stored legacy data outside a reviewed migration. Socket groups belong to composition versions.

Historical preparation and verification scripts target pinned migrations; they are not general maintenance commands. Many assert that their original proposals are still pending and will fail after approval. Use them only against their stated evidence/baseline, or write a focused verifier for the current proposal set. Never regenerate an approved or superseded queue to make an old verifier pass.

Six empty-only declarations have been retired; `minimum_resources.application_ram_bytes` remains in 32 software records. Inspect both live data and pending after snapshots before further schema retirement. Existing technical definitions are populated, not unused schema branches.

#### Writing technical narratives


Read the complete record and its relevant implementation references before writing. Organize the explanation around the object’s purpose, architecture, operation and limitations, choosing the chapters appropriate to that particular component or software edition. Source property order, nesting and names are not an outline. Write connected prose; avoid field labels disguised as sentences, one-property chapters, duplicated feature inventories and repeated numerical facts.

Interpret overlapping definitions together. For example, an adapter’s platform profiles and host-qualification maps may express the same host ceilings; explain those profiles once. Combine numeric or textual enumerations into one meaningful list/range parameter rather than position-indexed keys. Preserve distinctions that matter: different host ceilings, clock domains, memory banks, engineering targets versus measured results, and qualified versus planned compatibility. Distinct record references still use individual, semantically named keys with explicit roles because each reference parameter identifies one object. Reuse a reference parameter when the same relationship is mentioned again; omit redundant self references.

Socket groups belong only to composition history and must never be traversed into narrative chapters or parameter tables. Concision must preserve functional and qualification constraints; derived totals may be explained by their constituent quantities instead of being stored repeatedly. Put long statements and Boolean assertions in prose. Preserve canonical numeric validation keys and units. Commercial prices, adoption-price formulas and entitlement labels are not engineering specifications and must not be copied into the new sections. Document such exclusions in editorial evidence while preserving immutable source snapshots.

When preparing a computer specification, first inspect its installed base BOM. Keep host interfaces and socket compatibility on the base computer, but place separately fitted video-card implementation and modes on that card. Preserve the reviewed hardware boundary and all meaningful limits.

### Calculations and documentation

Annual sales in `data_calculation/annual_sales.json` may be edited and reassessed directly. They do not require Changes confirm, foundation authorization entries or hash updates. Run `npm run validate:calculation`; record the scope, unit, basis and uncertainty. Do not fabricate estimates to fill an empty list or aggregate overlapping scopes. No existing sales engine or automatic invalidation is implied.

For documentation maintenance, check `code/model-contract.js`, the manifest, schemas, runtime consumers and current records, and run `npm run validate:docs`. Update the document viewer's navigation and the list in the root `README.md` when adding a guide.

For shared manufacturing resources, use a `production_line` capability with dated configurations and link recipe capabilities through `production_line_id`. Configuration installation alone does not authorize a production claim. Group edits atomically when dated qualification, process ownership, removed events and supplied BOMs depend on one another. Record capacity arithmetic and audit results in review evidence; retain actual test evidence separately from a proposed alternative-history outcome. When consolidating an event into process steps, redirect live discussion findings to the surviving process and preserve their original snapshot in review evidence.

## Development workflow

The repository develops a reviewed story and its technical definitions before relying on derived economic assessments. This workflow describes responsibilities and prerequisites, not completion of a historical migration plan.

1. Inspect current foundation, schemas, pending proposals and the latest annotation/review revisions. Use historical material as evidence, never as current instructions or a source of authorization.
2. Establish the intended model and direct relationships. Separate story changes, technical definitions, schema/application work and calculation work. Follow the [reference rules](data_model/REFERENCE_RULES.md).
3. Obtain schema-extension approval when it is not already covered by the user's instructions. Deploy schemas, registry, consumers, documentation and checks together. Compatibility support may precede reviewed data migrations.
4. Prepare complete before/after proposals for existing records. Group inseparable changes and removals; use dependencies for genuinely separable prerequisites. Import new records as pending only when authorized to do so. Never refresh authorized hashes merely to make validation pass.
5. Validate the unchanged current graph and the proposed results, including independent approval order where supported. Publish authorized implementation work and pending proposals to the agreed main branch. The author reviews and saves content authorization in the application.
6. Preserve decisions and source snapshots. An amended proposal is a new hash and must be reviewed again. A proposal is not approval and does not resolve an annotation merely by existing.

Story history, actors, agreements and activity establish context. Offerings, technical specifications, BOMs, manufacturing capabilities, ecosystem responses and economic inputs provide distinct modelling layers. Iterate between them when evidence requires; an older phase number is not a barrier to correcting earlier work.

Annual sales records are implemented in `data_calculation/annual_sales.json`; edit them directly without Changes confirm and run `npm run validate:calculation`. They record product, year, geography, segment, units, basis and optional ranges/scenarios. No forecast engine or sales-report UI is implied. Other calculation models for market coverage, costs and ROI still require separate design. Accepted story changes can invalidate dependent assessments. Versioned results and automated invalidation are design goals unless explicitly implemented; do not present them as existing application behavior. Partial exploratory estimates must remain identified as provisional.

Current editorial tasks live in `data_storytelling/change.json`, the feedback files and `reconciliation_issue.json`. Use non-authorizable discussion entries for unresolved decisions and complete proposals for supported edits.
