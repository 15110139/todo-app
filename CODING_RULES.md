# CODING_RULES.md — Engineering Standards

- React Native + Expo; TypeScript strict mode.
- Zustand selectors for store access (no full-store destructure).
- Screens call `TaskRepository` via hooks — not fetch/HTTP directly.
- Tailwind via NativeWind for styling where applicable.
- Thin controllers; business logic in services; database access in repositories.
- DTOs for API input/output; validate all external input.
- Do not hardcode config values — use environment or typed config.

Add domain-specific rules in `docs/specs/` when the product is profiled.
