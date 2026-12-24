# Design

## Context

The frontend is a Next.js 16 App Router app using Tailwind CSS v4 and React 19. The relevant presentational components are all client components:

- `src/app/albums/engagement-sections.tsx` — `StickerCard` and `AlbumCard`, each with a like button that calls `likeSticker`/`unlikeSticker`/`likeAlbum`/`unlikeAlbum` from `@/lib/api`
- `src/app/albums/album-list.tsx` — `AlbumList` renders album cards as `next/link` elements
- `src/app/albums/album-stickers.tsx` — `AlbumStickers` renders a grid of sticker numbers (owned vs missing)

Cards currently use `transition-colors` only; there is no motion on hover, no press feedback on like buttons, and no way to inspect a sticker up close. See proposal.md for motivation and specs/micro-animations/spec.md for requirements.

## Goals / Non-Goals

**Goals:**
- Cards (sticker, album, home page album list) lift/scale subtly on hover
- Like buttons give immediate press and toggle feedback when liked/unliked
- Clicking a sticker in a grid opens a big-screen overlay showing it enlarged, with a close path (close button, backdrop click, Escape)
- No backend or API contract changes

**Non-Goals:**
- Animations driven by the backend or new API fields
- Persisting animation preferences
- Gesture-based interactions beyond click/hover (e.g. swipe)
- Animated transitions between pages

## Decisions

**Use Tailwind v4 hover/active utilities for motion** — Tailwind v4 is already the styling system, so `hover:`, `active:`, and `transition-*` utilities add no new dependency and keep styling colocated with existing classes. Alternative (Framer Motion) was considered but adds a dependency and bundle cost for simple hover/press effects.

**Hover: lift + slight scale** — Apply `hover:-translate-y-1 hover:scale-[1.02] hover:shadow-md` (and dark-mode equivalents) to card wrappers. Keeps the effect subtle and consistent across `StickerCard`, `AlbumCard`, and `AlbumList` cards.

**Like button feedback: active press scale + state transition** — Add `active:scale-95` for press feedback and `transition-transform duration-200` so the liked/unliked state change reads smoothly. No separate animation library; the existing `liked` state drives the border/background classes which already transition via `transition-colors`.

**Big-screen overlay: new shared client component** — Add a `StickerOverlay` component (fixed inset-0 backdrop, backdrop-blur, close button, Escape/backdrop-click to close) rendering the sticker number enlarged in the center. State (open/closed and which sticker) lives in the component that renders the sticker grid (`AlbumStickers`), so tapping any sticker there opens the overlay. The engagement `StickerCard` keeps its number button as the like trigger to avoid conflicting interactions; tap-to-big-screen is scoped to the album sticker grid where stickers are not already buttons.

**Keep all components client components** — Animations and overlay state are client-side, consistent with the existing `'use client'` components.

## Risks / Trade-offs

[Like button inside a tappable card could conflict] → Tap-to-big-screen is scoped to `AlbumStickers` (non-button stickers); `StickerCard`'s number remains the like button. If the user later wants big-screen from engagement cards, separate the like target from the card tap.

[Reduced-motion users] → Tailwind motion utilities ignore `prefers-reduced-motion` by default. Mitigation: acceptable for this iteration; revisit with a `motion-safe` wrapper if accessibility requirements arise.

[Overlay on mobile] → Fixed inset-0 overlay is mobile-friendly; close button and backdrop tap provide clear exit paths.

## Migration Plan

None required — purely additive frontend styling and one new component; no data migration, no deploy steps beyond the normal frontend build/deploy.

## Open Questions

None.
