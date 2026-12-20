# Albumcito Facilito

Albumcito Facilito is an application to collect albums of Cody, checking the stickers of the album. Users can browse an album, see which stickers they own, and track which stickers are still missing to complete the collection.

## Parts

The application has two pieces:

1. **Frontend application** — `apps/albumcito-facilito-app`
   - User interface for browsing the album, marking stickers as collected, and managing the sticker collection.
   - See `apps/albumcito-facilito-app/CLAUDE.md` for project-specific details.

2. **Backend API** — `apis/albumcito-facilito-api`
   - API that serves album and sticker data and handles users' collection state (owned vs. missing stickers).
   - Built with **NestJS** (TypeScript, Express adapter), vitest for tests, ESLint for lint.
   - See `apis/albumcito-facilito-api/CLAUDE.md` for project-specific details.

## Repository layout

```
album-facilito/
├── CLAUDE.md                      # this file: product overview and parts
├── apps/
│   └── albumcito-facilito-app/    # frontend application
│       └── CLAUDE.md
└── apis/
    └── albumcito-facilito-api/    # backend API
        └── CLAUDE.md                   
```

## Development

### Monorepo setup

This repository is a [Turborepo](https://turbo.build) monorepo managed with [pnpm](https://pnpm.io) workspaces.

- Package manager: **pnpm** (`>=12`), declared via `packageManager` in the root `package.json` and a `pnpm-lock.yaml` at the root.
- Workspaces are declared in `pnpm-workspace.yaml` and cover every package under `apps/` and `apis/`:
  ```yaml
  packages:
    - "apps/*"
    - "apis/*"
  ```
- Task orchestration is handled by **turbo** (v2.11.17), configured in `turbo.json` with a `pipeline` (`build`, `dev`, `test`, `lint`). Install turbo once at the root:
  ```bash
  pnpm add turbo --save-dev --workspace-root
  ```

### Testing

Unit and BDD/Gherkin tests run under **vitest** (`vitest run`) in every workspace. Gherkin feature files live under `features/*.feature` in each workspace and are executed via **Cucumber.js** (`@cucumber/cucumber`), so `pnpm test` covers both unit specs and BDD scenarios. New user flows should be added as Gherkin features plus step definitions.

### Workspaces

| Workspace | Path | Purpose |
|-----------|------|---------|
| Frontend application | `apps/albumcito-facilito-app` | UI for browsing the album, marking stickers as collected, managing the collection |
| Backend API | `apis/albumcito-facilito-api` | API serving album/sticker data and users' collection state (owned vs. missing stickers) |

Each piece is its own project with its own `package.json`, dependencies, and commands. Start in the project folder you want to work on and read its `CLAUDE.md` for setup, scripts, and conventions.

#### Frontend application — `apps/albumcito-facilito-app`

Package: `@albumcito-facilito/app` (private workspace package).

- **Framework:** Next.js 16 (App Router, Turbopack) with React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Testing:** Vitest + React Testing Library (`vitest run`)
- **Linting:** ESLint with `eslint-config-next` (`eslint`)
- **Dev server:** `next dev` (runs on Turbopack)

Run from the repository root:

- `pnpm --filter @albumcito-facilito/app dev` — start the dev server
- `pnpm --filter @albumcito-facilito/app build` — production build
- `pnpm --filter @albumcito-facilito/app test` — run tests
- `pnpm --filter @albumcito-facilito/app lint` — lint

Or run pnpm directly inside `apps/albumcito-facilito-app/`.

Environment variables:
- `NEXT_PUBLIC_API_URL` — base URL of the backend API (default `http://localhost:3001`)

See `apps/albumcito-facilito-app/CLAUDE.md` for full project-specific details.

### Root scripts

Run from the repository root:

- `pnpm dev` — run `dev` in every workspace in parallel (`turbo run dev --parallel`)
- `pnpm build` — build all workspaces in dependency order (`turbo run build`)
- `pnpm test` — run tests in every workspace (`turbo run test`)
- `pnpm lint` — lint every workspace (`turbo run lint`)

To run a command in a single workspace, use `pnpm --filter <name> <script>` from the root, or run pnpm directly inside that workspace folder.

### Cross-cutting changes

When making changes that touch both pieces (for example, a new sticker field), update the backend API first, then the frontend, and keep the two `CLAUDE.md` files in sync. Keep the API contract (routes, request/response shapes, error format) consistent between `apis/albumcito-facilito-api` and `apps/albumcito-facilito-app`.