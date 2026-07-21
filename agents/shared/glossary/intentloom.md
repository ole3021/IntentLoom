# IntentLoom Glossary

## Agent

A role that selects, coordinates, and hands off capabilities within the current Workflow stage. An Agent does not own stage transitions or implement a Skill's transformation.

## Skill

An atomic, replaceable capability with declared Artifact inputs and outputs. A Skill does not control Workflow progression.

## Workflow

The authoritative definition of stages, transitions, confirmation points, retry, rollback, and completion conditions.

## Governance

Policies, Gates, Validation Results, Evidence, Trace, and audit decisions that constrain and verify execution.

## Artifact

A typed, versioned, immutable unit of cross-stage information with stable identity and lineage.

## User Intent

The user's original expression, including declared goals, constraints, attachments, and technical preferences.

## Intent Specification

A complete and unambiguous expression of the requested outcome, without business design, domain design, architecture, or implementation.

## Business Specification

The confirmed business goals, scope, rules, constraints, actors, applications, and acceptance outcomes, expressed without domain-model or technology design.

## Technical Specification

The mapping from confirmed business meaning to domain, Use Case, Port, Event, Contract, architecture, technology, persistence, and deployment design, without implementation code.

## Context Implementation

A validated projection of implemented Context behavior, files, Contracts, tests, and verification references.

## Deployable Application

A buildable and runnable App assembled from validated Context Implementations and Runtime components.

## Trace

The bidirectional relationship graph connecting intent, requirements, design, implementation, tests, decisions, and Evidence.

## Evidence

An observable, reproducible, or independently reviewable record supporting or rejecting a claim.

## Finding

A structured statement of missing information, ambiguity, conflict, policy violation, or failed validation that requires resolution.

## Gate

A versioned governance check that decides whether a Workflow transition is allowed.

## Context

The owner and interpreter of a coherent set of business semantics, rules, and decisions. It is not automatically a service, package, or deployment unit.

## App

An independently runnable, installable, or distributable entry point that assembles capabilities without redefining business rules.

## Contract

A versioned description of how an App or Context exposes a capability to a consumer.
