# Spec: Onboarding Flow — Add a Sticker During Signup

## Intention

Users who create an account should add a sticker to their album in the same session. This gives new users an immediate first action (owning a sticker), which supports the company's acquisition strategy by driving early engagement with the collection.

## User flow

1. User visits `/signup` and creates an account (name, email, password).
2. On successful signup, instead of redirecting to `/login`, the app redirects the user to an onboarding page.
3. On the onboarding page, the user browses an album's stickers and adds **one** sticker to their collection.
4. After adding the sticker, the user is redirected to their dashboard, where they can see their collection (owned vs. missing stickers).
5. A returning user who is already authenticated and goes to `/signup` is redirected to the onboarding/dashboard (they already have an account).

## Scope

### In scope
- Backend: track which stickers a user owns (user collection state).
- Backend: endpoints to list the current user's owned stickers and to add one sticker to the collection.
- Backend: protect collection endpoints so they require an authenticated user (JWT cookie).
- Frontend: signup redirects to onboarding instead of login.
- Frontend: new onboarding page to pick and add a sticker.
- Frontend: album and dashboard views reflect owned vs. missing stickers.
- Frontend: API client functions for collection endpoints.
- Tests: Gherkin/BDD feature files + step definitions (backend and frontend), plus unit specs where appropriate.
- Keep API contract consistent between backend and frontend; update both `CLAUDE.md` files.

### Out of scope (for this iteration)
- Removing stickers from the collection.
- Choosing among multiple albums during onboarding (use a default starter album).
- Persistence beyond the in-memory store (matches existing codebase conventions).
- Email verification, password reset, social login.

## Acceptance criteria

- A new user can sign up and, in the same session, add a sticker to their collection before reaching the dashboard.
- The onboarding page lets the user select a sticker and confirms it was added.
- After onboarding, the dashboard shows the sticker as owned.
- The album page shows which stickers are owned vs. missing for the authenticated user.
- Backend collection endpoints return 401 when no valid auth cookie is present.
- Gherkin scenarios for the onboarding flow pass (`pnpm test` in both workspaces).
- Lint passes in both workspaces.

## API contract (to be kept in sync)

Backend additions:
- `GET /collections/me` → `{ stickers: Sticker[] }` — stickers owned by the current authenticated user (401 if not authenticated).
- `POST /collections/me/stickers` → body `{ stickerId: number }` → adds the sticker to the current user's collection; returns the updated collection (401 if not authenticated, 409 if already owned, 404 if sticker not found).

Frontend `src/lib/api.ts` additions:
- `fetchMyStickers(): Promise<Sticker[]>` — `GET /collections/me`
- `addStickerToCollection(stickerId: number): Promise<{ stickers: Sticker[] }>` — `POST /collections/me/stickers`
