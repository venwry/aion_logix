# Editing and publication guide

Read the [principles](../DATA_MODEL_PRINCIPLES.md), [model guide](data_model/MODEL_GUIDE.md) and [reference rules](data_model/REFERENCE_RULES.md). Current application controls are documented in the [application guide](APPLICATION_GUIDE.md). Historical reports in `docs/archived` are not editing instructions.

## Inspect and prepare

Fetch the latest `main` and publish every project change to `main`. Preserve unrelated work. Inspect `data_storytelling/change.json`, `annotation.json` and `change_review.json` before editing proposals. Follow feedback revision chains and compare the reviewed hashes with current content. The issue register is an editorial aid, not an authoritative statement that every reference is still current.

Preserve stable IDs unless a migration is necessary. Keep technical definitions separate from commercial identities and software rights. Use only direct, explained references: prerequisites in inputs, deliveries/decisions/qualification in outcomes, and specific ownership/participant/agreement fields for those relationships. Do not mechanically move every subject to an input. Removing loose references must not silently remove meaningful story prose.

Apply saved review feedback to other proposals where the same principle applies. Preserve feedback history and original before snapshots; revise the after snapshots and rationale so the proposal receives a new content hash. For product cleanup, verify each removed technical specification against its canonical device/software destination. For composition lines, merge useful legacy `role` text into descriptive `element_type` and remove `role` in the proposed after snapshot; preserve prior classifications and the exact before snapshot. Keep commercial terms in the product, use repeatable semantic specification types, and put an explanation in `description` and the actual term in `value`. Group inseparable relocations and BOM changes; use explicit prerequisites for shared definitions without overlapping whole-record proposals.

For events/processes, minimize top-level subjects. Document any exception in editorial evidence. Product launch links are authoritative when present; do not remove the only surviving launch association before its replacement exists. Distinguish later promotion and external participation. Delivery processes own meaningful product/implementation outcomes; marketing execution processes do not create their promoted catalogues.

The current model does not support pricing information. Remove prices, fees, discounts, price histories and pricing placeholders from proposed product, event, process and campaign records; check narrative fields as well as specifications. Do not import legacy pricing or relocate it into other record types. Retain non-price service scope, duration and eligibility. Preserve Regular Support’s specifically author-retained 10% depot-repair discount; do not re-propose its removal without a new instruction. Preserve immutable before snapshots and historical decisions so review remains accurate; changes to existing foundation content still require Changes confirm.

Apply the composition and software-distribution defaults in the [model guide](data_model/MODEL_GUIDE.md). Trace first use through pinned version paths, document inferred revision assignments and retain unresolved hardware questions as discussions. Use `simulation_end` only for a final composition end. Migrate assumption text to `topic` and `statements` through complete-record proposals.

Keep the existing date precision. A later-stage resource can be an input to the relevant work without being available at the whole process's start. Do not turn a commitment, pilot or demo into a completed delivery or successful qualification. Keep child categories empty when changing ownership, and include all affected records in the same coherent proposal.

## Proposals and authorization

Every addition, revision and removal under `data_foundation/` requires author authorization through Changes confirm. Submit each proposed change in `data_storytelling/change.json`. A proposal has stable `id`, `category`, `title`, `reason` and `elements[]`; each element contains `record_type`, `record_id`, complete `before` and complete `after` snapshots. Use `before: null` for additions and `after: null` for removals. Preserve the current before snapshot when refining a pending proposal; change its after snapshot and explanation.

When a supported edit is not yet available, use a `discussion` entry with `elements: []`, `affected_record_ids` and `findings`. Explain the problem and the decision needed; never fabricate no-op before/after changes just to obtain authorization. The schema is [discussion.schema.json](../schemas/storytelling/discussion.schema.json). Discussions accept remarks and removal but cannot authorize records. When remarks support a concrete edit, preserve the ID and feedback history, replace the discussion-only fields with complete elements, and obtain fresh review of the new hash.

Group inseparable operations, including identity moves and their dependent references, in one proposal. Avoid overlapping whole-record snapshots in separate proposals. Use `depends_on_change_ids` for separable prerequisites; it is not a general scheduling engine. Use exact committed `annotation_ids` where a proposal addresses feedback. Approval resolves only an unchanged current open annotation; preparing a proposal does not resolve it.

Changes confirm selects and saves complete proposals. References do not authorize other records. Submit imports through the same proposal workflow. The author’s authorization applies the reviewed foundation changes and records the decision. Never fabricate approval or update an authorized hash simply to satisfy a validator. Historical decisions are immutable.

Schema deployment is separate from story authorization; the saving API cannot apply schema proposals. Obtain approval when a schema extension is not already authorized. Keep schemas, registry/manifest, runtime consumers, tests and documentation consistent in one deployment.

## Dataset and evidence paths

Use `datasetPath()` from `code/model-contract.js`; do not assume every filename equals its type. `external_product` uses `data_foundation/external_products.json`, while its envelope, ID prefix and proposal type remain singular. New specification entries use the technology chapter format; the former role-labelled format is readable only in historical snapshots and is rejected by the active schema. Follow [external-product and standards rules](data_model/ECOSYSTEM_STANDARDS.md).

Current editorial evidence may live below `data_storytelling/review_evidence/`. These supporting files are not foundation datasets, authorization targets or a substitute for the live queue. Store per-reference rationale and temporary exceptions there. Historical storytelling reports and superseded proposal narratives belong in `docs/archived/` with an explicit historical label. Existing `archived_no_longer_valid/` snapshots and checksum inventories remain unchanged.

The [standard contract authoring guide](../data_storytelling/STANDARD_CONTRACT.md) lives with the review material at the author’s request. Other current documentation belongs in `docs/` and `docs/data_model/`. Update navigation and relative links when moving files. Do not leave obsolete phase-status reports in the active guides. Keep a relocation index for archived material and retain the source commit so original content is recoverable. Archived snapshots may contain original paths; interpret them at their recorded baseline.

## Validation and publishing

Run checks appropriate to the change:

```sh
npm ci
npm run validate:data
npm run validate:calculation
npm run validate:docs
node tools/generate-foundation-spec.js
npm run build
node --test tests/model/*.test.js tests/review/*.test.js tests/server/*.test.js
CHROMIUM_PATH=/usr/bin/chromium npm test
```

Migration-evidence tests live in `tests/migration/`; run them when changing archives, links or migration logic. Investigate failures against the unchanged baseline rather than rewriting historical evidence to make them pass. `node tools/validate-foundation.js --complete` additionally requires every foundation record to be authorized and can legitimately fail while pending records exist.

Validate grouped proposals through the real transaction code in memory; never use a production authorization endpoint for tests. Verify no unintended foundation or authorization changes occurred. Regenerate `docs/data_model/FOUNDATION_SPECIFICATION.md` after schema changes. Generated viewer assets are ignored by Git and must be included in static publication.

The optional `npm run validate:catalogue` checks the stricter catalogue target against the live foundation; all current offerings pass it, but future edits can fail it even when the compatibility schema accepts them. It is separate from the active schema and saving service. See [catalogue validation](data_model/CATALOGUE_VALIDATION.md) for proposal simulation and the required activation order.

The maintained branch is `main`. Publish the authorized implementation and reviewable proposals there, leaving content authorization to the author. Check the resulting remote commit. Frontend, backend and `AION_BRANCH` must agree with the schema version; see [Render setup](RENDER_SETUP.md).

## Specifications and current migrations

Use the [model guide](data_model/MODEL_GUIDE.md), [standards guide](data_model/ECOSYSTEM_STANDARDS.md) and [market-response guide](data_model/MARKET_RESPONSES.md). All current campaigns use timeline records and all external products use technology-style chapters. Their legacy schema variants are retired. Preserve legacy standard IDs until their specifications and references migrate together through Changes confirm. Use contract revision history for published editions. Market-response impact sections are available, but migrating existing subjects and descriptions remains a later reviewed task.

Root device/software/base-part technical specifications are current. Populated legacy technical definitions still coexist in stored records and remain schema-supported; the viewer prefers the root narrative. Do not maintain competing definitions or delete stored legacy data outside a reviewed migration. Socket groups belong to composition versions.

Historical preparation and verification scripts target pinned migrations; they are not general maintenance commands. Many assert that their original proposals are still pending and will fail after approval. Use them only against their stated evidence/baseline, or write a focused verifier for the current proposal set. Never regenerate an approved or superseded queue to make an old verifier pass.

Six empty-only declarations have been retired; `minimum_resources.application_ram_bytes` remains in 32 software records. Inspect both live data and pending after snapshots before further schema retirement. The audit is in `data_storytelling/review_evidence/market-impacts-and-sales/retirement.json`. Existing technical definitions are populated, not unused schema branches.

### Writing technical narratives


Read the complete record and its relevant implementation references before writing. Organize the explanation around the object’s purpose, architecture, operation and limitations, choosing the chapters appropriate to that particular component or software edition. Source property order, nesting and names are not an outline. Write connected prose; avoid field labels disguised as sentences, one-property chapters, duplicated feature inventories and repeated numerical facts.

Interpret overlapping definitions together. For example, an adapter’s platform profiles and host-qualification maps may express the same host ceilings; explain those profiles once. Combine numeric or textual enumerations into one meaningful list/range parameter rather than position-indexed keys. Preserve distinctions that matter: different host ceilings, clock domains, memory banks, engineering targets versus measured results, and qualified versus planned compatibility. Distinct record references still use individual, semantically named keys with explicit roles because each reference parameter identifies one object. Reuse a reference parameter when the same relationship is mentioned again; omit redundant self references.

Socket groups belong only to composition history and must never be traversed into narrative chapters or parameter tables. Concision must preserve functional and qualification constraints; derived totals may be explained by their constituent quantities instead of being stored repeatedly. Put long statements and Boolean assertions in prose. Preserve canonical numeric validation keys and units. Commercial prices, adoption-price formulas and entitlement labels are not engineering specifications and must not be copied into the new sections. Document such exclusions in editorial evidence while preserving immutable source snapshots.

When preparing a computer specification, first inspect its installed base BOM. Keep host interfaces and socket compatibility on the base computer, but place separately fitted video-card implementation and modes on that card. Preserve the reviewed hardware boundary and all meaningful limits.

## Calculations and documentation

Annual sales in `data_calculation/annual_sales.json` may be edited and reassessed directly. They do not require Changes confirm, foundation authorization entries or hash updates. Run `npm run validate:calculation`; record the scope, unit, basis and uncertainty. Do not fabricate estimates to fill an empty list or aggregate overlapping scopes. No existing sales engine or automatic invalidation is implied.

For documentation maintenance, check `code/model-contract.js`, the manifest, schemas, runtime consumers and current records. Run `node tools/generate-foundation-spec.js` and `npm run validate:docs`. Preserve immutable evidence and archived documents. Mark approved/superseded design proposals clearly and link their current guide. Update documentation-viewer navigation when adding a guide.

For shared manufacturing resources, use a `production_line` capability with dated configurations and link recipe capabilities through `production_line_id`. Configuration installation alone does not authorize a production claim. Group edits atomically when dated qualification, process ownership, removed events and supplied BOMs depend on one another. Record capacity arithmetic and audit results in review evidence; retain actual test evidence separately from a proposed alternative-history outcome. When consolidating an event into process steps, redirect live discussion findings to the surviving process and preserve their original snapshot in review evidence.
