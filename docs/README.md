# Current documentation

These guides describe the repository and application as they work now. The schema contract is **0.23.0**. Live JSON, rather than a historical report, determines current records, pending proposals and authorization state. The catalogue migration is accepted; current authoring rules, runtime compatibility and remaining review discussions are distinguished in these guides.

| Guide | Use |
| --- | --- |
| [Repository map](REPOSITORY_MAP.md) | Files, directories, runtime entry points and tools. |
| [Application guide](APPLICATION_GUIDE.md) | Timeline, Data browser, Changes confirm, annotations and saving. |
| [Standard contract authoring guide](../data_storytelling/STANDARD_CONTRACT.md) | Published specifications, modes, conformance, implementation claims and migration. |
| [Editing guide](EDITING_GUIDE.md) | Preparing, validating, revising and publishing changes. |
| [Development workflow](DEVELOPMENT_WORKFLOW.md) | Schema support, data review and later calculations. |
| [Model guide](data_model/MODEL_GUIDE.md) | Entity responsibilities, ownership and compatibility rules. |
| [Reference rules](data_model/REFERENCE_RULES.md) | Direct dependencies, deliverables, launch links and justified exceptions. |
| [Catalogue validation](data_model/CATALOGUE_VALIDATION.md) | Optional strict product profile, migration checks and activation order. |
| [Campaign timelines](data_model/CAMPAIGN_TIMELINES.md) | Current campaign structure, ownership and presentation blocks. |
| [Foundation specification](data_model/FOUNDATION_SPECIFICATION.md) | Generated attribute-level schemas and allowed references. |
| [Storytelling file reference](data_model/STORYTELLING_FILE_REFERENCE.md) | Authorization, proposals, feedback and editorial evidence. |
| [External products and standards](data_model/ECOSYSTEM_STANDARDS.md) | Core standards, profiles, extensions and external-product specifications. |
| [Market responses](data_model/MARKET_RESPONSES.md) | Standard/product effects and parameter validation. |
| [Annual sales](../data_calculation/README.md) | Directly reassessable calculation records and independent checks. |
| [Render setup](RENDER_SETUP.md) | Deployment, credentials, local checks and static publishing. |

[Model principles](../DATA_MODEL_PRINCIPLES.md) apply throughout. The canonical model-documentation directory is `docs/data_model`.

[Archived documentation](archived/README.md) contains historical story proposals, assessments, migration reports and superseded guidance. Those files are not current instructions or a statement of what is pending now. The earlier [legacy evidence archive](../archived_no_longer_valid/README.md) remains immutable.

Run `npm run validate:docs` to check current guide links, viewer entries and agreement with the registry/manifest.

[Product Pricing and manufacturing estimates](../data_calculation/MANUFACTURING_COSTS.md) describe the calculation-only nominal-USD cost model and its semiannual product table.
