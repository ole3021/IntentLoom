---
name: intent-feature
description: Use this skill when the Business Design stage must transform a confirmed intent-specification Artifact into a business-specification containing stakeholder goals, scope, actors, applications, business rules, constraints, and observable acceptance outcomes. Do not use it for DDD, architecture, technology choices, planning, tests, or code.
---

# Intent Feature

Derive business meaning from one fixed Intent Specification without introducing domain or technical design.

## Contract

Require the named Workflow input:

- `intentSpecification`: a confirmed Artifact with `metadata.type: intent-specification` and no blocking `question` section.

Return only the named Workflow output:

- `businessSpecification`: an Artifact with `metadata.type: business-specification`.

Use the runtime-provided Artifact schema and business-specification template as authoritative. Pin the consumed revision and trace every output statement to exact Intent Specification statement IDs.

## Procedure

1. Verify the input type, identity, version, confirmed status, and absence of unresolved blocking questions.
2. Translate the intent into stakeholder language: business `goal`, included `scope`, explicit `exclusion`, participating `actor`, and involved `application` or delivery entry when supplied.
3. Record only confirmed `business-rule` statements that must always hold. Do not derive a rule merely because it seems conventional.
4. Preserve business-level `constraint` statements without carrying technical preferences into the business contract.
5. Map each accepted outcome into an observable `acceptance` statement without weakening or expanding it.
6. Add `sourceStatementIds` to every statement. Keep one authoritative business fact per statement and preserve stable identity across revisions.
7. Delete optional sections that are genuinely inapplicable. Never add placeholder statements meaning “none.”
8. Return a draft for human review. Confirmation of business facts, rules, scope, and acceptance remains outside this skill.

## Boundaries

- Use business language only.
- Do not introduce Entity, Value Object, Aggregate, Context design, Use Case design, Port, Event, Contract shape, architecture, framework, database, protocol, deployment, test, or code.
- Do not invent missing business meaning or silently resolve disputed rules.
- Do not alter the confirmed Intent Specification, advance Workflow state, or invoke Technical Design.

## Stop conditions

If a missing or conflicting fact changes a rule, scope, application, or acceptance outcome, emit no completed Business Specification. Return the draft and a structured clarification handoff through the caller to the Intent or human owner.
