Feature: About page
  As a visitor
  I want to learn about Albumcito Facilito
  So that I can understand what the app is for

  Scenario: The about page renders its heading
    When I visit the about page
    Then I see the about page heading "About Albumcito Facilito"

  Scenario: The about page describes how to collect stickers
    When I visit the about page
    Then I see the collect stickers section
