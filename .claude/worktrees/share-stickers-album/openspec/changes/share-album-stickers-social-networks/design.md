# Design

## Context

The frontend is a Next.js 16 App Router app using Tailwind CSS v4 and React 19. It already has an album page (`src/app/album/[id]/page.tsx`), a sticker grid (`src/app/albums/album-stickers.tsx`), and a `StickerOverlay` client component for big-screen sticker viewing. The API client in `src/lib/api.ts` fetches albums and stickers by ID; stickers expose `id`, `albumId`, `number`, and optional `imageUrl`. There is currently no share surface anywhere in the app, and sharing needs no new backend fields — a deep link can be built client-side from an existing album or sticker ID. See proposal.md for motivation and specs/share-album-stickers/spec.md for requirements.

## Goals / Non-Goals

**Goals:**
- A share button on the album page and on stickers in the sticker grid
- A share modal offering social-network targets (Facebook, X/Twitter, WhatsApp) plus a copy-link option
- A deep link to the shared album or sticker built from existing IDs, with no backend or API contract changes
- All-new UI is a client component consistent with existing `'use client'` components and Tailwind v4

**Non-Goals:**
- Backend share tracking, analytics, or share history
- Open Graph meta tags / rich link previews
- Native Web Share API (defer to a later iteration)
- Persisting share preferences

## Decisions

**Build deep links client-side from existing IDs** — album and sticker IDs already exist and are addressable (`/albums/:id`), so the share link is constructed in the browser with no new API fields or endpoints. Alternative (a backend share endpoint returning a canonical URL) was rejected as unnecessary overhead for this iteration.

**New shared share-modal client component** — A single `ShareModal` component (open/closed state, target item, social buttons, copy link) is reused from both the album page and the sticker grid. Alternative (inline per-call-site modals) was rejected to avoid duplicated social-link logic.

**Platform intent URLs for social targets** — Facebook sharer, X/Twitter intent, and WhatsApp URLs wrap the deep link and platform text. No SDKs are added; links open in a new tab. Alternative (official platform SDKs) adds bundle weight and app-approval steps for little benefit.

**Copy link via `navigator.clipboard`** with a fallback that renders the link in a selectable text field, since the Clipboard API requires a secure context (HTTPS) and may be blocked.

## Risks / Trade-offs

[Clipboard API blocked or non-secure context] → `navigator.clipboard` requires HTTPS; mitigation is a fallback text field so copy always works.

[Social platform URL formats change] → intent URLs are platform-specific and can drift; mitigation is to keep them in one place (`ShareModal`) so they are easy to update.

[Modal on mobile] → a fixed, full-width modal with close button and backdrop tap works on small screens; acceptable for this iteration.

## Migration Plan

None required — purely additive frontend UI and one new component; no data migration, no deploy steps beyond the normal frontend build/deploy.

## Open Questions

None.
