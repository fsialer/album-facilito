# Frontend Application — Albumcito Facilito

Part of the [Albumcito Facilito](../../../CLAUDE.md) application: an application to collect albums of Cody, checking the stickers of the album. Users can browse an album, see which stickers they own, and track which stickers are still missing to complete the collection.

## Purpose

The frontend application is the user interface for browsing the album, marking stickers as collected, and managing the sticker collection (owned vs. missing stickers).

It is one of the two pieces of the application, alongside the backend API at `services/albumcito-facilito-api`.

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
- **Testing:** Vitest + React Testing Library + jsdom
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

### Project conventions

- Consume the backend API at `services/albumcito-facilito-api`; keep the API contract in sync with the backend CLAUDE.md.
- When the backend adds, renames, or removes endpoints, update this frontend accordingly and note it here.
- Add tests for new UI flows (Vitest + React Testing Library) and run them before pushing.
- Keep the `src/` App Router layout: `src/app/layout.tsx` (root), `src/app/page.tsx` (home), `src/app/globals.css` (Tailwind v4).
- Import alias `@/*` maps to `./src/*`.

See the root `CLAUDE.md` for the full product overview, repository layout, and monorepo scripts.
