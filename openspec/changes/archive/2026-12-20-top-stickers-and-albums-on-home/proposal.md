# Proposal

## Why

The home page currently only lists Cody's albums with no way to surface popular content. Adding a "top stickers" and "liked albums" section gives new and returning visitors an immediate, engaging entry point into the collection, which drives early interaction and helps users discover stickers and albums they are likely to complete.

## What Changes

- Backend: track like/favorite counts for albums and stickers
- Backend: endpoints to list top stickers and top liked albums
- Frontend: home page shows a "Top Stickers" section and a "Liked Albums" section
- Frontend: API client functions to fetch top stickers and liked albums

## Capabilities

### New Capabilities

- `home-engagement`: surfaces top stickers and liked albums on the home page, including backend like tracking and engagement endpoints

### Modified Capabilities

- (none)

## Impact

- Backend `albums/` module gains like tracking (album/sticker like counts) and new GET endpoints for top content
- Frontend `src/app/page.tsx` and `src/app/albums/album-list.tsx` render new engagement sections
- Frontend `src/lib/api.ts` gains `fetchTopStickers()` and `fetchLikedAlbums()`
- No breaking changes to existing API contracts
