# Proposal

## Why

The home page renders sticker cards, album cards, and like buttons with no motion feedback, so interactions feel static and users get no clear signal when they hover a card, toggle a like, or tap a sticker. Adding micro animations makes these interactions tangible, and showing a tapped sticker on a big screen gives users a focused way to inspect a sticker before deciding to collect it.

## What Changes

- Frontend: add a subtle hover lift/scale animation to sticker cards, album cards, and the home page album list cards
- Frontend: add a pressed/toggle animation to like buttons on sticker cards and album cards when a like state changes
- Frontend: clicking a sticker opens a big-screen overlay (modal/lightbox) showing the sticker enlarged, with a way to close it
- No backend or API contract changes; this is purely a frontend presentation/interaction change

## Capabilities

### New Capabilities

- `micro-animations`: covers user-observable interaction behavior for cards, like buttons, and sticker tap-to-big-screen on the frontend (hover, like-toggle animation, sticker detail overlay)

### Modified Capabilities

- (none)

## Impact

- Frontend `src/app/albums/engagement-sections.tsx` (`StickerCard`, `AlbumCard`) gains hover and like-toggle animations
- Frontend `src/app/albums/album-list.tsx` (`AlbumList` link cards) gains hover animation
- Frontend `src/app/albums/album-stickers.tsx` sticker grid gains tap-to-big-screen behavior
- New frontend component for the big-screen sticker overlay
- No backend or API changes; no breaking changes to existing contracts
