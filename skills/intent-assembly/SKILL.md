---
name: intent-assembly
description: Use this skill only in the Assembly stage to turn a validated context-implementation into one buildable and runnable deployable-application by wiring approved components, entrypoints, non-secret configuration, and packages, then executing build, startup, and smoke verification. Do not use it to change business behavior, redesign contexts, implement missing features, audit final delivery, or advance the Workflow.
---

# Intent Assembly

Assemble only validated Context Implementation components into a reproducible runnable application.

## Contract

Require the named Workflow input:

- `contextImplementation`: a validated Artifact with `metadata.type: context-implementation`, resolvable file digests, test references, and validation Evidence.

Return only the named Workflow output:

- `deployableApplication`: an Artifact with `metadata.type: deployable-application`.

Use the runtime-provided Artifact schema and deployable-application template as authoritative. Pin the input revision and reference exact components, packages, entrypoints, configuration, and verification results.

## Procedure

1. Verify the input type, revision, validated status, file digests, validation references, and availability of every declared component.
2. Identify the approved App boundary and its Web, API, Worker, CLI, MCP, or other entrypoint from the supplied implementation and design lineage.
3. Wire only validated Contexts, packages, adapters, and Runtime components. Create or update assembly-specific files only when required by the approved application shape.
4. Preserve Context ownership and public Contracts. Treat deployment or packaging as composition, not as a new source of business rules.
5. Resolve non-secret configuration and external dependency declarations. Never copy secrets into the Artifact, repository, logs, or command line.
6. Run the documented build or package command, start the produced entrypoint in an isolated safe manner, and execute the smallest meaningful smoke check.
7. Record the `application`, each assembled `component`, `entrypoint`, optional `configuration`, produced `package` locator and digest, and actual `verification` results or Evidence references.
8. Return a completed Deployable Application only when build, startup, and smoke verification all support the runnable claim.

## Boundaries

- Do not implement missing domain behavior, change Context semantics, redesign architecture, or alter confirmed Contracts.
- Do not include unvalidated components or silently rebuild a Context Implementation projection.
- Do not fabricate package locators, digests, command output, startup success, or Evidence.
- Do not publish, deploy to production, issue final acceptance, call Governance, or advance Workflow state unless separate explicit authority exists.

## Stop conditions

If a component is missing or stale, a digest differs, configuration requires an undisclosed secret, or build/start/smoke verification fails, record the actual failure and stop. Require the caller to suspend or fail Assembly and route the defect to its owning stage.
