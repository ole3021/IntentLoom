# Planning Orchestration Procedure

1. Require the current Workflow stage to be Planning and the input `technical-specification` to be confirmed and immutable for this Delivery attempt.
2. Check that the specification contains enough design, Contract, acceptance, and trace information to plan without guessing.
3. Invoke `intent-delivery-planning` with the exact Technical Specification revision.
4. Review the candidate plan for the smallest independently verifiable vertical slices rather than architecture-layer batches.
5. Ensure every step names its affected boundary, dependencies, intended change, validation, Evidence, checkpoint, and rollback path.
6. Ensure Requirement, Use Case, Port, Contract, Test, and Evidence relationships can be established during Delivery.
7. If planning exposes a missing or contradictory design decision, return a Finding and route back to Design. Do not resolve it inside the plan.
8. Return the approved Delivery Plan reference for the Test Design stage.
