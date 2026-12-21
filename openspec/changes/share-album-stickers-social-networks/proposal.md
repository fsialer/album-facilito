# Proposal

## Why

Visitors browsing Cody's album collection have no way to share an album or an individual sticker with friends, either on social networks (Facebook, X/Twitter, WhatsApp, etc.) or by copying a link. Sharing surfaces the collection to new people and lets collectors show off stickers they own, which drives discovery and helps complete the album. There is currently no share surface anywhere in the app, so adding one fills a clear gap in the user flow.

## What Changes

- Frontend: add a share button on album pages and sticker grids that opens a modal listing sharing options (Facebook, X/Twitter, WhatsApp, etc.) plus a "Copy link" option
- Frontend: the modal shares a deep link to the album or sticker, built client-side from existing album/sticker IDs — no new backend fields
- No backend or API contract changes; sharing links are constructed from existing resources

## Capabilities

### New Capabilities

- `share-album-stickers`: covers user-observable sharing behavior — opening a share modal from an album or a sticker, offering social-network targets (Facebook, X/Twitter, WhatsApp) and a copy-link option, producing a deep link to the shared item

### Modified Capabilities

- (none)

## Impact

- Frontend `src/app/album/[id]/page.tsx` (album page) gains a share button
- Frontend `src/app/albums/album-stickers.tsx` (sticker grid) gains a share button
- New share modal component listing social targets and copy link
- No backend or API changes; no breaking changes to existing contracts
