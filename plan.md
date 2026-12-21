# Plan: Onboarding Flow — Add a Sticker During Signup

## Basis

Based on `spec.md` and exploration of both workspaces. Backend updated first, then frontend (per repo cross-cutting convention).

## Current architecture (relevant parts)

Backend (`apis/albumcito-facilito-api`):
- `users/` module: in-memory `users[]`, `UsersService` (create, findByEmail, findById, validatePassword)
- `auth/` module: JWT in httpOnly cookie, `AuthController` (signup/login/logout/me), `jwt.util.ts` (sign/verify)
- `albums/` module: in-memory albums + stickers, `AlbumsController` (GET /albums, /albums/:id, /albums/:id/stickers)
- `AppModule` imports `AlbumsModule`, `AuthModule`, `UsersModule`
- BDD: `features/*.feature`, steps under `src/bdd/step-definitions/`, spec files under `src/bdd/*.feature.spec.ts`, `cucumber.json` lists imports + features

Frontend (`apps/albumcito-facilito-app`):
- `src/lib/api.ts`: API client (signup/login/logout/me/isAuthenticated/fetchAlbums/fetchAlbum/fetchAlbumStickers) with `credentials: 'include'`
- Pages: `/signup`, `/login`, `/[username]` (dashboard), `/album/[id]`
- `signup` redirects to `/login` after success
- BDD: stand-in components in `src/bdd/step-definitions/auth.steps.tsx`, features under `features/`, `cucumber.json`

## Technical design

### Backend (phase 1)

New `collections/` module:
- `collection.dto.ts` — `UserSticker` / DTOs: `AddStickerDto { stickerId: number }`, response shape `{ stickers: Sticker[] }`
- `collections.service.ts` — `CollectionsService` with in-memory `Map<userId, Set<stickerId>>`:
  - `findOwnedStickers(userId): Sticker[]`
  - `addSticker(userId, stickerId): void` (throws if sticker doesn't exist in AlbumsService, or already owned)
- `collections.controller.ts`:
  - `GET /collections/me` — extract userId from JWT cookie, return owned stickers, 401 if no valid cookie
  - `POST /collections/me/stickers` — body `{ stickerId }`, extract userId from JWT cookie, add sticker, return updated collection, 401/404/409 as appropriate
- `collections.module.ts` — imports `UsersModule`, `AlbumsModule`; provides `CollectionsService`, controller

Auth extraction: reuse `jwt.util.ts` `verifyToken` in the controller to read the `token` cookie and get `sub` (userId). Return 401 when missing/invalid.

`AppModule` imports `CollectionsModule`.

Update `apis/albumcito-facilito-api/CLAUDE.md` — add `collections/` to the Files tree and note collection endpoints in Technology/contract.

Backend BDD:
- `features/onboarding.feature` — scenarios: add sticker during/after signup, list owned stickers, 401 without auth, 409 duplicate, 404 unknown sticker
- `src/bdd/step-definitions/collections.steps.ts`
- Register in `cucumber.json` and `src/bdd/collections.feature.spec.ts`

### Frontend (phase 2)

`src/lib/api.ts` additions:
- `fetchMyStickers(): Promise<Sticker[]>` — `GET /collections/me`
- `addStickerToCollection(stickerId): Promise<{ stickers: Sticker[] }>` — `POST /collections/me/stickers`

Pages:
- `/signup` — on success redirect to `/onboarding` instead of `/login`
- New `/onboarding` page (client component) — shows starter album's stickers, lets user pick one, calls `addStickerToCollection`, on success redirects to `/[username]` dashboard
- Guard: if already authenticated, `/signup` redirects to onboarding/dashboard (optional but good)
- `/album/[id]` — `AlbumStickers` receives owned-sticker info and renders owned vs. missing visually
- `/[username]` dashboard — shows user's owned stickers / collection summary

Update `apps/albumcito-facilito-app/CLAUDE.md` — add `/onboarding` page to layout conventions and new api functions.

Frontend BDD:
- `features/onboarding.feature` — scenarios: signup redirects to onboarding, add a sticker, see it owned on dashboard
- `src/bdd/step-definitions/onboarding.steps.tsx` (stand-in components, matching existing convention)
- Register in `cucumber.json` and `src/bdd/onboarding.feature.spec.ts`

### Phases

| Phase | Work | Workspace |
|-------|------|-----------|
| 1 | Backend: collections module, endpoints, auth extraction, update CLAUDE.md | `apis/albumcito-facilito-api` |
| 2 | Backend: BDD feature + steps + spec file, register in cucumber.json | `apis/albumcito-facilito-api` |
| 3 | Frontend: api.ts collection functions | `apps/albumcito-facilito-app` |
| 4 | Frontend: onboarding page, signup redirect, album/dashboard owned-vs-missing | `apps/albumcito-facilito-app` |
| 5 | Frontend: BDD feature + steps + spec file, register in cucumber.json | `apps/albumcito-facilito-app` |
| 6 | Run `pnpm test`, `pnpm lint` in both workspaces; fix issues | both |

## Verification

- `pnpm --filter @albumcito-facilito/api test` passes (vitest + Cucumber)
- `pnpm --filter @albumcito-facilito/app test` passes
- `pnpm --filter @albumcito-facilito/api lint` passes
- `pnpm --filter @albumcito-facilito/app lint` passes
- Manual: sign up → add sticker → dashboard shows it owned
