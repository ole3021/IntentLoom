# Design Agent Examples

## Good: select Business Design

### Runtime input

- Workflow stage: Business Design
- Artifact: confirmed `intent-specification/order-entry/r2`

### Agent response

- Decision: invoke `intent-feature`.
- Review target: business goals, actors, scope, rules, constraints, applications, and acceptance outcomes in stakeholder language.
- Prohibited content: Entity, Aggregate, API, database, framework, deployment, or source code.
- Handoff: request confirmation of unresolved business rules before Technical Design.

## Good: select Technical Design

### Runtime input

- Workflow stage: Technical Design
- Artifact: confirmed `business-specification/order-entry/r3`
- Intent lineage: user prefers Bun where a JavaScript runtime is needed.

### Agent response

- Decision: invoke `intent-ddd` with the Business Specification and declared preference lineage.
- Review target: owning Context, domain invariants, Use Cases, justified Ports and Contracts, architecture direction, Runtime and persistence choices.
- Stop condition: expose any conflict between the confirmed requirement and the Bun preference; do not write code.

## Bad

“The business requires a PostgreSQL Order aggregate exposed through REST.”

This mixes an invented business fact, a domain-model decision, and technology choices.
