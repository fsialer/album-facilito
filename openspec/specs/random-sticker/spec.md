# Random Sticker Specification

## Purpose

Lets visitors discover a sticker from Cody's collection at random by tapping a "Get a random sticker" button.

## Requirements

### Requirement: Random sticker button fetches and displays a random sticker

The system SHALL provide a "Get a random sticker" button that, when tapped, fetches and displays one sticker chosen at random from the collection.

#### Scenario: Visitor taps the random sticker button
- **WHEN** a visitor taps the "Get a random sticker" button on the home page
- **THEN** the page displays a sticker from Cody's collection, including its number and the album it belongs to

### Requirement: Random sticker endpoint returns one sticker

The system SHALL expose an endpoint that returns a single sticker chosen at random from the collection.

#### Scenario: Client requests a random sticker
- **WHEN** a client requests the random sticker endpoint
- **THEN** the response includes a single sticker with an id, a number, and the album it belongs to

#### Scenario: Random sticker endpoint with an empty collection
- **WHEN** the collection has no stickers and a client requests the random sticker endpoint
- **THEN** the response indicates that no sticker is available
