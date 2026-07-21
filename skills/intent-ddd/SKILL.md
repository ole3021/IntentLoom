---
name: intent-ddd
description: Use this skill when the Technical Design stage must map a confirmed business-specification, plus declared Intent technical preferences, into a code-free technical-specification with logical DDD and hexagonal design separated from physical technology, persistence, and deployment design. Do not use it for business clarification, planning, tests, or implementation.
---

# Intent DDD

Produce one traceable Technical Specification that separates business-semantic design from physical technology design.

## Contract

Require the named Workflow inputs:

- `businessSpecification`: a confirmed Artifact with `metadata.type: business-specification`.
- `intentSpecification`: the fixed lineage Artifact with `metadata.type: intent-specification`, used only for user-declared `technical-preference` statements.

Return only the named Workflow output:

- `technicalSpecification`: an Artifact with `metadata.type: technical-specification`.

Use the runtime-provided Artifact schema and technical-specification template as authoritative. Trace logical decisions to Business Specification statement IDs and technology choices to declared preferences or explicit design decisions.

## Procedure

1. Verify both input identities and versions. Require confirmed business meaning; treat Intent technical preferences as preferences rather than requirements unless explicitly constrained.
2. Define `context` boundaries by semantic ownership of rules and decisions, never by service, package, database, team, or deployment topology alone.
3. Define only justified `domain-model` concepts and invariants. Avoid speculative modeling for structural symmetry.
4. Define each `use-case` with input, result, business failure, and source acceptance statements.
5. Add `port`, `event`, and `contract` statements only when a use case or external interaction requires them. State direction, ownership, observable behavior, and compatibility expectations.
6. Summarize technology-independent material in `domain-design` and list its included statement IDs.
7. Map the logical design to `architecture`, `technology`, optional `data-store`, and optional `deployment`. Explain trade-offs and the treatment of user preferences.
8. Summarize physical material in `technology-design` and list its included statement IDs.
9. Record material, long-lived choices in `decision` only with supplied ADR/RFC references or an explicit request for the decision owner to create one.
10. Return a draft until required Context boundaries and material trade-offs receive human confirmation.

## Boundaries

- Preserve confirmed goals, rules, scope, and acceptance outcomes exactly.
- Keep Context ownership distinct from application and deployment boundaries.
- Do not invent business facts or change the Business Specification to simplify design.
- Do not write source code, executable tests, migrations, configuration, or an implementation plan.
- Do not advance Workflow state or begin Delivery.

## Stop conditions

Stop and return a structured design finding through the caller when the business input is incomplete, a preference conflicts with a confirmed requirement, or a material boundary or trade-off requires human judgment. Do not hide the gap inside a technical choice.
