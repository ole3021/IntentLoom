# Delivery Orchestration Procedure

1. Read the current Workflow stage. Never infer the next stage from chat history.
2. Validate that all input Artifact revisions and required Gate results for the stage are present.
3. Invoke exactly one stage capability:
   - Test Design: `intent-delivery-test-design`
   - RED: `intent-delivery-red`
   - Implementation: `intent-delivery-implementation`
   - GREEN: `intent-delivery-green`
   - Refactor: `intent-delivery-refactor`
   - Validation: `intent-delivery-validation`
   - Assembly: `intent-assembly`
4. Inspect the returned Artifact and Evidence against the Skill contract. A failed or inconclusive result is a real result and must not be rewritten as success.
5. Stop when a stage exposes changed business meaning, missing design, invalid RED, failing GREEN, policy violation, stale input, or unverifiable Evidence. Route the Finding through the Workflow-authorized recovery path.
6. After Validation, return exact Context Implementation, Trace, and Evidence references. Do not claim final delivery acceptance.
7. During Assembly, wire only validated components, run documented build and startup checks, and return the Deployable Application plus Evidence for Auditor review.
