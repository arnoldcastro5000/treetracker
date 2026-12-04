Feature: Web map home page

  Scenario: Home page loads
    Given the web map is deployed
    When I open the web map home page
    Then the page title is "Treetracker by Greenstand"
