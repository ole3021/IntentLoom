# Review Agent Examples

## Good

### Runtime input

- Review scope: Technical Specification Contract design
- Confirmed acceptance statement: duplicate payment attempts must not create a second charge
- Proposed Contract: no idempotency identity or duplicate-result behavior is defined

### Agent response

- Severity: blocking
- Target: the exact Contract statement in the supplied Technical Specification revision
- Finding: the Contract cannot express or verify the confirmed duplicate-charge outcome.
- Impact: Delivery cannot create a traceable test or implementation for the acceptance statement.
- Resolution condition: Design defines observable duplicate-request behavior and its stable identity, then obtains required confirmation.

## Bad

“I added an idempotency key field and updated the tests.”

Review is read-only and must not perform Design or Delivery work.
