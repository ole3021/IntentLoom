---
name: intent-delivery-test-design
description: Use this skill when the Test Design stage must transform a confirmed technical-specification and accepted delivery-plan into a test-specification of executable unit, integration, and acceptance scenarios traceable to requirements, use cases, contracts, failure branches, and observable outcomes. Do not use it to create test files, run tests, or implement behavior.
---

# Intent Delivery Test Design

Design executable scenarios for the approved delivery slice without modifying the repository.

## Contract

Require the named Workflow inputs:

- `technicalSpecification`: the fixed confirmed Artifact with `metadata.type: technical-specification`.
- `deliveryPlan`: the accepted Artifact with `metadata.type: delivery-plan` for the same Technical Specification revision.

Return only the named Workflow output:

- `testSpecification`: an Artifact with `metadata.type: test-specification`.

Use the runtime-provided Artifact schema and test-specification template as authoritative. Pin both input revisions and use stable trace targets.

## Procedure

1. Verify input types, revisions, lineage, status, and that the plan remains within the approved design.
2. Map every in-scope acceptance outcome, Use Case, public or inbound Contract, invariant, and business failure to at least one `scenario`.
3. Select the lowest useful test `level` for each behavior while retaining acceptance-level proof for externally observable outcomes.
4. State each optional `precondition`, one reproducible `action`, and an observable `expected-result`. Keep assertions at least as strong as the confirmed acceptance outcome.
5. Include negative paths, boundary cases, duplicate or concurrency behavior, compatibility behavior, and failure branches only when the specification makes them relevant.
6. Use `coverage` to map each scenario to exact Requirement, Use Case, Contract, Port, or failure references.
7. Define enough detail for RED to create deterministic tests, including fixtures and isolation boundaries when non-obvious. Do not prescribe arbitrary framework details absent from the Technical Specification.
8. Check that no plan step lacks a proving scenario and no scenario exceeds the current slice.

## Boundaries

- Do not change requirements, design, scope, or acceptance meaning.
- Do not weaken expected results to match current behavior.
- Do not write or modify executable test files, production code, configuration, or fixtures.
- Do not run commands, fabricate RED/GREEN state, advance Workflow state, or call the RED skill.

## Stop conditions

Stop and return a structured finding through the caller when a requirement is not testable from the supplied Contract, expected behavior is ambiguous, or the plan cannot be covered without redesign. Route the gap to Design or Planning rather than inventing an assertion.
