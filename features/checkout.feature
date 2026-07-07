@checkout
Feature: Checkout
  As a logged-in customer with items in my cart
  I want to complete the checkout process
  So that I can purchase my selected products

  Background:
    Given I am logged in as the "standard" user
    And I have added "Sauce Labs Backpack" to the cart
    And I go to the cart page

  @smoke
  Scenario: Complete a purchase successfully
    When I proceed to checkout
    And I fill in my checkout information
    And I continue to the order overview
    Then I should see an order total greater than "0"
    When I finish the order
    Then I should see the order confirmation "Thank you for your order!"

  @negative @regression
  Scenario: Checkout requires all personal information
    When I proceed to checkout
    And I continue to the order overview without filling in my information
    Then I should see the error message "Error: First Name is required"
