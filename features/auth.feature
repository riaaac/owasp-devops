@ui
Feature: OWASP Juice Shop Authentication and Catalog

  Scenario: Storefront catalog loads products
    Given I open the Juice Shop home page
    Then I should see products listed on the storefront

  Scenario: Valid admin login succeeds
    Given I open the Juice Shop login page
    When I log in with email "admin@juice-sh.op" and password "admin123"
    Then I should be logged in with access to the shopping cart

  Scenario: Invalid credentials show an error message
    Given I open the Juice Shop login page
    When I log in with email "invalid@juice-sh.op" and password "wrongpass"
    Then I should see the login error "Invalid email or password."