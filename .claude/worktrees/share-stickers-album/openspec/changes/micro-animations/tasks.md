# Tasks

## 1. Hover animations on cards

- [x] 1.1 Add hover lift/scale to `StickerCard` in `src/app/albums/engagement-sections.tsx` and verify the card visually lifts on hover
- [x] 1.2 Add hover lift/scale to `AlbumCard` in `src/app/albums/engagement-sections.tsx` and verify the card visually lifts on hover
- [x] 1.3 Add hover lift/scale to album list cards in `src/app/albums/album-list.tsx` and verify the card visually lifts on hover

## 2. Like button animation

- [x] 2.1 Add press/toggle feedback to like buttons in `StickerCard` and `AlbumCard` (press scale + state transition) and verify the button animates on like/unlike

## 3. Tap a sticker to show it on a big screen

- [x] 3.1 Create a `StickerOverlay` client component (backdrop, enlarged sticker, close button, Escape/backdrop-click to close) and verify the file compiles
- [x] 3.2 Wire tap-to-big-screen into the sticker grid in `src/app/albums/album-stickers.tsx` and verify clicking a sticker opens the overlay and closing returns to the grid

## 4. Verification

- [x] 4.1 Run frontend `pnpm test` — all tests pass (16 passed, 8 files)
- [x] 4.2 Run frontend `pnpm lint` — clean (only pre-existing unused-var warning in e2e/auth.e2e.ts; none in files changed by this change)
- [x] 4.3 Run frontend `pnpm build` — production build succeeds (build now passes after resolving pre-existing merge conflicts in api.ts and auth.steps.tsx and pre-existing type errors in layout.tsx, signup/page.tsx, engagement-sections.tsx)
