Feature: Browse the album home page
  As a visitor
  I want to see the album home page
  So that I can start browsing Cody's sticker album

  Scenario: The home page renders its heading
    When I visit the home page
    Then I should see the heading "Cody’s albums"
