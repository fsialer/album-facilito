# Proposal

## Why

Visitors to Albumcito Facilito can browse Cody's sticker albums and see the most-liked stickers, but there is no page that explains what the app is about (collecting Cody's sticker albums, tracking owned vs. missing stickers), and there is no lightweight way to discover a sticker at random beyond the "Top Stickers" lists. An About page gives visitors a landing point to learn about the app, and a "Get a random sticker" button adds a serendipitous discovery path that complements the existing popularity-based engagement content.

## What Changes

- Add a new public About page at `/about` describing Albumcito Facilito, its purpose, and how to collect stickers (new `about-page` capability).
- Add a "Get a random sticker" button on the home page that fetches and displays a random sticker from Cody's collection when tapped (new `random-sticker` capability).
- Add an API client function for fetching a random sticker in `src/lib/api.ts`, plus a backend endpoint if random selection must happen server-side (decided in the `random-sticker` spec).
- Add tests for the new flows: vitest unit tests plus Gherkin/BDD feature files with step definitions.
- Link the About page from the site navigation (AuthNav).

## Capabilities

### New Capabilities

- `about-page`: A public About page describing the app, its purpose, and how the sticker collection works. Creates `specs/about-page/spec.md`.
- `random-sticker`: Fetch and display a random sticker from the collection when the user taps the button. Creates `specs/random-sticker/spec.md`.

### Modified Capabilities

- None. `home-engagement` covers tracking likes and surfacing top stickers/top liked albums; a random sticker is a distinct discovery behavior, so no existing requirement changes.

## Impact

- Frontend: `apps/albumcito-facilito-app` — new route `src/app/about/page.tsx`, navigation link in `src/app/auth-nav.tsx`, random-sticker button + display on `src/app/page.tsx`, API client addition in `src/lib/api.ts`, unit tests and Gherkin feature files under `features/` / `src/bdd/`.
- Backend: possibly `apis/albumcito-facilito-api` — a new endpoint (e.g. `GET /stickers/random`) to serve a random sticker; to be confirmed in the `random-sticker` spec. No changes to existing routes or response shapes.
- No breaking changes.

Assumptions (minor, recorded here): the button is placed on the home page; the About page lives at `/about` and is linked from AuthNav. These can be adjusted in design.md.
