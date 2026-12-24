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
| `test` | `vitest run` | Run the test suite |

### Environment variables

- `NEXT_PUBLIC_API_URL` — base URL of the backend API (default `http://localhost:3001`).
- `JWT_SECRET` (backend only) — secret for signing/verifying JWTs (dev fallback provided).

### Project conventions

- Consume the backend API at `apis/albumcito-facilito-api`; keep the API contract in sync with the backend CLAUDE.md.
- When the backend adds, renames, or removes endpoints, update this frontend accordingly and note it here.
- Add tests for new UI flows (Vitest + React Testing Library) and run them before pushing.
- Add new user flows as Gherkin `.feature` files under `features/` with step definitions under `src/bdd/step-definitions/`; they run as part of `pnpm test`.
- Keep the `src/` App Router layout: `src/app/layout.tsx` (root), `src/app/page.tsx` (home, lists Cody's albums), `src/app/components/top-menu.tsx` (auth navigation, mounted on every page), `src/app/signup/page.tsx` (signup form; on success redirects to `/onboarding`), `src/app/login/page.tsx` (login form), `src/app/onboarding/page.tsx` (onboarding: pick and add a first sticker, then redirects to dashboard), `src/app/[username]/page.tsx` (dashboard, shows owned collection), `src/app/album/[id]/page.tsx` (album stickers, client component), `src/app/albums/album-list.tsx` and `src/app/albums/album-stickers.tsx` (client components; album-stickers renders owned vs. missing stickers), `src/app/globals.css` (Tailwind v4), `src/app/error.tsx` (error boundary).
- `src/lib/api.ts` — API client (`fetchAlbums`, `fetchAlbum`, `fetchAlbumStickers`, `fetchMyStickers`, `fetchMyOnboardingStatus`, `addStickerToCollection`, `signup`, `login`, `logout`, `me`, `isAuthenticated`) consuming `NEXT_PUBLIC_API_URL` with `credentials: 'include'`.
- Import alias `@/*` maps to `./src/*`.

See the root `CLAUDE.md` for the full product overview, repository layout, and monorepo scripts.

## Agent usage

For frontend development work (writing or modifying React Next.js components, pages, layouts, API client code, tests, or Gherkin/BDD flows), invoke the `frontend-architecture` subagent (type `/frontend-architecture`). It is self-contained with all project conventions and skills.

