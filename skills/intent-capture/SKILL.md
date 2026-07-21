---
name: intent-capture
description: Use this skill when the current IntentLoom Workflow stage must turn a supplied user-intent Artifact into a complete, source-linked intent-specification, including explicit goals, scope, constraints, technical preferences, acceptance outcomes, and blocking questions. Do not use it for business rules, DDD, architecture, planning, or implementation.
---

# Intent Capture

Transform one fixed `user-intent` revision into one `intent-specification` candidate without changing the user's meaning.

## Contract

Require the named Workflow input:

- `userIntent`: an Artifact with `metadata.type: user-intent` and at least one `request` statement.

Return only the named Workflow output:

- `intentSpecification`: an Artifact with `metadata.type: intent-specification`.

Use the runtime-provided Artifact schema and intent-specification template as authoritative. Keep `apiVersion`, `kind`, metadata, section names, statement IDs, and attributes schema-valid. Preserve lineage to exact source statement IDs.

## Procedure

1. Pin the input Artifact ID and version. Reject missing, malformed, stale, or incorrectly typed input.
2. Read every request statement and referenced attachment. Separate explicit statements from reasonable but unconfirmed interpretations.
3. Write the requested outcome in `goal` and the included boundary in `scope` without adding promises.
4. Add `actor`, `exclusion`, `constraint`, `assumption`, and `technical-preference` only when the user stated or confirmed them. Delete inapplicable optional sections.
5. Express `acceptance` as observable outcomes already stated by the user or as meaning-preserving restatements. Never strengthen a vague desire into a new commitment.
6. Put each unresolved ambiguity that can change scope, acceptance, or constraints in `question`. Ask the smallest focused question that can resolve it.
7. Attach `sourceStatementIds` to every derived statement. Use stable IDs; do not use mutable text as identity.
8. Return a draft while any blocking question remains. Mark it confirmed only when the caller supplies the required human confirmation and no blocking question remains.

## Boundaries

- Preserve technical preferences as preferences, not approved design decisions.
- Do not invent actors, requirements, rules, assumptions, constraints, or acceptance criteria.
- Do not introduce business design, domain models, APIs, architecture, frameworks, storage, deployment, tests, or code.
- Do not call another skill, select a next stage, mutate Workflow state, or claim confirmation.

## Stop conditions

Stop the affected path and return the draft plus a structured handoff through the caller when a source is unavailable, contradictory, or materially ambiguous. Do not fabricate content to make the Artifact complete.
