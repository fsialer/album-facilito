Feature: API errors and exceptions
  As a consumer of the Albumcito Facilito API
  I want consistent, predictable error responses
  So that I can handle failures correctly

  Scenario: Log in with invalid credentials returns 401
    Given the exceptions API is running
    When I attempt to log in with email "unknown@example.com" and password "wrong"
    Then the exception response status is 401
    And the exception response is an error

  Scenario: Adding a sticker I already own returns 409
    Given the exceptions API is running
    When I add sticker 1 that I already own
    Then the exception response status is 409

  Scenario: Adding a sticker that does not exist returns 404
    Given the exceptions API is running
    When I add sticker 999 that does not exist
    Then the exception response status is 404

  Scenario: Liking an album that does not exist returns 404
    Given the exceptions API is running
    When I like album 999 that does not exist
    Then the exception response status is 404

  Scenario: Onboarding status for a user that does not exist returns 404
    Given the exceptions API is running
    When I request onboarding status for user "no-such-user" that does not exist
    Then the exception response status is 404

  Scenario: Submitting an invalid stickerId returns a validation error
    Given the exceptions API is running
    When I submit stickerId "not-a-number" for validation
    Then the exception response status is 400
    And the validation errors include field "stickerId"
