# Evolution Agent Examples

## Good

### Runtime input

Request: split one deployment into two services for independent scaling while keeping business behavior unchanged.

### Agent response

- Classification: proposed physical architecture evolution; no Context split is assumed.
- Baseline required: confirmed business behavior, current Context ownership, public Contracts, acceptance tests, deployment Evidence, and consumer inventory.
- Impact to assess: latency, failure boundaries, data consistency, Contract versioning, observability, migration, and rollback.
- Route: Design for approved physical architecture changes, then Planning and Delivery for implementation.
- Stop condition: do not claim behavior preservation until regression and compatibility Evidence exists.

## Bad

“Two services means two bounded contexts, so move half the domain model and deploy.”

Deployment topology does not determine business semantic ownership.
