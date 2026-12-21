Feature: Onboarding flow — add a sticker during signup
  As a new user
  I want to add a sticker to my collection right after signing up
  So that I can start completing Cody's album immediately

  Scenario: Listing owned stickers without authentication fails
    Given the collections API is running
    When I request my owned stickers without a token
    Then the response status is 401

  Scenario: Onboarding status endpoint requires authentication
    Given the collections API is running
    When I request my onboarding status without a token
    Then the response status is 401

  Scenario: Onboarding field is false after signup
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    When I request my onboarding status
    Then my onboarding field is false
    And my onboarding completed at is null

  Scenario: First sticker records creation-to-sticker timing
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    When I add sticker 1 to my collection
    And I request my onboarding status
    Then my onboarding completed at is not null
    And my onboarding duration is greater than or equal to 0

  Scenario: List the stickers I own when authenticated
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    And I already own sticker 1
    When I request my owned stickers
    Then sticker 1 is in my collection
    And the response status is 200

  Scenario: Add a sticker to my collection
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    When I add sticker 2 to my collection
    Then sticker 2 is in my collection
    And the response status is 200

  Scenario: Adding an already owned sticker fails
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    And I already own sticker 3
    When I add sticker 3 to my collection
    Then the response status is 409

  Scenario: Adding an unknown sticker fails
    Given the collections API is running
    And I am authenticated as "cody@example.com"
    When I add sticker 999 to my collection
    Then the response status is 404
