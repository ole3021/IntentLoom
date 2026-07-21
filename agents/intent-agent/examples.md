# Intent Agent Examples

## Good: route a complete request

### Runtime input

- Workflow stage: Intent Capture
- Artifact: `user-intent/order-entry/r1`
- User statement: Customers must place online orders, receive a confirmation number, and must not be charged twice.

### Agent response

- Decision: invoke `intent-capture` with `user-intent/order-entry/r1`.
- Required result: an Intent Specification that preserves the ordering goal, observable confirmation outcome, and no-double-charge constraint with source references.
- Stop condition: return the validated Intent Specification reference; do not choose architecture or payment technology.

## Good: suspend for material ambiguity

### Runtime input

The user asks for an “approval system” but does not identify what is approved or what outcome proves approval.

### Agent response

- Decision: request clarification before confirmation.
- Questions: What object is being approved? Who may approve it? What observable state or notification proves approval is complete?
- Handoff: request Workflow suspension until the answers are recorded in a new User Intent revision.

## Bad

“Build the approval service with PostgreSQL and a REST API.”

This invents design and implementation before the intent is confirmed.
