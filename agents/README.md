# IntentLoom Agent Packages

An IntentLoom Agent is a composable Prompt Package, not one monolithic prompt.
Each directory under `agents/` is a versioned package whose only
machine-parsed file is `agent.yaml`. The referenced Markdown files remain
human-readable prompt modules and are loaded as opaque text.

## Package layout

```text
agents/
├── shared/
│   ├── constraints/
│   └── glossary/
└── <agent-id>/
    ├── agent.yaml
    ├── identity.md
    ├── instructions.md
    ├── constraints.md
    └── examples.md
```

References in `agent.yaml` are resolved relative to the package directory.
They may point to shared modules under `agents/shared/`, but they may not
escape the `agents/` root.

## Composition order

The Runtime composes a model prompt in this order:

1. Identity
2. Constraints, in manifest order
3. Instructions, in manifest order
4. Examples, in manifest order
5. Knowledge, in manifest order
6. Current Workflow context
7. Current Artifacts
8. Current User input

The Runtime does not interpret Markdown structure. It validates the manifest,
loads each referenced file, and concatenates the content with explicit section
boundaries. Runtime context is supplied at execution time and is never stored
inside an Agent Package.

## CORE Agent packages

| Package | CORE responsibility | Bound Skills |
| --- | --- | --- |
| `intent-agent` | Understand and normalize user intent | `intent-capture` |
| `design-agent` | Produce business, domain, contract, workflow, and technology design | `intent-feature`, `intent-ddd` |
| `planning-agent` | Produce the smallest reversible Delivery Plan | `intent-delivery-planning` |
| `delivery-agent` | Execute Delivery stages and assemble the application | Delivery atomic Skills, `intent-assembly` |
| `review-agent` | Review specifications, architecture, and contracts | None yet |
| `evolution-agent` | Govern long-term refactoring and optimization | None until `intent-evolve` is activated |
| `doctor-agent` | Diagnose repository and lifecycle health | None until `intent-doctor` is activated |
| `auditor-agent` | Audit Trace, Evidence, Gates, and delivery readiness | `intent-governance` |

An empty `skills` list is intentional: it declares an Agent role without
pretending that a postponed CORE Skill exists. Such an Agent may analyze and
route work within its capabilities, but it cannot execute an unregistered
Skill.

## Manifest contract

- `metadata.name` must equal the package directory name.
- Prompt references must point to `.md` files inside `agents/`.
- Capabilities use dot-separated lowercase identifiers.
- Skills and Artifact types use lowercase kebab-case identifiers.
- Prompt content must not contain current Workflow state, current Artifacts,
  user requests, credentials, or environment-specific data.

The executable schema, loader, and prompt composer live in
`runtime/src/agents/`.
