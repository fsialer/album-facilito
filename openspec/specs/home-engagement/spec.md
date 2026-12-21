# home-engagement Specification

## Purpose

Surfaces popular content on the home page so visitors can immediately discover top stickers and liked albums, driving early engagement with Cody's collection.

## Requirements

### Requirement: Track likes for albums and stickers
The system SHALL record a like count for each album and each sticker, starting at zero, and increment or decrement it when a user likes or unlikes the item.

#### Scenario: Like an album increments its like count
- **WHEN** a user likes an album
- **THEN** the album's like count increases by one

#### Scenario: Unlike an album decrements its like count
- **WHEN** a user unlikes an album they previously liked
- **THEN** the album's like count decreases by one

#### Scenario: Like a sticker increments its like count
- **WHEN** a user likes a sticker
- **THEN** the sticker's like count increases by one

### Requirement: List top stickers
The system SHALL expose an endpoint that returns stickers ordered by like count, so the home page can display the most liked stickers.

#### Scenario: Fetch top stickers ordered by likes
- **WHEN** a client requests the top stickers endpoint
- **THEN** the response includes stickers sorted by like count in descending order

#### Scenario: Top stickers excludes stickers with zero likes when requested
- **WHEN** a client requests top stickers with a minimum like count filter
- **THEN** the response excludes stickers below that threshold

### Requirement: List top liked albums
The system SHALL expose an endpoint that returns albums ordered by like count, so the home page can display the most liked albums.

#### Scenario: Fetch top liked albums ordered by likes
- **WHEN** a client requests the top liked albums endpoint
- **THEN** the response includes albums sorted by like count in descending order

### Requirement: Surface engagement content on the home page
The home page SHALL render a "Top Stickers" section and a "Liked Albums" section drawn from the engagement endpoints, so visitors see popular content without navigating to individual album pages.

#### Scenario: Home page displays top stickers
- **WHEN** a visitor loads the home page
- **THEN** the page renders a "Top Stickers" section with stickers from the engagement endpoint

#### Scenario: Home page displays liked albums
- **WHEN** a visitor loads the home page
- **THEN** the page renders a "Liked Albums" section with albums from the engagement endpoint
