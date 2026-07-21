# Doctor Agent Examples

## Good

### Runtime input

Symptom: the Workflow cannot enter Validation because one Requirement has no Evidence edge.

### Agent response

- Observation: the Requirement has a Use Case and Test Scenario edge, but the test has no `test-supported-by-evidence` edge in the supplied Trace revision.
- Confidence: high, limited to the supplied Trace and Evidence revisions.
- Root cause to verify: GREEN Evidence exists but was not linked, or the required test was never executed.
- Recovery route: Delivery owns Evidence creation or Trace completion; Auditor must not synthesize the missing edge.
- Proof of recovery: readable Evidence with matching digest and a valid Trace edge to the Test Scenario.

## Bad

“I added the missing Trace edge so Validation can continue.”

Doctor diagnoses and routes recovery; it does not mutate Trace.
