Feature: Engagement — likes and top content
  As a visitor
  I want to like albums and stickers and see the most liked content
  So that I can discover popular items in Cody's collection

  Background:
    Given the engagement API is running

  Scenario: Like an album increments its like count
    When I like album 1
    Then album 1 has 1 like

  Scenario: Unlike an album decrements its like count
    When I like album 2 twice
    And I unlike album 2
    Then album 2 has 1 like

  Scenario: Liking a nonexistent album fails
    When I like album 999
    Then the response status is 404

  Scenario: Like a sticker increments its like count
    When I like sticker 1
    Then sticker 1 has 1 like

  Scenario: Unlike a sticker decrements its like count
    When I like sticker 3 twice
    And I unlike sticker 3
    Then sticker 3 has 1 like

  Scenario: Liking a nonexistent sticker fails
    When I like sticker 999
    Then the response status is 404

  Scenario: Liking a sticker through a mismatched album fails
    When I like sticker 7 through album 1
    Then the response status is 404

  Scenario: Liking a sticker through a nonexistent album fails
    When I like sticker 1 through album 999
    Then the response status is 404

  Scenario: Top stickers are ordered by like count descending
    When I like sticker 1 1 times
    And I like sticker 2 3 times
    And I like sticker 3 1 times
    When I request the top stickers
    Then sticker 2 is first
    And sticker 1 is second
    And sticker 3 is third

  Scenario: Top liked albums are ordered by like count descending
    When I like album 1 1 times
    And I like album 3 3 times
    And I like album 2 1 times
    When I request the top liked albums
    Then album 3 is first
    And album 1 is second
    And album 2 is third
