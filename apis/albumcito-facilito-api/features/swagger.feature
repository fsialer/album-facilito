Feature: API documentation with Swagger/OpenAPI
  As a developer
  I want the API to be documented with Swagger/OpenAPI
  So that I can explore and test the endpoints

  Scenario: The Swagger document lists the album endpoints
    Given the Swagger documentation is configured
    When I inspect the Swagger document
    Then the path "/albums" should be documented
    And the path "/albums/{id}" should be documented
    And the path "/auth/signup" should be documented
    And the path "/collections/me" should be documented

  Scenario: The Swagger document includes the core schemas
    Given the Swagger documentation is configured
    When I inspect the Swagger document
    Then the schema "Album" should be defined
    And the schema "Sticker" should be defined
    And the schema "CreateUserDto" should be defined
    And the schema "LoginDto" should be defined
    And the schema "User" should be defined
    And the schema "AddStickerDto" should be defined
