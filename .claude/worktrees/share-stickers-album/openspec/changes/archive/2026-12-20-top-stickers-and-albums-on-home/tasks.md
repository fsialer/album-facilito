# Tasks

## 1. Backend: like tracking data model

- [x] 1.1 Add `likeCount` to `Album` and `Sticker` interfaces in `apis/albumcito-facilito-api/src/albums/album.dto.ts` and verify the file compiles
- [x] 1.2 Add like/unlike methods for albums and stickers plus top-stickers/top-liked-albums queries to `AlbumsService` and verify with a unit spec
- [x] 1.3 Add `POST /albums/:id/like`, `POST /albums/:id/unlike`, `POST /albums/:id/stickers/:stickerId/like`, `POST /albums/:id/stickers/:stickerId/unlike`, `GET /albums/top-stickers`, and `GET /albums/top-liked-albums` to `AlbumsController` and verify with a unit spec

## 2. Backend: BDD tests for engagement endpoints

- [x] 2.1 Create `features/engagement.feature` with scenarios for like/unlike album, like/unlike sticker, top stickers, top liked albums, and verify `pnpm test` passes
- [x] 2.2 Create `src/bdd/step-definitions/engagement.steps.ts` and `src/bdd/engagement.feature.spec.ts`, register in `cucumber.json`, and verify `pnpm test` passes

## 3. Frontend: API client for engagement content

- [x] 3.1 Add `likeCount` to `Album` and `Sticker` interfaces and add `fetchTopStickers()`, `fetchLikedAlbums()`, `likeAlbum()`, `unlikeAlbum()`, `likeSticker()`, `unlikeSticker()` to `src/lib/api.ts` and verify with a unit spec

## 4. Frontend: home page engagement sections

- [x] 4.1 Add "Top Stickers" and "Liked Albums" sections to `src/app/page.tsx` and verify they render with mock engagement data
- [x] 4.2 Add BDD feature `features/engagement.feature` plus step definitions and spec, register in `cucumber.json`, and verify `pnpm test` passes

## 5. Verification

- [x] 5.1 Run backend `pnpm test` — all tests pass
- [x] 5.2 Run backend `pnpm lint` — clean
- [x] 5.3 Run frontend `pnpm test` — all tests pass
- [x] 5.4 Run frontend `pnpm lint` — clean
