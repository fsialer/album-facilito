# Spec Delta

## Purpose

Lets users share an album or an individual sticker to social networks (Facebook, X/Twitter, WhatsApp) or by copying a link, through a modal opened from a share button on an album page or sticker grid.

## ADDED Requirements

### Requirement: Open a share modal from an album or sticker
The system SHALL open a share modal when a user clicks a share button on an album page or on a sticker in a sticker grid, presenting sharing options.

#### Scenario: Clicking the album share button opens the share modal
- **WHEN** a user clicks the share button on an album page
- **THEN** a share modal opens showing sharing options

#### Scenario: Clicking the sticker share button opens the share modal
- **WHEN** a user clicks the share button on a sticker in a sticker grid
- **THEN** a share modal opens showing sharing options

### Requirement: Offer social network sharing targets
The system SHALL present social network targets (Facebook, X/Twitter, WhatsApp) in the share modal.

#### Scenario: Share modal lists social network targets
- **WHEN** the share modal is open
- **THEN** the modal lists Facebook, X/Twitter, and WhatsApp as sharing targets

### Requirement: Offer copy link option
The system SHALL present a copy link option in the share modal.

#### Scenario: Share modal lists copy link option
- **WHEN** the share modal is open
- **THEN** the modal offers a copy link option

### Requirement: Produce a deep link to the shared item
The system SHALL build a deep link to the album or sticker being shared from existing album/sticker IDs.

#### Scenario: Sharing an album produces a deep link to that album
- **WHEN** a user shares an album from its page
- **THEN** the link produced points to that album

#### Scenario: Sharing a sticker produces a deep link to that sticker
- **WHEN** a user shares a sticker from the sticker grid
- **THEN** the link produced points to that sticker
