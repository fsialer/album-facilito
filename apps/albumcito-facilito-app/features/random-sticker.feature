Feature: Random sticker button
  As a visitor
  I want to get a random sticker
  So that I can discover stickers at random

  Scenario: I can get a random sticker
    Given I see the random sticker button
    When I tap the get a random sticker button
    Then I see sticker "3" from album "2"

  Scenario: No stickers are available
    Given there are no stickers
    When I tap the get a random sticker button
    Then I see the no stickers message
