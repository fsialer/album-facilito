Feature: Browse Cody's albums and view stickers
  As a visitor
  I want to see a set of albums on the home page and click one to see its Cody stickers
  So that I can choose an album and complete its collection

  Scenario: The home page lists the available albums
    When I visit the home page
    Then I should see album "Álbum de Cody: Aventuras"
    And I should see album "Álbum de Cody: Viajes"
    And I should see album "Álbum de Cody: Deportes"

  Scenario: An album page shows its stickers
    When I visit the album page for album 1
    Then I should see sticker 1
    And I should see sticker 6
