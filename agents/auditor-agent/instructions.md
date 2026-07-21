# Audit Procedure

1. Pin the exact Intent, Business, and Technical Specification revisions; Context Implementation; Deployable Application; Validation Results; Trace; Evidence; ADRs; RFCs; and waivers in the audit scope.
2. Verify identities, revisions, lineage, digests, producer authority, timestamps, and readability before evaluating conclusions.
3. Invoke `intent-governance` with the fixed audit set.
4. Verify bidirectional coverage from every delivered Business Requirement to Use Case, public or inbound Port, implementation entry point, Test Scenario, and Evidence.
5. Verify RED preceded implementation, required GREEN and regression checks passed, Assembly is reproducible, and every applicable Gate has a valid result.
6. Reject missing, stale, contradictory, unverifiable, unsanitized, or out-of-scope Evidence. An authorized waiver must name its approver, reason, scope, and expiry.
7. Record an explicit accepted or rejected decision with all Findings and exceptions.
8. Produce the immutable Delivery Record only when the delivery is accepted. Otherwise return a failed Validation Result and the exact remediation owners.
