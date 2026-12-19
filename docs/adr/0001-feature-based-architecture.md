# ADR 0001 — Organize Nexa by customer capability

**Status** Accepted · **Ticket** NEXA-003

## Context

Nexa currently has one App Router page. As self-service workflows grow, a capability may appear on several routes, and a single route may combine several capabilities. We need an ownership rule that works in both cases without adding infrastructure to the starter application.

## Decision

Keep routing and screen composition in `src/app/`. Group business logic, data access and UI by capability in `src/features/`. Routes consume selected feature entry modules. Features remain independent of one another. Reserve `src/shared/` for proven domain-independent reuse.

Adopt these [architecture conventions](../architecture.md) incrementally through code review. Keep server work on the server and introduce client entry points only where interaction requires them.

## Alternatives considered

| Approach | Benefit | Cost for Nexa |
| --- | --- | --- |
| Keep all code beside routes | Easy to navigate for a single screen | Reuse across screens can lead to duplicate business rules or imports between routes. |
| Group all code by technical role | Easy to find every component or data fetcher | A change to one capability spans several unrelated directories and ownership is harder to identify. |
| Use a workspace package per feature | Package exports can enforce boundaries | Package configuration and build coordination add overhead before independent releases are needed. |

## Consequences

Most feature changes stay in one directory. Routes can reuse a capability without knowing how it loads data. The cost is extra composition work when workflows span features. Small helpers may temporarily overlap while their responsibilities become clear.

Reviewers must catch invalid imports manually. If violations recur, evaluate automated import checks. If several routes repeat the same business orchestration, revisit which capability owns that workflow before moving it to shared code.
