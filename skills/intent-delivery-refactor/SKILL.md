---
name: intent-delivery-refactor
description: Use this skill only in the Refactor stage after valid green-evidence to improve the structure of the approved implementation-change-set while preserving observable behavior, business meaning, contracts, and tests, then return a refactored-change-set with verification. Do not use it to add features, alter tests or contracts, fix a failed GREEN, redesign, or advance the Workflow.
---

# Intent Delivery Refactor

Improve structure only after GREEN and prove that required behavior remains unchanged.

## Contract

Require the named Workflow inputs:

- `implementationChangeSet`: the current Artifact with `metadata.type: implementation-change-set`.
- `greenEvidence`: valid passed Evidence with `metadata.type: green-evidence` for that exact change set and baseline.

Return only the named Workflow output:

- `refactoredChangeSet`: an Artifact with `metadata.type: refactored-change-set`.

Use the runtime-provided Artifact schema and refactored-change-set template as authoritative. Preserve stable requirement, Contract, test, and file references.

## Procedure

1. Verify input types, revisions, lineage, passed GREEN outcome, result digest, and unchanged repository baseline.
2. Identify a concrete structural problem in the changed scope: duplication, poor naming, misplaced responsibility, unnecessary coupling, or violated dependency direction.
3. State the `invariant` set before editing: observable outcomes, business meaning, public Contracts, test expectations, and compatibility promises that must remain unchanged.
4. Make the smallest behavior-preserving structural change. Stay inside the files and ownership boundary of the approved slice unless an explicitly authorized dependency move is required.
5. Rerun the same target and regression checks represented by GREEN, plus any focused check needed by the structural change.
6. Record the `refactor` reason, every affected `file` and operation, the preserved `invariant`, and actual `verification` with Evidence references.
7. If no justified structural improvement exists, record an explicit no-change refactor result with the preserved invariant and verification rather than inventing edits.

## Boundaries

- Do not change behavior, requirements, business semantics, public Contracts, schemas, expected results, or tests.
- Do not add features, fix unrelated defects, upgrade unrelated dependencies, or broaden the approved slice.
- Do not refactor on failed, stale, or inconclusive GREEN Evidence.
- Do not conceal a breaking change under refactoring language.
- Do not invoke Validation or advance Workflow state.

## Stop conditions

If behavior or a Contract must change, or any required verification fails after refactoring, preserve the actual result and stop. Revert only the skill's own safe uncommitted refactor when authorized; otherwise return a structured finding and recovery handoff through the caller.
