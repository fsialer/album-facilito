# Design

## Context

See proposal.md - Why for motivation; restating it here is unnecessary. Current state and constraints:

- Frontend: Next.js 16 App Router (Turbopack), React 19, Tailwind CSS v4 at `apps/albumcito-facilito-app`. The home page at `src/app/page.tsx` lists Cody's albums plus `EngagementSections` ("Top Stickers" and "Liked Albums" from `/albums/top-stickers` and `/albums/top-liked-albums`). The API client at `src/lib/api.ts` wraps `fetch` to `NEXT_PUBLIC_API_URL` (default `http://localhost:3001`) with `credentials: 'include'`, and skips external fetches during `NEXT_PHASE === 'phase-production-build'` to avoid blocking prerender errors.
- Backend: NestJS API at `apis/albumcito-facilito-api` with `albums`, `collections`, and `auth` modules; existing album endpoints include `/albums`, `/albums/top-stickers`, `/albums/top-liked-albums`.

## Goals / Non-Goals

**Goals:**
- A public About page at `/about` describing Albumcito Facilito and how to collect stickers.
- A "Get a random sticker" button on the home page that fetches and displays one sticker chosen at random.
- Tests for both flows: vitest unit tests plus Gherkin/BDD feature files and step definitions.
- No changes to existing routes or response shapes.

**Non-Goals:**
- Sticker liking or collection tracking on the random-sticker view.
- Editing or user-generated content on the About page.
- Backend changes beyond a single new read endpoint for a random sticker.

## Decisions

1. **Random sticker source: backend endpoint.** Add a GET endpoint that returns one sticker chosen at random from the collection (proposed path: `GET /albums/random-sticker`, alongside the existing `/albums/top-stickers`) rather than picking randomly on the client. Alternatives considered: client-side random pick from already-fetched stickers — rejected, because the client has no "list all stickers" endpoint and a per-album fetch would bias randomness toward that album. The exact path is confirmed against backend routes during implementation (open question below).
2. **About page:** Next.js Server Component at `src/app/about/page.tsx` with static content, linked from `src/app/auth-nav.tsx`.
3. **Button placement:** home page, below `EngagementSections` — the discovery landing page visitors see first (assumption recorded in the proposal; alternative was the about page itself).
4. **Build safety:** follow the existing `api.ts` pattern — skip external fetches during production builds with `NEXT_PHASE` and use `cache: 'no-store'`.

## Risks / Trade-offs

- [Backend endpoint not yet confirmed] → verify the route path and response shape against `apis/albumcito-facilito-api` before implementing; the spec requires an endpoint but leaves the path open.
- [Empty collection] → endpoint returns an empty/no-sticker indicator; the client renders an empty state instead of crashing.
- [Build-time fetch] → the `NEXT_PHASE` guard prevents blocking-prerender-dynamic errors during `next build`, matching existing API functions.

## Migration Plan

- Add the backend endpoint and deploy it together with the frontend changes; no database migration is required if selection is a query over existing stickers.
- Rollback: remove the `/about` route, the button, and the API client function; existing routes and response shapes are unaffected.

## Open Questions

- Exact backend route path for the random sticker (e.g., `GET /albums/random-sticker` vs another path under `albums/`).
- Whether the empty-collection case returns a 404 or an empty body; this does not change the specs or task breakdown.
