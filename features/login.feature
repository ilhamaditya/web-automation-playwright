@login
Feature: Login
  As a registered SauceDemo customer
  I want to log in with my credentials
  So that I can access the product catalog

  Background:
    Given I am on the login page

  @smoke
  Scenario: Successful login with valid credentials
    When I log in as the "standard" user
    Then I should be redirected to the inventory page

  @negative @regression
  Scenario Outline: Login is rejected for invalid credentials
    When I log in as the "<userType>" user
    Then I should see the error message "<errorMessage>"

    Examples:
      | userType   | errorMessage                                                               |
      | locked-out | Epic sadface: Sorry, this user has been locked out.                       |
      | invalid    | Epic sadface: Username and password do not match any user in this service |
