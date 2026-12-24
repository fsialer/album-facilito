# Tasks

## 1. Share modal component

- [x] 1.1 Create `ShareModal` client component with Facebook, X/Twitter, WhatsApp buttons and a copy-link option, and verify the file compiles
- [x] 1.2 Build the deep link from existing album/sticker IDs in `ShareModal` and verify the produced link points to the right album or sticker
- [x] 1.3 Add a Vitest/RTL test for `ShareModal` covering open/close and copy-link, and verify the test passes

## 2. Wire share button into album page

- [x] 2.1 Add share button to `src/app/album/[id]/page.tsx` and verify clicking it opens the share modal

## 3. Wire share button into sticker grid

- [x] 3.1 Add share button to `src/app/albums/album-stickers.tsx` and verify clicking it opens the share modal

## 4. Verification

- [x] 4.1 Run frontend `pnpm test` — all tests pass
- [x] 4.2 Run frontend `pnpm lint` — clean on changed files- [x] 4.3 Run frontend `pnpm build` — production build succeeds