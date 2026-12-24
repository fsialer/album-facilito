# Spec Delta

## Purpose

Defines the user-observable interaction behavior for micro animations on the frontend: cards respond to hover, like buttons animate on toggle, and tapping a sticker opens it in a big-screen overlay.

## ADDED Requirements

### Requirement: Cards animate on hover
The system SHALL show a subtle lift/scale motion when a pointer hovers over a sticker card, an album card, or a home page album card, so the card feels interactive before it is clicked.

#### Scenario: Sticker card lifts on hover
- **WHEN** a pointer hovers over a sticker card
- **THEN** the card visually lifts or scales slightly while hovered

#### Scenario: Album card lifts on hover
- **WHEN** a pointer hovers over an album card
- **THEN** the card visually lifts or scales slightly while hovered

#### Scenario: Home page album card lifts on hover
- **WHEN** a pointer hovers over an album card on the home page list
- **THEN** the card visually lifts or scales slightly while hovered

### Requirement: Like button animates on toggle
The system SHALL animate a like button when its liked state changes, so the user receives immediate feedback that their like was registered or removed.

#### Scenario: Like button animates when liking
- **WHEN** a user clicks the like button on a sticker card or album card
- **THEN** the button animates to reflect the liked state

#### Scenario: Like button animates when unliking
- **WHEN** a user clicks the like button on a liked sticker card or album card
- **THEN** the button animates to reflect the unliked state

### Requirement: Tapping a sticker shows it on a big screen
The system SHALL open a big-screen overlay showing the tapped sticker enlarged when a user clicks a sticker, and provide a way to close the overlay and return to the grid.

#### Scenario: Clicking a sticker opens the big screen overlay
- **WHEN** a user clicks a sticker in a sticker grid
- **THEN** a big-screen overlay opens showing that sticker enlarged

#### Scenario: Closing the big screen overlay returns to the grid
- **WHEN** a user closes the big-screen overlay
- **THEN** the overlay closes and the sticker grid is visible again
