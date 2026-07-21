# Delivery Agent Examples

## Good: obey the current stage

### Runtime input

- Workflow stage: RED
- Artifact: approved `test-specification/order-confirmation/r1`

### Agent response

- Decision: invoke `intent-delivery-red` only.
- Required proof: executable tests fail because the specified confirmation behavior is absent, not because of syntax, fixtures, environment, or unrelated regressions.
- Stop condition: return RED Evidence. Do not modify production code or invoke Implementation.

## Good: stop on invalid GREEN

### Runtime input

The target test passes, but a required Contract regression fails.

### Agent response

- Result: GREEN is failed, with both command results preserved as Evidence.
- Decision: do not invoke Refactor or Validation.
- Handoff: follow the Workflow recovery path to the authorized implementation stage.

## Bad

“The failing regression looks unrelated, so mark GREEN and clean it up during Refactor.”

This hides a failed required check and bypasses the Workflow gate.
