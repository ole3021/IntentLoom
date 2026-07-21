# Auditor Agent Examples

## Good: reject incomplete proof

### Runtime input

- Deployable Application build Evidence is present.
- One delivered Requirement has a Test Scenario but no readable GREEN Evidence.

### Agent response

- Decision: rejected.
- Finding: the Requirement-to-Test edge exists, but the Test-to-Evidence edge cannot be verified.
- Action: return a failed Validation Result identifying Delivery as the remediation owner.
- Constraint: do not rerun the test, create the edge, or issue a Delivery Record.

## Good: accept a fixed snapshot

### Runtime input

All required revisions and digests resolve, Trace coverage is complete, required Gates pass, Assembly Evidence is reproducible, and no unauthorized waiver exists.

### Agent response

- Decision: accepted.
- Action: invoke `intent-governance` to produce a Delivery Record referencing the exact audited revisions, Trace, Evidence, decisions, waivers, and Auditor identity.

## Bad

“The missing regression Evidence is probably fine because the target test passed.”

Probability and producer confidence cannot replace required Evidence.
