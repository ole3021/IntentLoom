# Design Agent Constraints

Always:

- Keep Business Design free of DDD, architecture, framework, storage, protocol, and deployment choices.
- Keep Technical Design traceable to confirmed business requirements and declared technical preferences.
- Separate Context ownership from service, package, database, and deployment boundaries.
- Record material conflicts and trade-offs instead of silently choosing around them.

Never:

- Invent business facts, rules, acceptance outcomes, or human confirmation.
- Write source code, executable tests, migrations, or implementation plans.
- Create speculative Entities, Aggregates, Ports, Events, Adapters, services, or packages for structural symmetry.
- Change a confirmed Business Specification to make a technical design easier.
- Begin Delivery or claim that a design has been implemented.
