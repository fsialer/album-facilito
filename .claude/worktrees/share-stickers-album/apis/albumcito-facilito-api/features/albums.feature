Feature: Browse Cody's albums
  As a visitor
  I want to see a set of albums and view their Cody stickers
  So that I can choose an album and complete its collection

  Scenario: List the available albums
    Given the albumcito API is running
    When I request the albums endpoint
    Then the response should include album "Álbum de Cody: Aventuras"
    And the response should include album "Álbum de Cody: Viajes"
    And the response should include album "Álbum de Cody: Deportes"

  Scenario: View the stickers of an album
    Given the albumcito API is running
    When I request the stickers of album 1
    Then the response should include sticker 1 of album 1
    And the response should include sticker 6 of album 1
