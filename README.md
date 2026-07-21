# IntentLoom

Humans confirm the business intent. AI weaves it into software and keeps its semantics, implementation, and verification aligned as the system evolves.

> IntentLoom is currently in the concept and project-structure design stage. Its directory conventions, artifact formats, and tooling interfaces are still evolving.

## Why IntentLoom

AI can already generate code quickly. The real challenge in a long-lived business system is not code volume, but continuously answering and preserving questions such as:

- What is the user actually trying to achieve?
- Which business rules have been confirmed by a human?
- Which Context owns and interprets a term or rule?
- Do differences between Web, Mobile, API, and other channels change the business meaning?
- Do the tests and implementation still reflect the original intent?
- After many sessions, models, and contributors, can we still trace why a decision was made?

IntentLoom is a repository-native governance layer for the domain semantics and architecture of long-lived business systems. Humans remain responsible for business meaning and final boundaries. AI discovers issues, proposes designs, generates tests, and implements changes within traceable and verifiable constraints.

## Core Principles

### Feature-first, with progressive domain discovery

Work starts from a Business Feature that a person can describe, rather than requiring a complete domain model up front. AI may extract concepts, rules, outcomes, and examples from the Feature and propose Context and domain-model designs, but it cannot decide business facts on a person's behalf.

Context boundaries, business terminology, rule ownership, and the final domain model must be confirmed by humans. The domain model emerges, changes, and splits progressively as new Features are introduced.

### Every fact has one authoritative owner

IntentLoom does not address lost context by duplicating more specifications. Every fact has one authoritative location, while other Artifacts and files establish relationships through stable IDs, revisions, and digests. See “What IntentLoom Keeps” below for the corresponding locations.

### Context, application, and contract are different dimensions

- A **Context** is divided by ownership of business semantics, rules, and decisions. It is not the same as a service, package, or deployment unit.
- An **App** is an independently runnable, installable, or distributable entry point such as a Web console, API, Worker, CLI, or Skills package. It assembles capabilities without redefining business rules.
- A **Contract** describes how an App or Context exposes a capability to a consumer. It is not the business capability itself.

### Architecture serves semantics, not directory form

IntentLoom applies the core values of DDD, Hexagonal Architecture, and Ports/Adapters to preserve business boundaries and dependency direction. It does not require projects to create Aggregates, Ports, Events, Adapters, or empty directories merely to satisfy a prescribed structure. The architecture should evolve on demand from confirmed needs.

### Verification must be traceable to intent

An acceptance failure should be traceable to a specific Feature, Rule, Scenario, and observable outcome. An implementation must not delete scenarios, weaken assertions, or silently change business semantics just to make tests pass. When the business answer changes, the authoritative intent must be updated and confirmed first.

## What IntentLoom Keeps

IntentLoom does not rely on chat history to preserve project context. Requirements, designs, implementations, and verification results become referenceable Artifacts or project files.

| Information | Purpose | Location |
| --- | --- | --- |
| Original user expression and declared technical preferences | Preserve the goals, constraints, attachments, and preferences actually provided by the user | `.intentloom/artifacts/user-intent/<artifact-id>/r<revision>.json` |
| Business goals, rules, scope, and acceptance outcomes | Describe what the system must accomplish for the business | `contexts/<context>/specs/<capability>/business-specification.md` |
| Business terminology, invariants, and model ownership | Define business concepts and identify the Context that owns them | `contexts/<context>/README.md`, `contexts/<context>/glossary.md`, and `contexts/<context>/src/domain/` |
| API, Event, CLI, MCP, and Port contracts | Describe how a Context or App exposes capabilities | `contexts/<context>/contracts/` |
| Domain and technology design | Map business requirements to domain models, architecture, and technical implementation | `contexts/<context>/specs/<capability>/technical-specification/` |
| Long-lived design decisions and rationale | Record why an architecture, boundary, or compatibility strategy was chosen | `governance/adrs/` or `contexts/<context>/decisions/` |
| Relationships between requirements, implementation, tests, and evidence | Trace a requirement to code or trace a code change back to its original requirement | `.intentloom/trace/`; archived in `governance/delivery-records/` after formal delivery |

In these paths:

- `.intentloom/` stores the Artifacts, state, and evidence produced by a workflow run and is normally not committed to Git.
- `contexts/` stores confirmed business and technical baselines that should evolve with the project.
- `governance/` stores project policies, design decisions, and formal delivery records.
- Names such as `<context>`, `<capability>`, and `<artifact-id>` are placeholders for project-specific values.

## How to Use IntentLoom

Users do not need to select an Agent or invoke each Skill manually. Every request enters through the Intent Agent, then the Workflow routes it to the responsible Agent Package. IntentLoom determines the next step from the current Artifact and Workflow state, and asks for confirmation whenever business judgment is required.

A complete delivery usually follows these stages:

| Stage | What you do | What IntentLoom does | Result |
| --- | --- | --- | --- |
| 1. Describe the goal | Explain the goal, constraints, existing files, and technical preferences in natural language | Preserve the original input and identify missing information | User Intent |
| 2. Confirm the requirement | Answer questions that affect scope or acceptance outcomes | Turn natural language into a complete, unambiguous requirement | Intent Specification |
| 3. Confirm business rules | Confirm business goals, scope, rules, and acceptance criteria | Produce a business specification without domain models or technical solutions | Business Specification |
| 4. Review technical design | Confirm Context boundaries, key designs, and technology choices | Produce domain and technology designs without writing code | Technical Specification |
| 5. Run delivery | Decide whether implementation should begin and resolve design changes when needed | Write tests, implement behavior, refactor, and validate | Context Implementation |
| 6. Verify the application | Check that the application behaves as expected | Assemble Contexts, build, and verify a runnable application | Deployable Application |
| 7. Accept delivery | Review the final result or address failed checks | Audit Trace, Evidence, ADRs, RFCs, and all Gates | Delivery Record |

If a stage reveals missing information, a design conflict, or a failed validation, the Workflow pauses or returns to an allowed stage. It does not progress by changing requirements, weakening tests, or overwriting historical Artifacts.

## How the Delivery Stage Works

After the technical design is confirmed, IntentLoom enters a verifiable and reversible delivery process:

1. **Planning**: Break the Technical Specification into the smallest verifiable implementation plan.
2. **Test Design**: Design test scenarios for every Business Requirement.
3. **RED**: Run the tests first and prove that they fail because the target behavior has not been implemented.
4. **Implementation**: Implement only the behavior within the current plan.
5. **GREEN**: Run the target tests and necessary regression tests to prove that the implementation satisfies the specification.
6. **Refactor**: Improve the code structure while preserving behavior.
7. **Validation**: Verify that specifications, implementation, tests, Contracts, Trace, and Evidence agree.

Users normally do not need to operate these internal stages one by one. They can inspect the Artifacts and Evidence produced at each stage, and can pause, confirm, or request changes whenever human judgment is required.

The final Trace establishes the following bidirectional relationships:

```text
User Intent
↕
Business Requirement
↕
Use Case / Port
↕
Implementation
↕
Test
↕
Evidence
```

This makes it possible to find the implementation and tests for a business requirement, or to trace a code change back to the requirement, design decision, and user input that caused it.

## What IntentLoom Is Not

- It is not a collection of prompts for unconstrained AI code generation.
- It is not a heavyweight methodology that requires complete DDD modeling at the beginning of a project.
- It does not use Markdown to duplicate information already expressed by code and tests.
- It does not force a Context to map to a microservice or Bun Workspace package.
- It does not replace human business judgment and final confirmation with generated artifacts.

## Scope

IntentLoom connects and governs three related areas:

- **Spec-driven Development** turns confirmed business intent into readable, referenceable, authoritative artifacts.
- **AI Development Workflow** defines how AI discovers issues, requests confirmation, generates projections, verifies behavior, and implements the smallest vertical slice.
- **AI Engineering Governance** checks ownership, dependency direction, traceability completeness, and Drift between intent and implementation.

## Current Status

The project is defining the following V1 foundations:

- The four-layer Agent, Skill, Workflow, and Governance architecture;
- Schema-validated Artifact formats and runtime persistence;
- Precise boundaries between Apps, Contexts, Runtime components, and reusable Packages;
- Bun Workspace code organization and dependency direction;
- Stable identifiers and traceability formats for Features, Rules, Scenarios, Contracts, Tests, and Implementation;
- IntentLoom Skills, CLI, governance gates, and lifecycle workflows.
