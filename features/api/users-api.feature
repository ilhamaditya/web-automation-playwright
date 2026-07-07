@api
Feature: Users API
  As an API consumer
  I want to retrieve and create users
  So that client applications can integrate with the users service

  @smoke
  Scenario: Retrieve an existing user by id
    When I request the user with id 2
    Then the response should contain a user with email "Shanna@melissa.tv"

  @regression
  Scenario: Create a new user
    When I create a user named "Morpheus" with the job "Leader"
    Then the created user should have the name "Morpheus" and job "Leader"
