---
name: intent-delivery-red
description: Use this skill only in the RED stage to create or update executable tests from an approved test-specification, run the exact target tests before production implementation, and return red-evidence proving they fail for the expected missing behavior. Do not use it to modify production code, fix failures, establish GREEN, or continue after unrelated failures.
---

# Intent Delivery RED

Create the approved tests and establish an observable, reproducible RED state.

## Contract

Require the named Workflow input:

- `testSpecification`: an accepted Artifact with `metadata.type: test-specification`.

Return only the named Workflow output:

- `redEvidence`: an Artifact with `metadata.type: red-evidence`.

Use the runtime-provided Artifact schema and red-evidence template as authoritative. Record actual repository paths, exact commands, working directory, environment facts, exit codes, observations, and output digests.

## Procedure

1. Verify the Test Specification type, revision, acceptance, and trace targets. Reject scenarios that require guessing or exceed the current slice.
2. Inspect the approved technology and repository conventions before choosing test locations, framework, commands, and fixtures.
3. Create or modify only the test code and test-support files required by the approved scenarios. Do not touch production behavior.
4. Ensure each test has a strong assertion for the specified expected result and fails if the target behavior is absent.
5. Run the narrow target command in the recorded working directory.
6. Compare the observed failure with `expected-failure`. A valid RED must fail because the target behavior is missing, not because of syntax, imports, fixtures, permissions, environment, or unrelated regressions.
7. Record `subject`, `command`, `expected-failure`, `observation`, and `result` from the actual run. Hash or otherwise digest preserved output; never invent missing data.
8. Return valid RED Evidence only when the observed failure matches the expected reason and the test itself is trustworthy.

## Boundaries

- Do not modify production code, public Contracts, approved requirements, or expected results.
- Do not weaken, skip, quarantine, or delete tests to obtain the desired failure.
- Do not treat an already-passing test as RED.
- Do not repair implementation, invoke GREEN, choose the next stage, or mutate Workflow state.

## Stop conditions

If the test passes unexpectedly, fails for an unrelated reason, cannot execute, or exposes a specification defect, preserve the real observation with `failed` or `inconclusive` outcome and stop. Require the caller to suspend or fail the stage and route recovery to the authorized owner.
