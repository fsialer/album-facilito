Feature: User authentication
  As a user
  I want to sign up, log in, and access my dashboard
  So that I can track my sticker collection

  Scenario: Sign up with a new account
    When I visit the sign up page
    And I fill in name "Cody", email "cody@example.com", and password "secret123"
    And I submit the sign up form
    Then I should be redirected to the onboarding page

  Scenario: Log in with valid credentials
    When I visit the login page
    And I fill in email "cody@example.com" and password "secret123"
    And I submit the login form
    Then I should be redirected to my dashboard

  Scenario: Log in with invalid credentials
    When I visit the login page
    And I fill in email "unknown@example.com" and password "wrong"
    And I submit the login form
    Then I should see an error message

  Scenario: Access dashboard without logging in
    When I visit the dashboard for username "Cody"
    Then I should be redirected to the login page
