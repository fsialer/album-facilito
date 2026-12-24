Feature: Onboarding flow — add a sticker during signup
  As a new user
  I want to add a sticker to my collection right after signing up
  So that I can start completing Cody's album immediately

  Scenario: Sign up redirects to onboarding instead of login
    When I visit the sign up page
    And I fill in name "Cody", email "cody@example.com", and password "secret123"
    And I submit the sign up form
    Then I should be redirected to the onboarding page

  Scenario: Onboarding page lets me pick and add a sticker
    Given I am on the onboarding page
    When I add sticker 1 to my collection
    Then I should see that sticker 1 was added

  Scenario: After onboarding, dashboard shows the sticker as owned
    Given I am on the onboarding page
    And I add sticker 2 to my collection
    When I go to my dashboard
    Then I should see sticker 2 in my collection
