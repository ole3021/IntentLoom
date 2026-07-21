---
name: intent-delivery-implementation
description: Use this skill only in the Implementation stage after valid RED to make the smallest production changes authorized by a fixed technical-specification, delivery-plan, test-specification, and red-evidence, then return an implementation-change-set. Do not use it to redesign requirements, alter tests, include unrelated refactoring, claim GREEN, or advance the Workflow.
---

# Intent Delivery Implementation

Implement only the approved failing delivery slice and describe the exact change set.

## Contract

Require the named Workflow inputs:

- `technicalSpecification`: the fixed confirmed Artifact with `metadata.type: technical-specification`.
- `deliveryPlan`: the accepted Artifact with `metadata.type: delivery-plan` for that revision.
- `testSpecification`: the accepted Artifact with `metadata.type: test-specification` for the current slice.
- `redEvidence`: valid Artifact with `metadata.type: red-evidence` from the approved tests before production implementation.

Return only the named Workflow output:

- `implementationChangeSet`: an Artifact with `metadata.type: implementation-change-set`.

Use the runtime-provided Artifact schema and implementation-change-set template as authoritative. Pin all inputs and trace every changed file and behavior to exact plan, design, scenario, and RED statement IDs.

## Procedure

1. Verify input types, revisions, lineage, and that RED is valid for the exact current tests and repository baseline.
2. Inspect the current implementation, owning Context, public Contracts, dependency direction, and project conventions before editing.
3. Implement the smallest behavior that satisfies the approved scenarios and design. Preserve Context ownership and keep domain logic behind approved Ports and Adapters.
4. Modify only files authorized by the current plan slice. Add necessary production or configuration files only when the Technical Specification and plan require them.
5. Treat tests and expected results established in RED as locked. If a test defect requires change, stop and invalidate the current RED rather than editing it here.
6. Run narrow feedback checks when useful, but leave the authoritative target and regression proof to GREEN. Do not label an implementation-time observation as GREEN Evidence.
7. Record `requirement`, `change`, every affected `file` and operation, optional affected `contract`, and associated `test` references.
8. Record any material deviation only as a `decision` reference supplied by the authorized owner. Never approve the deviation yourself.

## Boundaries

- Do not change confirmed requirements, business meaning, design, Contracts, tests, or acceptance outcomes.
- Do not weaken, skip, delete, or rewrite a test to make implementation easier.
- Do not perform unrelated refactoring, cleanup, dependency upgrades, or speculative infrastructure work.
- Do not fabricate command results, GREEN Evidence, Trace, or completion.
- Do not call GREEN or advance Workflow state.

## Stop conditions

Stop and return a structured finding through the caller when valid implementation requires a design change, a public Contract change not in scope, a test correction, new business meaning, or work outside the approved plan. Preserve partial work honestly and route to the owning stage.
