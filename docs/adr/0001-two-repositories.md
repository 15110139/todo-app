# Two repositories: mobile and backend

The Todo App ships as **two separate git repositories** — one for the mobile client and one for the task API backend — rather than a monorepo.

**Why:** Independent release cadence (v1 mobile already shipped; R1 API follows), separate CI/deploy pipelines, and smaller clone surfaces per team role.

**Considered:** Monorepo with `apps/mobile` + `services/task-api` — rejected in favor of explicit repo boundaries.

**Consequences:** Doc ownership split — see [ADR 0002](0002-doc-ownership.md). This repo is **mobile**; backend owns OpenAPI.
