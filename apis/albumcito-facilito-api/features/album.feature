Feature: Browse Cody's sticker album
  As a collector
  I want to browse the album and see which stickers I own
  So that I know which stickers are still missing to complete the collection

  Scenario: The API welcomes the collector
    Given the albumcito API is running
    When I request the root endpoint
    Then the response should be "Albumcito Facilito API"

  Scenario: Tracking owned and missing stickers
    Given the album contains stickers 1, 2, and 3
    And I own sticker 1
    When I check my collection
    Then I should own sticker 1
    And I should be missing stickers 2 and 3
