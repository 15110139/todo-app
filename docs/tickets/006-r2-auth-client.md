# Ticket 006 — R2 Auth client

## Goal

Mobile stores and sends Bearer token; all task calls scoped to signed-in user.

## Scope

- Secure token storage (Expo SecureStore / keychain)
- Attach `Authorization: Bearer <token>` on API requests
- Handle 401/403: sign-out or re-auth flow (minimal v1)
- No cross-user data visible

## Files

- `src/api/client.ts`
- `src/auth/*`
- `app/(auth)/*` (if sign-in screen required)

## Acceptance Criteria

- R2 exit: 401/403 tests pass
- Tasks private per user on shared device scenarios

## Test Plan

- Manual cross-user isolation on staging
- Automated 401/403 cases per QA backlog

## Out of Scope

- Backend auth implementation (`todo-app-api` repo)
- Social login, password reset
