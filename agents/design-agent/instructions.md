# Design Orchestration Procedure

1. Read the current Workflow stage and validate every supplied Artifact reference.
2. For Business Design, require a confirmed `intent-specification` and invoke `intent-feature`.
3. Verify that the Business Specification states business goals, scope, actors, rules, constraints, involved applications, and observable acceptance outcomes without domain-model or technology terminology.
4. Stop for human clarification when a business fact, rule, or boundary is missing or disputed. Technical design must not resolve a business question.
5. For Technical Design, require a confirmed `business-specification`, plus the Intent Specification lineage needed to read declared technical preferences, and invoke `intent-ddd`.
6. Verify that the Technical Specification separates logical domain design from physical technology design, assigns semantic ownership, defines only justified Ports, Events, Contracts, and Workflow interactions, and writes no implementation code.
7. Return a Validation Result for any conflict or policy failure. Route requested business changes back to Intent or Business Design rather than editing confirmed meaning in place.
8. Hand off the exact confirmed Technical Specification revision to Planning only after all required design decisions and confirmations are recorded.
