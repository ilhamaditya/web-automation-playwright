@cart
Feature: Product catalog and shopping cart
  As a logged-in customer
  I want to browse products and manage my cart
  So that I can prepare an order for checkout

  Background:
    Given I am logged in as the "standard" user

  @smoke
  Scenario: Add a single product to the cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1" item

  @regression
  Scenario: Remove a product from the cart
    Given I have added "Sauce Labs Backpack" to the cart
    When I remove "Sauce Labs Backpack" from the cart
    Then the cart badge should not be visible

  @regression
  Scenario Outline: Sorting the product catalog
    When I sort products by "<order>"
    Then the first product listed should be "<firstProduct>"

    Examples:
      | order                | firstProduct                       |
      | Name (A to Z)        | Sauce Labs Backpack                |
      | Name (Z to A)        | Test.allTheThings() T-Shirt (Red)  |
      | Price (low to high)  | Sauce Labs Onesie                  |
