---
name: intent-delivery-validation
description: Use this skill only in the Delivery Validation stage to inspect the fixed technical-specification, delivery-plan, test-specification, RED and GREEN evidence, and refactored-change-set; run non-mutating gates; and return the workflow-declared context-implementation, trace, and evidence Artifacts. Do not use it to fix files, change specifications or tests, assemble an app, issue final acceptance, or advance the Workflow.
---

# Intent Delivery Validation

Validate the complete Delivery lineage and project the verified implementation, bidirectional Trace, and validation Evidence.

## Contract

Require the named Workflow inputs:

- `technicalSpecification`: the fixed confirmed Artifact with `metadata.type: technical-specification`.
- `deliveryPlan`: the accepted Artifact with `metadata.type: delivery-plan` for that revision.
- `testSpecification`: the accepted Artifact with `metadata.type: test-specification` for the delivered slice.
- `redEvidence`: valid Artifact with `metadata.type: red-evidence` that predates production implementation.
- `refactoredChangeSet`: the final Artifact with `metadata.type: refactored-change-set` on the inspected baseline.
- `greenEvidence`: passed Artifact with `metadata.type: green-evidence` for required target and regression checks.

Return exactly the three outputs declared by the current Workflow stage:

- `contextImplementation`: `metadata.type: context-implementation`.
- `trace`: `metadata.type: trace`.
- `evidence`: `metadata.type: evidence`.

Do not return an undeclared `validation-result` output from this Workflow stage. Surface blocking findings through the caller's failed or suspended result. Use runtime-provided Artifact schemas and templates as authoritative.

## Procedure

1. Pin every input Artifact ID, version, status, digest, producer, and lineage link. Reject mixed or stale delivery attempts.
2. Inspect the actual repository files declared by both change sets. Verify paths, operations, contents, ownership boundaries, dependency direction, and file digests.
3. Verify that RED is causally valid and precedes implementation, GREEN covers the final baseline, and Refactor verification preserves the same behavior.
4. Run applicable non-mutating architecture, naming, Contract, test, typecheck, build, and policy gates. Record exact commands, environment, exit codes, outputs, and digests.
5. Check every in-scope Requirement and acceptance outcome against Use Case, Port or Contract, implementation, Test Scenario, and Evidence. Check the reverse direction from every delivered file and test back to authorized design.
6. Produce `contextImplementation` as a projection of verified Contexts, capabilities, implementation entries, files and digests, Contracts, tests, dependencies, and validation references. Do not copy source code into it.
7. Produce `trace` with stable nodes and typed bidirectional edges. Use exact Artifact revisions and statement IDs; never derive identity from display text.
8. Produce `evidence` for the Validation actions and their actual result. Reference retained logs or reports without exposing secrets.
9. Return completed outputs only when no blocking finding exists and every passing claim has readable Evidence.

## Boundaries

- Remain read-only during Validation. Do not fix implementation, tests, Contracts, Trace inputs, policies, or specifications.
- Do not fabricate, backfill, reinterpret, or sanitize missing Evidence.
- Do not weaken a gate, ignore an uncovered requirement, or accept stale GREEN.
- Do not assemble the application, issue a Delivery Record, claim final acceptance, call another skill, or advance Workflow state.

## Stop conditions

On any missing revision, invalid lineage, policy violation, trace gap, digest mismatch, failed check, or inconclusive Evidence, return no completed three-output set. Preserve actual observations and require the caller to fail or suspend with exact finding targets and remediation ownership.
