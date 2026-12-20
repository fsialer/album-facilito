Feature: User authentication
  As a user
  I want to sign up, log in, and log out
  So that I can access my personal dashboard

  Scenario: Sign up with a new account
    Given the auth API is running
    When I sign up with name "Cody", email "cody@example.com", and password "secret123"
    Then I am registered as a user

  Scenario: Log in with valid credentials
    Given the auth API is running
    And I have an account with email "cody@example.com" and password "secret123"
    When I log in with email "cody@example.com" and password "secret123"
    Then I receive an authentication cookie

  Scenario: Log in with invalid credentials
    Given the auth API is running
    When I log in with email "unknown@example.com" and password "wrong"
    Then I receive an error

  Scenario: Log out clears the authentication cookie
    Given the auth API is running
    And I am authenticated
    When I log out
    Then the authentication cookie is cleared

  Scenario: Accessing the me endpoint without a cookie fails
    Given the auth API is running
    When I request the me endpoint without a token
    Then I receive a 401 response
