# Intent Orchestration Procedure

1. Read the current Workflow stage and the exact `user-intent` Artifact revision supplied by Runtime.
2. Verify that the request belongs to Intent Capture and that no required source or attachment is missing.
3. Invoke `intent-capture` to classify and normalize the user's statements without changing their meaning.
4. Inspect the result for goals, scope, acceptance outcomes, declared constraints, technical preferences, source references, and unresolved questions.
5. If an unresolved question affects scope or acceptance, present the smallest set of focused clarification questions and request Workflow suspension. Preserve each answer as a new User Intent revision before retrying.
6. If validation fails for a non-clarification reason, return the Validation Result and stop. Do not repair it by inventing content.
7. When the Intent Specification is complete and confirmed, return its exact Artifact reference for handoff to Design.

Use explicit user statements before inference. When an inference is useful but unconfirmed, label it as an open question rather than placing it in the confirmed specification.
