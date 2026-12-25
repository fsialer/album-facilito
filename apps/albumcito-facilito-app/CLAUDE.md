# Frontend Application — Albumcito Facilito

Part of the [Albumcito Facilito](../../../CLAUDE.md) application: an application to collect albums of Cody, checking the stickers of the album. Users can browse an album, see which stickers they own, and track which stickers are still missing to complete the collection.

## Purpose

The frontend application is the user interface for browsing the album, marking stickers as collected, and managing the sticker collection (owned vs. missing stickers).

It is one of the two pieces of the application, alongside the backend API at `apis/albumcito-facilito-api`.

## Location

`apps/albumcito-facilito-app`

## Package

`@albumcito-facilito/app` (private pnpm workspace package)

## Development

### Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **React:** 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **Testing:** Vitest + React Testing Library + jsdom for unit tests; **Cucumber.js** (`@cucumber/cucumber`) + **tsx** for Gherkin/BDD feature specs under `features/*.feature`, executed through vitest (`vitest run`).
- **E2E:** Playwright (`@playwright/test`) with specs under `e2e/*.e2e.ts`, run with `pnpm e2e`.
- **Linting:** ESLint with `eslint-config-next`
- **Package manager:** pnpm (workspace, declared at the monorepo root)

### Scripts

Run these from `apps/albumcito-facilito-app/` (or via `pnpm --filter @albumcito-facilito/app <script>` from the root):

| Script | Command | Purpose |
|--------|---------|---------|
| `dev` | `next dev` | Start the Turbopack dev server |
| `build` | `next build` | Production build |
| `start` | `next start` | Run the production build locally |
| `lint` | `eslint` | Lint the project |
| `test` | `vitest run` | Run the unit + BDD test suite |
| `e2e` | `playwright test` | Run Playwright end-to-end tests |

### Environment variables

- `NEXT_PUBLIC_API_URL` — base URL of the backend API (default `http://localhost:3001`).
- `JWT_SECRET` (backend only) — secret for signing/verifying JWTs (dev fallback provided).

### Project conventions

- Consume the backend API at `apis/albumcito-facilito-api`; keep the API contract in sync with the backend CLAUDE.md.
- When the backend adds, renames, or removes endpoints, update this frontend accordingly and note it here.
- Add tests for new UI flows (Vitest + React Testing Library) and run them before pushing.
- Add new user flows as Gherkin `.feature` files under `features/` with step definitions under `src/bdd/step-definitions/`; they run as part of `pnpm test`.
- Add Playwright E2E specs under `e2e/*.e2e.ts`; they run as part of `pnpm e2e`.
- Keep the `src/` App Router layout: `src/app/layout.tsx` (root), `src/app/page.tsx` (home, lists Cody's albums), `src/app/components/top-menu.tsx` (auth navigation, mounted on every page), `src/app/components/footer.tsx`, `src/app/components/home-content.tsx`, `src/app/signup/page.tsx` (signup form; on success redirects to `/onboarding`), `src/app/login/page.tsx` (login form), `src/app/onboarding/page.tsx` (onboarding: pick and add a first sticker, then redirects to dashboard), `src/app/[username]/page.tsx` (dashboard, shows owned collection), `src/app/album/[id]/page.tsx` (album stickers, client component), `src/app/about/page.tsx` (about page), `src/app/popular-stickers/page.tsx` (popular stickers list), `src/app/albums/album-list.tsx` and `src/app/albums/album-stickers.tsx` (client components; album-stickers renders owned vs. missing stickers), `src/app/albums/engagement-sections.tsx` (top stickers and liked albums sections), `src/app/albums/share-button.tsx`, `src/app/albums/share-modal.tsx`, `src/app/albums/sticker-overlay.tsx`, `src/app/albums/random-sticker-button.tsx`, `src/app/popular-stickers/sticker-card.tsx`, `src/app/popular-stickers/skeleton.tsx`, `src/app/popular-stickers/loading.tsx`, `src/app/globals.css` (Tailwind v4), `src/app/error.tsx` (error boundary), `src/icons/index.tsx` (icon components).
- `src/lib/api.ts` — API client (`fetchAlbums`, `fetchAlbum`, `fetchAlbumStickers`, `fetchTopStickers`, `fetchRandomSticker`, `fetchLikedAlbums`, `likeAlbum`, `unlikeAlbum`, `likeSticker`, `unlikeSticker`, `fetchMyStickers`, `fetchMyOnboardingStatus`, `addStickerToCollection`, `signup`, `login`, `logout`, `me`, `isAuthenticated`) consuming `NEXT_PUBLIC_API_URL` with `credentials: 'include'`. All successful responses come wrapped in `{ data, timestamp }`; `request()` unwraps `data` so each function returns the payload directly.
- API contract: successful responses are `{ data: <payload>, timestamp: "<ISO>" }`; validation errors (400) return `{ statusCode, message, timestamp, path, errors: [{ field, messages }] }`; login failure returns 401 `Invalid email or password` (not 404); domain exceptions return 404/409 with standardized messages.
- Import alias `@/*` maps to `./src/*`.

### Component design

- **Server vs Client split:** Keep pages as Server Components by default; add `'use client'` only at the very top of components that need interactivity (likes, share, onboarding, random sticker, modals, overlays). Do not mix `'use client'` inside Server Components unnecessarily.
- **Data fetching:** Never call `fetch` directly in components. Use `src/lib/api.ts` functions exclusively. Pages fetch data and pass it down as props to client components; avoid having multiple sibling components fetch the same resource independently.
- **Props and typing:** TypeScript strict — define interfaces for all props and API shapes; avoid `any`. Client components receive data via props; do not reach into `window` or `localStorage` directly.
- **Loading and error states:** Use `loading.tsx` for route-level Suspense boundaries; client components should show skeletons (`src/app/popular-stickers/skeleton.tsx`) while fetching and display a clear empty state when the collection is empty. Errors must be surfaced to the user with a retry path, never silently swallowed with `.catch(() => {})`.
- **Owned vs missing stickers:** Render owned stickers with the teal variant and missing stickers with the zinc variant, using the design tokens defined in `src/app/globals.css` (`--color-primary`, radii, fonts). Do not hardcode colors inline; reuse the shared badge/card patterns.
- **Images:** Use `next/image` (not bare ``) with `alt`, `sizes`, and `loading` attributes. External hosts must be listed in `next.config.ts` `images.remotePatterns` (e.g. `lh3.googleusercontent.com`).
- **Reusable UI:** Shared components (sticker cards, like buttons, share modals, stickers overlays) live once and are imported where needed; avoid duplicating near-identical components across routes (e.g. one `StickerCard` for both `popular-stickers` and `engagement-sections`).
- **Auth UI:** Navigation and auth state are consumed via the `AuthProvider` context (`src/app/components/auth-provider.tsx`); do not duplicate `isAuthenticated()`, `logout()`, or `NAV_LINKS` in multiple components.

See the root `CLAUDE.md` for the full product overview, repository layout, and monorepo scripts.

## Agent usage

For frontend development work (writing or modifying React Next.js components, pages, layouts, API client code, tests, or Gherkin/BDD flows), invoke the `frontend-architecture` subagent (type `/frontend-architecture`). It is self-contained with all project conventions and skills.
