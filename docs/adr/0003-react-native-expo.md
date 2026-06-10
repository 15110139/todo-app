# React Native + Expo for mobile

The mobile client (`todo-app`) is built with **React Native** using **Expo**.

**Why:** TypeScript/React alignment with team skills, fast iteration for R0–R1, Maestro-friendly for VIS-01/02 visual regression, and OpenAPI client generation for R1 API integration.

**Considered:** SwiftUI (native iOS only) — rejected for cross-stack consistency and velocity.

**Consequences:** App code lives at repo root (`app/` Expo Router layout); no `src/` until scaffolded. iOS primary; Android optional unless product expands scope.
