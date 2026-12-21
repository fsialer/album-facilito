Feature: Engagement sections on home page
  As a visitor
  I want to see top stickers and liked albums on the home page
  So that I can discover popular content

  Background:
    Given I see the engagement sections

  Scenario: Home page shows top stickers section
    Then I should see the section "Top Stickers"

  Scenario: Home page shows liked albums section
    Then I should see the section "Liked Albums"

  Scenario: Home page shows top stickers as clickable cards
    When I view the top stickers
    Then I should see sticker card "1"

  Scenario: Home page shows liked albums as clickable cards
    When I view the liked albums
    Then I should see album card "Álbum de Cody: Aventuras"
