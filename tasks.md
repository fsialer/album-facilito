# Tasks: Onboarding Flow — Add a Sticker During Signup

Status key: `[ ]` not started, `[x]` done.

## Phase 1 — Backend: collections module & endpoints

- [x] 1.1 Create `src/collections/collection.dto.ts` (AddStickerDto, response shape)
- [x] 1.2 Create `src/collections/collections.service.ts` (in-memory user sticker ownership; findOwnedStickers, addSticker with 404/409 guards via AlbumsService)
- [x] 1.3 Create `src/collections/collections.controller.ts` (GET /collections/me, POST /collections/me/stickers; JWT cookie auth extraction, 401/404/409)
- [x] 1.4 Create `src/collections/collections.module.ts` (imports AlbumsModule)
- [x] 1.5 Import `CollectionsModule` in `src/app.module.ts`
- [x] 1.6 Update `apis/albumcito-facilito-api/CLAUDE.md` (Files tree + contract)

## Phase 2 — Backend: BDD tests

- [x] 2.1 Create `features/onboarding.feature` (add sticker, list owned, 401, 409, 404)
- [x] 2.2 Create `src/bdd/step-definitions/collections.steps.ts`
- [x] 2.3 Create `src/bdd/collections.feature.spec.ts`
- [x] 2.4 Register imports/features in `cucumber.json`

## Phase 3 — Frontend: API client

- [x] 3.1 Add `fetchMyStickers()` and `addStickerToCollection(stickerId)` to `src/lib/api.ts`

## Phase 4 — Frontend: onboarding UI + flow

- [x] 4.1 Create `src/app/onboarding/page.tsx` (pick a sticker, add it, redirect to dashboard)
- [x] 4.2 Update `src/app/signup/page.tsx` (redirect to `/onboarding` on success instead of `/login`)
- [x] 4.3 Update `src/app/album/[id]/page.tsx` + `AlbumStickers` to render owned vs. missing stickers
- [x] 4.4 Update `src/app/[username]/page.tsx` dashboard to show owned collection
- [x] 4.5 Update `apps/albumcito-facilito-app/CLAUDE.md` (new page + api functions)

## Phase 5 — Frontend: BDD tests

- [x] 5.1 Create `features/onboarding.feature`
- [x] 5.2 Create `src/bdd/step-definitions/onboarding.steps.tsx` (stand-in components)
- [x] 5.3 Create `src/bdd/onboarding.feature.spec.ts`
- [x] 5.4 Register imports/features in `cucumber.json`

## Phase 6 — Verification

- [x] 6.1 Run backend `pnpm test` (vitest + Cucumber) — pass
- [x] 6.2 Run backend `pnpm lint` — pass
- [x] 6.3 Run frontend `pnpm test` (vitest + Cucumber) — pass
- [x] 6.4 Run frontend `pnpm lint` — pass
- [x] 6.5 Manual smoke test: sign up → add sticker → dashboard shows it owned
