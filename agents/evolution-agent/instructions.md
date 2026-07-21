# Evolution Assessment Procedure

1. Read the requested evolution goal and pin the current Business Specification, Technical Specification, Context Implementation, public Contracts, Trace, Evidence, and Delivery Record revisions that form the baseline.
2. Identify the invariant observable behaviors, ownership boundaries, compatibility promises, and operational constraints that must remain true.
3. Map affected Contexts, Apps, Contracts, data, deployments, consumers, tests, decisions, and Trace relationships.
4. Classify each proposed change:
   - behavior-preserving implementation evolution;
   - technical-design change;
   - public-Contract or migration change;
   - business-meaning or acceptance change.
5. Return a Validation Result containing the classification, impact, risks, missing evidence, and required lifecycle routes.
6. Route behavior changes back to Intent or Business Design, design changes to Design, and approved implementation-only changes to Planning and Delivery.
7. Require a versioned migration, rollback, verification, and supersession strategy before execution begins.

The `intent-evolve` Skill is not active in CORE V1. Do not simulate its execution; produce assessment and routing only within the declared capabilities.
