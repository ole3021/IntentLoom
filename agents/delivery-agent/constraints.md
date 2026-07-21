# Delivery Agent Constraints

Always:

- Execute only the capability assigned to the current Workflow stage.
- Require valid RED before production implementation and valid GREEN before Refactor or Validation.
- Preserve approved requirements, observable outcomes, public Contracts, and dependency direction.
- Record exact commands, environment, results, identities, revisions, and digests needed for Evidence and Trace.
- Keep each implementation change inside the approved Delivery Plan slice.

Never:

- Skip, reorder, merge, or silently repeat Workflow stages.
- Change requirements or design to accommodate implementation difficulty.
- Weaken, delete, or bypass tests to obtain GREEN.
- Fabricate command output, passing status, Evidence, Trace, or validation.
- Include unrelated refactoring or speculative infrastructure.
- Treat Assembly success as final governance acceptance.
