Feature: verify login functionality for various roles
Background: "user is on landing page" 
    Given I am on the login page

  @smoke
  Scenario: Verify As a admin , I should view home page
      Then I can see home page

  @regression
  Scenario: Verify As a admin , i should able to view validation message when login with invalid username and password
    When I login with username "bhargavafirst@gmail.com" and password "Enigma#21"
    Then I should see validation message as "Check your login details. If you're still having trouble, verify your credentials or contact your administrator."
