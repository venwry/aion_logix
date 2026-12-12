# Authoring standard contracts

Use this guide alongside the [foundation principles](../DATA_MODEL_PRINCIPLES.md), [reference rules](../docs/data_model/REFERENCE_RULES.md) and [schema](../schemas/standard_contract.schema.json). The [field catalogue](../docs/data_model/FOUNDATION_SPECIFICATION.md#standard_contract) lists machine constraints. Examples illustrate authoring choices. They confer no historical dates, rights or qualifications.

## 1. Decide who owns the fact

Ask whether two independent implementations must agree on a fact to interoperate. If so, put the published requirement in the contract. For a fact about one implementation, identify the narrowest owner below.

| Question | Authoritative location |
| --- | --- |
| What must an independent implementer send, receive, expose or accept? | Contract publication chapters for common rules, modes for individually addressable capabilities, conformance chapters for pass criteria. |
| How can the result be achieved? | Technology for a reusable method, algorithm, architecture or fabrication technique. Explain the mechanism and trade-offs. Keep genuine engineering dependencies in technology links. |
| What does this chip actually implement? | Base part for part identity, electrical limits, memory organisation, supported revisions and silicon-specific restrictions. |
| What does this assembled card, computer or dock provide? | Device for installed interfaces, port and slot counts, attainable combinations, firmware restrictions and measured performance. Put fitted parts and internal socket choices in composition history. |
| What does a program deliver? | Software edition for target, dependencies, resources, utilities, adapters, fallbacks and supported contract profiles. |
| What does the buyer receive? | Product for package, included components, entitlements, delivery and service scope. Use composition for quantities. Identify separately offered options only when relevant to the offer. |
| What does another manufacturer offer? | External product for its own implementation, provider and release. A separate impact entry describes the effect on a family or product. |
| Who controls rights, votes, obligations and marks? | Agreement clauses for terms, actor records for identities, contract management history for actual roles and periods. A contributor need not own the intellectual property. |
| What happened and when? | Event for the day's release, signature or finding. Process steps for development, successive trials, applications and adoption. Campaign steps for presenters and demonstrations. Market response for evidenced reactions. |
| What rule applies beyond one specification? | Assumption for a general policy only. Keep balances and money movements in the financial ledger. Exclude product prices and sales figures. |

Split mixed prose sentence by sentence. A display timing limit, the controller circuit that achieves it, and a particular monitor passing a test belong respectively to the contract, the implementation and the recorded qualification. Reference each owner instead of reproducing its table.

## 2. Establish identity and management

[The dataset](../data_foundation/standard_contract.json) contains one object with the array `standard_contract`. Keep one entry per independently maintained family. Publish the entire record through Changes confirm. Do not authorize a mode or revision separately.

- **id** — permanent `standard_contract.<family>`. Each suffix segment starts with a lowercase ASCII letter or digit and may also contain underscores and hyphens. Keep IDs stable through renaming, changes of chair and adoption.
- **name** — public family name. Use the edition's historical title in `publication_name` when different.
- **description** — identify implementers, the interoperability promise and boundaries with adjacent standards. Leave details to the edition.
- **managed_by** — one or more entries. Each uses an existing organisation's `actor_id` and a specific `role`. Identify the governing body explicitly. Include member responsibilities separately. Invitations, proposed chairs and interested observers belong in the process until accepted.
- **valid_from / valid_to on a manager** — include the bounds that limit participation. Omit a start for participation since inception and an end for ongoing participation. A role change closes the old entry and opens another, preserving the same actor ID. Simultaneous distinct roles are legitimate. Use the precision of the evidence. Never infer a transfer of ownership from an engineering role.
- **related_technology_ids** — required unique list of directly relevant engineering technologies. Use an empty list when none apply. Do not link other contracts, implementations or every technology used by a reference computer here.

For example, AION Labs can first maintain Video Link alone, later chair PCVideo and supply controller expertise while PCVideo governs the specification. An IEEE project application alone does not establish IEEE publication or management. DRI can administer CP/M Alliance directly. A consortium is optional.

**Family boundaries.** PC Peripherals groups two independently implementable families, FlexiBUS and the monitor link that develops into PCVideo. Preserve their independent clocks and test results. PCbus32 handles bus behaviour, resource declarations and firmware discovery for general and video slots. PCVideo handles graphics services, modes and monitor signalling. Keep features within their family while the same authority publishes and tests them there. A host platform may require several standards. Identify their applicable editions in publication prose and leave the underlying requirements in those families.

## 3. Record an edition

`revision_history` is a nonempty array of complete published editions, earliest first. A reader must be able to implement an edition without merging prose from earlier entries. Repeating unchanged requirements inside complete historical snapshots is intentional. Avoid parallel copies in other datasets.

| Field | Instruction |
| --- | --- |
| `id` | Append one stable segment to the family ID, for example `.v1_0`. Use the display version separately. Never renumber existing references. |
| `version` | Required nonblank unique text within the family. Distinguish specification editions from kit, compiler, driver, product and firmware versions. |
| `publication_name` | Optional historical title. Omission uses the family name. Preserve the title in force at publication. |
| `standard_designation` | Optional formal designation assigned to this edition. Omit while pending. Never invent a number or treat a draft identifier as adoption. Record dated adoption in the timeline. |
| `valid_from` | Required first effective date for this edition. A prototype, press preview or charter alone is insufficient. |
| `valid_to` | Optional last valid period on formal withdrawal. Omit for continuing editions. A successor can coexist with its predecessors. Withdrawal preserves historical claims. |
| `publication_specification` | At least one chapter defining the common interface. |
| `mode_specification` | Required array, empty if the publication has no independently identifiable profiles. |
| `conformance_specification` | At least one chapter describing observable checks and success criteria. |

All bounds use the shared calendar object, for example `{"value":"1980-06","precision":"month"}`. Use `year` with YYYY, `month` with YYYY-MM and `day` with YYYY-MM-DD. Do not manufacture a day, use an event ID, a composition horizon or null. A partial date cannot establish ordering within that period. If a necessary date is unknown, defer the edition and raise a discussion against existing records.

Add a revision when published behaviour, available profiles or pass criteria change. A new CPU speed, RAM size, successful test, chairman or board model alone changes no contract. If a revision adds a mode, assign IDs under the new revision even to retained modes. Preserve old references. Record draft work as process steps until effective. No fixed revision cycle applies.

## 4. Write the three specification sections

**Publication** covers the shared vocabulary, endpoints and roles, baseline behaviour, data representation, dependencies, discovery, negotiation, units, timing, limits, errors and fallback where applicable. Distinguish mandatory, conditional and optional behaviour. Identify which side initiates an operation and what happens if the peer lacks it. Describe the external interface without prescribing an internal design unless required for interoperability.

**Modes** identify capabilities a producer, consumer, host or tool can claim separately. Each has exactly `id`, `name`, `description` and `parameters`. Append a single stable segment to the full revision ID. Explain what selects the mode, its prerequisites, distinguishing behaviour and limits. Place common rules once in publication chapters. A mode has no nested chapters, separate dates or implied hierarchy. A parameter such as clock tolerance belongs inside a mode when it only qualifies that mode.

| Family | Potential modes when published separately | Keep elsewhere |
| --- | --- | --- |
| FlexiBUS | Negotiated transfer rate, printer class, pointer reports, keyboard class | Port count, controller part number and individual printer models |
| PCVideo | Raster and depth combination, monitor transmission profile, Mosaic operations, independent output selection | Installed VRAM, fitted DAC, actual simultaneous displays and measured drawing speed |
| CP/M Alliance | Independently tested CP/M-80 application behaviour and GlyphOS/GlyphUI ABI | Test-kit delivery, licensed runtime implementation and each manufacturer's result |
| AION C | CP/M-80, native Apple II and ERA/Kinetix target profiles | Compiler build and host tools. S-100 alone identifies a bus, not a compilation target. |
| ERAline-32 | Separately qualified system or ABI profiles | Particular computer configurations and bundled programs |
| PCbus32 | General expansion, dedicated display slot, optional bus mastering | Physical socket population and fitted cards |
| MemSocket32 | Defined module organisation, timing or loading profile | Installed capacity and independently qualified module pairs |
| LogixLAN | Link rate or physical-medium profile | Particular adapter, cabling installation and higher-layer software |

**Conformance** states setup, required inputs, action, observable expected result, failure conditions and allowable claim. Separate baseline tests from tests conditional on an advertised mode. Specify the treatment of partial results, unsupported requests and changed implementations. Keep procedures in the contract, diagnostic programs in software editions, certification rights in agreements and actual findings in events or process outcomes. Do not infer a full pass from a single workload.

**Chapter and parameter rules.** Publication and conformance chapters each use a positive `number` unique within their own list, a descriptive `chapter_name`, plain-text `description` and `parameters`. Number each list from 1 in reading order. Both chapters and modes use local text pairs `{"key":"Width","value":"640 pixels"}`. Interpolate each key as `{Width}` in that description. Keys are nonblank, case-sensitive, unique locally and contain no braces. Values are nonblank strings. Include units, ranges and tolerances where applicable. Use an empty array for prose without parameters. Substitution is plain text and nonrecursive. A complete record ID used as a parameter must resolve. Use dedicated fields for structural links. In particular, keep embedded mode and revision IDs out of whole-record subject lists and record-valued parameters.

## 5. Declare an implementation

Use optional top-level `standard_compatibility` on a base part, device, software edition or external product. Omit it when there is no supported claim. Supply one entry per supported revision, with all three fields.

| Field | Meaning |
| --- | --- |
| `revision_id` | Exact embedded revision ID. Never use a family ID, a version range or “latest”. |
| `mode_ids` | Unique IDs within that revision. An empty list makes a revision-level statement only. It grants no optional mode and proves no certification. |
| `description` | State role, scope, limitations, configuration and evidence level. Distinguish an implementation, a test tool and a verified result. Identify the affected configuration or period if support varies. |

A tool can test a profile without being a certified host. An implementation can implement two revisions without supporting every mode of either. A family-level subject or impact reference does not establish support. Use `impacted_standards[].standard_id` for market effects on the whole contract. Existing standard-kind technology targets remain available during migration. Keep `technology_ids` for genuine technical dependencies.

**Example with a complete record.** The following fictional test interface uses an existing organisation to make the example checkable. Keep it out of the story. The first object is a contract entry. The second is a device fragment.

```json
{
  "id": "standard_contract.example",
  "name": "Example byte link",
  "description": "Transfers one unsigned octet between a sender and a receiver.",
  "managed_by": [
    {"actor_id": "actor.labs", "role": "Specification maintainer"}
  ],
  "related_technology_ids": [],
  "revision_history": [
    {
      "id": "standard_contract.example.v1_0",
      "version": "1.0",
      "valid_from": {"value": "1980-06", "precision": "month"},
      "publication_specification": [
        {
          "number": 1,
          "chapter_name": "Exchange",
          "description": "The sender passes one octet per call. The receiver echoes its value unchanged unless the optional complement mode is selected by both endpoints.",
          "parameters": []
        }
      ],
      "mode_specification": [
        {
          "id": "standard_contract.example.v1_0.complement",
          "name": "Complement",
          "description": "Return the received octet XOR {Mask}.",
          "parameters": [{"key": "Mask", "value": "0xFF"}]
        }
      ],
      "conformance_specification": [
        {
          "number": 1,
          "chapter_name": "Receiver test",
          "description": "Send every octet from 0 to 255. Require an identical response for each. If complement is claimed, repeat with both endpoints selecting it and require the bitwise complement each time. Any missing or incorrect response fails the tested behaviour.",
          "parameters": []
        }
      ]
    }
  ]
}
```

```json
{
  "standard_compatibility": [
    {
      "revision_id": "standard_contract.example.v1_0",
      "mode_ids": ["standard_contract.example.v1_0.complement"],
      "description": "Receiver implements echo and complement. Independent qualification remains open."
    }
  ]
}
```

### Apply the rule in common cases

1. **Printer and computer.** Check host and peripheral roles, shared rates, class, driver and power limits. Name a printer when supplied or specifically tested. Never turn one successful pairing into an exclusive external-device list.
2. **Graphics.** The controller emits a mode, the monitor accepts the signal and the driver exposes it. Verify all three plus memory, stride and timing. A second card also needs valid bus resources. Do not infer simultaneous output from independent mode claims.
3. **Internal expansion.** A socket may constrain compatible ROM cards or matched RAM modules. Keep those internal choices, quantities and installation multiples in construction data. A standard claim cannot override them.
4. **Software.** A successful native C rebuild proves only the tested source path. It does not establish binary compatibility. Test the OS ABI separately. A native display can satisfy an application interface through an adapter without implementing a particular monitor link.
5. **Certification.** Use a dated finding for a named configuration and the tested scope. Preserve failed, incomplete and untested cases distinctly. Check the applicable licensing terms before recording a mark.
6. **Cross-revision operation.** Look for explicit fallback or matching requirements in both publications. Similar names, a later date or a larger version do not prove compatibility. If unresolved, document the question in Changes confirm.

## 6. Migrate and verify

1. Pull current data. Read pending proposals and discussions. Inventory the entire source record, all inbound references and applicable constraints. Include descriptions, chapter parameters, nested definitions and historical changes in the review.
2. Classify each fact using section 1. Retain the engineering remainder under its original ID if meaningful. Otherwise replace all current references before retiring it. Preserve missing knowledge as uncertainty. Never backfill later features into earlier publications.
3. Use a single coherent proposal for interdependent records, including reference moves and removals. Check discussion targets and findings against the resulting live graph. Preserve immutable decisions and evidence. Follow the [editing guide](../docs/EDITING_GUIDE.md) for complete before and after records and dependent proposals.
4. Validate the live foundation, model, catalogue and documentation. Simulate approval and validate the resulting model and catalogue in a temporary copy. Check calculation freshness separately. Human review still determines actual compatibility, date precision, legal scope and test sufficiency.
