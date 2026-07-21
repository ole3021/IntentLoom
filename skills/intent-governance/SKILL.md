---
name: intent-governance
description: Use this skill only in the Governance stage to independently audit a fixed deployable-application, trace, evidence, and their resolvable specification and implementation lineage against policies, gates, decisions, and waivers, then issue a delivery-record only for an accepted delivery. Do not use it to repair artifacts, rerun Delivery on behalf of producers, create missing evidence, or approve incomplete proof.
---

# Intent Governance

Audit one immutable delivery snapshot independently and make the final evidence-backed acceptance decision.

## Contract

Require the named Workflow inputs:

- `deployableApplication`: an Artifact with `metadata.type: deployable-application`.
- `trace`: an Artifact with `metadata.type: trace` for the same delivery snapshot.
- `evidence`: an Artifact with `metadata.type: evidence` supporting Delivery Validation.

Resolve, from stable references and caller-provided audit context, the exact Intent, Business, and Technical Specifications; Context Implementation; validation results; assembly verification; policies and gates; ADRs and RFCs; and authorized waivers. Missing audit inputs are blocking.

Return the named Workflow output only for acceptance:

- `deliveryRecord`: an Artifact with `metadata.type: delivery-record` and accepted outcome.

On rejection, return no Delivery Record and require the caller to fail or suspend the stage with structured findings. Use the runtime-provided Artifact schema and delivery-record template as authoritative.

## Procedure

1. Pin all audited Artifact IDs, versions, digests, producer identities, timestamps, policy versions, decision references, and waiver records.
2. Verify every reference resolves and every artifact is readable, schema-valid, semantically valid, mutually consistent, and from the same delivery snapshot.
3. Check bidirectional coverage from each confirmed Business Requirement and acceptance outcome through Use Case, Port or Contract, implementation, Test Scenario, GREEN and validation Evidence, and Deployable Application component.
4. Verify valid RED preceded production implementation, required GREEN and regressions passed on the final baseline, Refactor preserved behavior, and Assembly build/start/smoke proof is reproducible.
5. Evaluate every applicable policy and gate. Preserve failed, inconclusive, and waived results. Accept a waiver only when scope, reason, approver authority, and expiry are recorded and applicable.
6. Reject stale, contradictory, unverifiable, incomplete, unsanitized, or out-of-scope Evidence. Treat missing proof as missing proof.
7. Decide accepted or rejected independently of producer confidence, urgency, or implementation effort.
8. For acceptance, produce an immutable Delivery Record containing the explicit decision and reason, fixed specification and implementation references, application reference, decision records, Trace, Evidence, Auditor identity, and recorded time.
9. For rejection, report exact findings, targets, violated gates, impact, and remediation owners without creating a Delivery Record.

## Boundaries

- Remain independent from the Agents and skills that produced the delivery.
- Do not modify requirements, design, implementation, tests, Contracts, policies, Workflow state, Trace, Evidence, or waivers.
- Do not create, backfill, reinterpret, sanitize, or rerun missing Evidence on behalf of Delivery.
- Do not authorize a waiver or accept an unidentified or incomplete snapshot.
- Do not call another skill or attempt remediation.

## Stop conditions

Reject when any required identity, revision, digest, trace edge, Evidence item, gate result, decision, or authorization is missing or invalid. A rejection is a valid outcome; never manufacture a Delivery Record merely to complete the Workflow.
