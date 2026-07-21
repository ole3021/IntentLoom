---
name: intent-delivery-planning
description: Use this skill when the Planning stage must transform one confirmed technical-specification Artifact into a delivery-plan of minimal, reversible, independently verifiable vertical slices with explicit changes, dependencies, checkpoints, rollback, and validation. Do not use it to redesign, write tests or code, execute commands, or advance the Workflow.
---

# Intent Delivery Planning

Plan the smallest safe implementation slices authorized by one fixed Technical Specification revision.

## Contract

Require the named Workflow input:

- `technicalSpecification`: a confirmed Artifact with `metadata.type: technical-specification`.

Return only the named Workflow output:

- `deliveryPlan`: an Artifact with `metadata.type: delivery-plan`.

Use the runtime-provided Artifact schema and delivery-plan template as authoritative. Pin the input revision and trace each plan statement to exact Requirement, Use Case, Contract, architecture, and acceptance statement IDs.

## Procedure

1. Verify the input type, immutable revision, confirmed status, and completeness needed to plan without guessing.
2. Choose one minimal `objective` that produces an observable vertical slice through the approved inbound boundary, Use Case, domain behavior, outbound dependencies, and result.
3. Decompose the objective into ordered `step` statements that can each be independently checked. Record dependencies with stable statement IDs.
4. Describe expected `change` targets and responsibilities precisely enough to bound the work, without writing implementation content.
5. Define a recoverable `checkpoint` before each risky or stateful change.
6. Define a concrete `rollback` for each step, including Contract, data, migration, or cross-Context effects when applicable.
7. Define observable `validation` checks and the Evidence each step must produce. Include target tests, regression scope, and build or runtime checks only where the design requires them.
8. Order slices by dependency and risk. Prefer completed behavior over horizontal layer batches.
9. Return the plan for caller review; do not execute it.

## Boundaries

- Preserve approved requirements, design, public Contracts, and exact input revision.
- Do not resolve a design gap inside the plan.
- Do not write or modify tests, source, migration, configuration, Workflow, Trace, or Evidence.
- Do not run commands or claim an observed result.
- Do not include unrelated cleanup or speculative infrastructure.

## Stop conditions

Stop and return a structured finding through the caller when an implementation step would require an unapproved design decision, missing Contract behavior, unknown migration policy, or changed business meaning. Route the issue to the owning Design or human decision instead of guessing.
