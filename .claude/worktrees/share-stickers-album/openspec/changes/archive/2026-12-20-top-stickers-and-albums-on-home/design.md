# Design

## Context

The home page (`apps/albumcito-facilito-app/src/app/page.tsx`) currently lists Cody's albums via `AlbumList` and renders nothing else. There is no like/favorite concept anywhere in the codebase: neither albums nor stickers carry a like count, and the backend `albums/` module exposes only `GET /albums`, `GET /albums/:id`, and `GET /albums/:id/stickers`. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Track like counts per album and per sticker in the backend's in-memory store
- Expose backend endpoints to list top stickers and top liked albums ordered by like count
- Render "Top Stickers" and "Liked Albums" sections on the home page
- Add frontend API client functions to fetch engagement content

**Non-Goals:**
- User accounts or authentication for liking (liking is tracked without requiring login in this iteration)
- Persistence beyond the in-memory store (matches existing codebase conventions)
- Commenting, sharing, or other engagement signals beyond likes
- Personalized recommendations

## Decisions

**Store like counts in-memory alongside existing album/sticker data** — mirrors the existing `AlbumsService` in-memory pattern, avoids introducing a database or migration, and keeps the change self-contained. Alternative (separate `likes/` module) was considered but adds a module boundary for a single counter; keeping it in `albums/` is simpler given likes are attributes of albums/stickers.

**Add `likeCount` to the `Album` and `Sticker` DTOs** rather than a separate likes resource — keeps the engagement data co-located with the item it describes and requires no new resource URLs. Alternative (dedicated `/likes` resource) was considered but is over-engineered for a counter.

**New GET endpoints under `/albums`**: `GET /albums/top-stickers` and `GET /albums/top-liked-albums` — keeps engagement endpoints within the albums module namespace rather than creating a new top-level route. Alternative (`/engagement/top-stickers`) was considered but `/albums` better reflects that both stickers and albums belong to the albums domain.

**Liking is anonymous/unauthenticated** in this iteration — no JWT cookie required, matching the read-only nature of existing album endpoints. This avoids coupling engagement to the auth system introduced in prior work.

## Risks / Trade-offs

[In-memory like counts reset on server restart] → Acceptable; matches existing codebase convention where album/sticker data is also in-memory.

[Anonymous liking has no deduplication] → A user could like the same item many times, inflating counts. Mitigation: acceptable for initial engagement experiment; revisit if abuse appears.

[Adding fields to Album/Sticker DTOs is additive] → Existing consumers of `GET /albums` and `GET /albums/:id/stickers` will see the new `likeCount` field; frontend and any other consumers must tolerate the extra field (no breaking change).

## Migration Plan

None required — new fields default to zero and new endpoints are additive. No data migration needed for the in-memory store.

## Open Questions

None.
