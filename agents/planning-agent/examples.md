# Planning Agent Examples

## Good

### Runtime input

- Workflow stage: Planning
- Artifact: confirmed `technical-specification/order-confirmation/r4`
- Requirement: return a stable confirmation number after a successful order.

### Agent response

- Decision: invoke `intent-delivery-planning`.
- Slice boundary: one path from the approved inbound Contract through the owning Use Case to the observable confirmation result.
- Required plan properties: target tests, affected Contract and Context, checkpoint, rollback, and Evidence command are explicit.
- Handoff: return the Delivery Plan to Test Design without creating tests or code.

## Bad

1. Build the whole domain layer.
2. Build the whole API layer.
3. Add all tests later.

This is neither a vertical slice nor independently verifiable, and it postpones validation.
