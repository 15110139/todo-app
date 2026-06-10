# Zustand + TaskRepository for local and API data

Mobile app state uses **Zustand** (selectors only) behind a **`TaskRepository` interface**.

| Phase | Implementation |
|-------|----------------|
| R0 / v1 | `InMemoryTaskRepository` — session-only, seed data for demo |
| R1 | `ApiTaskRepository` — calls backend `/v1/tasks`; optimistic UI + revert |

Screens and hooks depend on the repository interface, not the transport. R1 swaps the implementation without rewriting UI.

**Why:** Clean R0→R1 boundary; Zustand already in coding standards; repository keeps business rules out of components.

**Considered:** Zustand-only with direct store actions — rejected to avoid R1 refactor across screens.
