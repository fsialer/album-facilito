# Tasks

## 1. Backend: random sticker endpoint

- [x] 1.1 Add `GET /albums/random-sticker` endpoint to the albums module returning one sticker chosen at random (id, number, albumId); confirm the exact route path against existing backend routes and pick the empty-collection contract (404 or empty body) — verify: the endpoint responds with a single sticker, and the empty-collection case returns the agreed indicator.
- [x] 1.2 Add backend unit tests for the random-sticker endpoint covering the returned-sticker scenario and the empty-collection scenario — verify: `pnpm test` in `apis/albumcito-facilito-api` passes the new endpoint tests.

## 2. Frontend: API client for random sticker

- [x] 2.1 Add `fetchRandomSticker()` to `src/lib/api.ts`, following the existing production-build (`NEXT_PHASE`) guard and `cache: 'no-store'` pattern — verify: TypeScript compiles and the function calls `GET <API_URL>/albums/random-sticker` and returns a sticker.
- [x] 2.2 Add a vitest unit test for `fetchRandomSticker` — verify: the unit test passes.

## 3. Frontend: About page

- [x] 3.1 Create `src/app/about/page.tsx` Server Component describing Albumcito Facilito, its purpose, and how to collect stickers — verify: the page renders at `/about` with a heading identifying the app.
- [x] 3.2 Add a link to `/about` in `src/app/auth-nav.tsx` — verify: the home page navigation includes a link whose destination is `/about`.
- [x] 3.3 Add a vitest unit test for the About page — verify: the unit test passes.

## 4. Frontend: random sticker button on the home page

- [x] 4.1 Add a "Get a random sticker" button and sticker display state to `src/app/page.tsx` using `fetchRandomSticker` — verify: tapping the button fetches and displays a random sticker with its number and the album it belongs to.
- [x] 4.2 Add loading and empty-collection UI states — verify: a loading state shows while fetching and an empty collection shows a message instead of crashing.
- [x] 4.3 Add a vitest unit test for the random-sticker button flow — verify: the unit test passes.

## 5. BDD / integration verification

- [x] 5.1 Add Gherkin feature files under `features/` and step definitions under `src/bdd/step-definitions/` for the About page and random sticker button flows — verify: `pnpm test` runs the new scenarios and they pass.
- [x] 5.2 Run the full test suite and lint in both workspaces — verify: `pnpm test` and `pnpm lint` pass for `@albumcito-facilito/app` and `apis/albumcito-facilito-api`.

## Workflow follow-up

- When implementation is complete, run the apply-phase checks and then archive the change per the project's review requirements.
