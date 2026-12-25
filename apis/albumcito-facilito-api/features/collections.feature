Feature: Sticker collection
  As a user
  I want to add stickers to my collection and track onboarding progress
  So that I can see which stickers I own and which are still missing

  Scenario: Add a sticker to an empty collection
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    When I add sticker 1 to my collection
    Then the response status is 200
    And sticker 1 is in my collection
    And my onboarding field is false
    And my onboarding completed at is not null
    And my onboarding duration is greater than or equal to 0

  Scenario: Adding a duplicate sticker returns a conflict
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    And I already own sticker 1
    When I add sticker 1 to my collection
    Then the response status is 409

  Scenario: Adding a non-existent sticker returns not found
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    When I add sticker 999 to my collection
    Then the response status is 404

  Scenario: Request owned stickers without a token fails
    Given the collections API is running
    When I request my owned stickers without a token
    Then the response status is 401

  Scenario: Request owned stickers with a token succeeds
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    And I already own sticker 1
    When I request my owned stickers
    Then the response status is 200
    And sticker 1 is in my collection

  Scenario: Request onboarding status without a token fails
    Given the collections API is running
    When I request my onboarding status without a token
    Then the response status is 401

  Scenario: Request onboarding status with a token succeeds
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    And I already own sticker 1
    When I request my onboarding status
    Then the response status is 200
    And my onboarding completed at is not null
