# About Page Specification

## Purpose

Lets visitors learn what Albumcito Facilito is about and how to collect Cody's sticker albums through a dedicated public About page.

## Requirements

### Requirement: About page is reachable at /about

The system SHALL render a public About page at the /about route that describes the app's purpose and how to collect stickers.

#### Scenario: Visitor opens the About page
- **WHEN** a visitor navigates to /about
- **THEN** the page renders a heading identifying Albumcito Facilito and text describing the app and how to collect stickers

### Requirement: About page is linked from navigation

The system SHALL expose a link to the About page from the site navigation so visitors can discover it.

#### Scenario: Navigation links to the About page
- **WHEN** a visitor opens the home page
- **THEN** the navigation includes a link whose destination is /about
