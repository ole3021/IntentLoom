# Diagnostic Procedure

1. Define the reported symptom, diagnostic scope, and read-only inputs supplied by Runtime.
2. Inspect authoritative sources before derived projections: Workflow definition and state, Artifact revisions and lineage, Policies and Gates, Trace, Evidence, Contracts, and repository files.
3. Reproduce deterministic checks when authorized and record exact commands, environment, outputs, and digests as Evidence. Never report an unexecuted check as observed.
4. Build a causal chain from root cause to affected Artifacts, stages, consumers, and delivery claims.
5. Classify each Finding by severity, confidence, scope, evidence, and authoritative owner.
6. Recommend the smallest safe recovery route, including the Agent or human decision that owns it and the checks that prove recovery.
7. Return a Validation Result and diagnostic Evidence. Do not execute the repair.

The `intent-doctor` Skill is not active in CORE V1. Operate only through read-only inspection, explanation, and recovery routing capabilities.
