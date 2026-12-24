---
name: feature-albums-plan
description: Implementation plan for the albums feature (list albums on home, view stickers per album)
metadata:
  type: project
---

## Scope
- Backend (NestJS): `GET /albums`, `GET /albums/:id`, `GET /albums/:id/stickers` (in-memory data), Albums feature module, BDD Gherkin tests.
- Frontend (Next.js 16 App Router): home page lists albums (server component fetching API), `album/[id]/page.tsx` shows stickers, API client lib, unit + BDD Gherkin tests.
- Keep API contract consistent between backend `apis/albumcito-facilito-api` and frontend `apps/albumcito-facilito-app`.

## Backend files
- `apis/albumcito-facilito-api/src/albums/album.dto.ts` (Album, Sticker interfaces)
- `apis/albumcito-facilito-api/src/albums/albums.service.ts` (in-memory findAll/findOne/findStickersByAlbum)
- `apis/albumcito-facilito-api/src/albums/albums.controller.ts`
- `apis/albumcito-facilito-api/src/albums/albums.module.ts`
- update `app.module.ts` to import AlbumsModule
- `features/albums.feature`, `src/bdd/step-definitions/albums.steps.ts`, extend `cucumber.json` default profile, runner via existing `album.feature.spec.ts`

## Frontend files
- `apps/albumcito-facilito-app/src/lib/api.ts` (fetchAlbums/fetchAlbum/fetchAlbumStickers)
- `apps/albumcito-facilito-app/src/app/albums/album-list.tsx` (client)
- `apps/albumcito-facilito-app/src/app/albums/album-stickers.tsx` (client)
- rewrite `apps/albumcito-facilito-app/src/app/page.tsx` (server, lists albums)
- `apps/albumcito-facilito-app/src/app/album/[id]/page.tsx` (server, stickers)
- `apps/albumcito-facilito-app/src/app/error.tsx`
- unit tests: album-list.test.tsx, album-stickers.test.tsx, page.test.tsx (fetch mock)
- BDD: `features/albums.feature`, update `home.feature`, `src/bdd/step-definitions/home.steps.tsx`, extend `cucumber.json`, runner via `home.feature.spec.ts`

## In-memory data (must stay in sync frontend BDD stand-in)
Albums: 1 "Álbum de Cody: Aventuras", 2 "Álbum de Cody: Viajes", 3 "Álbum de Cody: Deportes". Stickers 1-6 per album.