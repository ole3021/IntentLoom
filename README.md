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

IntentLoom does not address lost context by duplicating more specifications. Every fact has one authoritative location, while other artifacts establish relationships through stable references:

| Fact | Authoritative owner |
| --- | --- |
| User goals, Feature-specific rules, and business outcomes | Business Feature |
| Business terminology and domain invariants shared across Features | Context |
| Semantic boundaries and relationships between Contexts | Context Map |
| Channel-specific interaction and presentation | Experience Surface |
| HTTP, Event, CLI, MCP, and other protocols | Delivery Contract |
| Design choices and their rationale | Decision |
| Relationships between artifacts, tests, and implementation | Trace Map |

### Context, experience, and delivery are different dimensions

- A **Context** is divided by ownership of business semantics, rules, and decisions. It is not the same as a service, package, or deployment unit.
- An **Experience Surface** describes how users experience a Business Feature through Web, Mobile, an operations console, or another interface. It must not redefine shared business rules.
- A **Delivery Unit** is something that can be independently run, deployed, installed, or distributed, such as a Web App, API, Worker, CLI, or MCP Server.
- A **Delivery Contract** describes how a Delivery Unit exposes a capability to a consumer. It is not the business capability itself.

### Architecture serves semantics, not directory form

IntentLoom applies the core values of DDD, Hexagonal Architecture, and Ports/Adapters to preserve business boundaries and dependency direction. It does not require projects to create Aggregates, Ports, Events, Adapters, or empty directories merely to satisfy a prescribed structure. The architecture should evolve on demand from confirmed needs.

### Verification must be traceable to intent

An acceptance failure should be traceable to a specific Feature, Rule, Scenario, and observable outcome. An implementation must not delete scenarios, weaken assertions, or silently change business semantics just to make tests pass. When the business answer changes, the authoritative intent must be updated and confirmed first.

## Three Governance Planes

```text
Intent Plane
├── Business Features
├── Contexts and Domain Design Projections
├── Experience Surfaces
├── Delivery Contracts
└── Decisions and Trace Maps

Runtime Plane
├── Context implementations
├── Delivery Units
├── Platform capabilities
└── Layered tests

Governance Plane
├── AI Skills and workflows
├── Structure and dependency checks
├── Traceability completeness checks
└── Drift detection and evolution tooling
```

Bun Workspace organizes, builds, and verifies code packages. It is neither a domain boundary nor an owner of business semantics.

## Workflow

```mermaid
flowchart TD
    A(["A person describes a Business Feature"])
    B["AI extracts goals, rules, outcomes, and examples"]
    C["AI checks existing terminology, rules, and Contexts"]
    D{"Are there ambiguities, conflicts, or missing answers?"}
    E["AI presents Open Questions and candidate options"]
    F(["A person supplies and confirms business answers"])
    G["AI proposes Context and domain-design changes"]
    H(["A person confirms terminology, ownership, boundaries, and channel differences"])
    I["Generate governed design, experience, and contract projections"]
    J["Generate Context, Experience, and Contract tests"]
    K["Implement the smallest Vertical Slice"]
    L["Run acceptance, regression, type, and boundary checks"]
    M["Maintain Feature → Projection → Test → Implementation traceability"]

    A --> B --> C --> D
    D -- Yes --> E --> F --> B
    D -- No --> G --> H --> I --> J --> K --> L --> M

    classDef human fill:#fff2cc,stroke:#b8860b,color:#332600,stroke-width:2px;
    classDef ai fill:#d9eaff,stroke:#3266a8,color:#102a43,stroke-width:2px;
    classDef decision fill:#f3e5f5,stroke:#7b1fa2,color:#311b45,stroke-width:2px;

    class A,F,H human;
    class B,C,E,G,I,J,K,L,M ai;
    class D decision;
```

When the same Business Feature is delivered through multiple channels, its shared business rules are defined only once:

```text
Business Feature: Authenticate User
├── Experience Surface: Customer Web login experience
├── Experience Surface: Customer Mobile login experience
└── Delivery Contract: Authentication HTTP Contract
```

If a channel difference changes a business rule or business outcome, it must return to the Business Feature or its owning Context for human confirmation. If the difference concerns only interaction, presentation, protocol, or device capabilities, it belongs to an Experience Surface or Delivery Contract.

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

- The directory structure and artifact formats of the Intent Plane;
- Precise boundaries between Business Features, Contexts, Experience Surfaces, and Delivery Units;
- Bun Workspace code organization and dependency direction;
- Stable identifiers and traceability formats for Features, Rules, Scenarios, Contracts, Tests, and Implementation;
- IntentLoom Skills, CLI, Doctor, and evolution workflows.

See [`PROJECT_CORE.md`](.temp/PROJECT_CORE.md) for the current core-concept draft.
