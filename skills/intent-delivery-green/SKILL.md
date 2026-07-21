---
name: intent-delivery-green
description: Use this skill only in the GREEN stage to verify an implementation-change-set against its fixed test-specification by running exact target, regression, typecheck, and build checks required by the plan, then return reproducible green-evidence. Do not use it to edit implementation or tests, hide failures, refactor, validate the whole delivery, or advance the Workflow.
---

# Intent Delivery GREEN

Establish whether the approved implementation actually passes its required checks.

## Contract

Require the named Workflow inputs:

- `testSpecification`: the fixed accepted Artifact with `metadata.type: test-specification`.
- `implementationChangeSet`: the Artifact with `metadata.type: implementation-change-set` for the same slice.

Return only the named Workflow output:

- `greenEvidence`: an Artifact with `metadata.type: green-evidence`.

Use the runtime-provided Artifact schema and green-evidence template as authoritative. Record exact commands, working directories, relevant environment, exit codes, complete outcomes, and immutable output digests.

## Procedure

1. Verify both input types, revisions, lineage, current repository baseline, and that the changed files match the declared change set.
2. Derive the target command from the approved scenarios and project conventions. Include required regression, Contract, typecheck, lint, build, or integration commands named by the plan.
3. Run each command without modifying tests, implementation, configuration, or expected results.
4. Record the exact executed command and working directory. Preserve relevant runtime, platform, dependency, and configuration facts needed for reproduction without exposing secrets.
5. Record every result, including partial, skipped, failed, timed-out, or inconclusive checks. Compute a digest over the retained result or log.
6. Mark the GREEN result passed only when all target tests and all required regressions pass on the stated baseline.
7. Map the evidence back to scenario, coverage, and change statement IDs.

## Boundaries

- Do not fix code, edit tests, weaken assertions, update snapshots without prior authorization, or change configuration to manufacture a pass.
- Do not omit a required failing regression because it appears unrelated.
- Do not infer success from prior runs, producer confidence, or partial output.
- Do not refactor, perform full Delivery Validation, call another skill, or advance Workflow state.

## Stop conditions

When any required check fails or cannot be reproduced, return truthful GREEN Evidence with `failed` or `inconclusive` outcome and stop. Require the caller to suspend or fail the stage and route recovery through the Workflow; never rewrite the outcome as success.
