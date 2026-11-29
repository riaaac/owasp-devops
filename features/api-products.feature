@api
Feature: OWASP Juice Shop REST API

  Scenario: Product search API returns matching items
    When I send a GET request to "/rest/products/search?q=apple"
    Then the API response status should be 200
    And the product search results should not be empty

  Scenario: Auth API issues a JWT token for valid credentials
    When I authenticate via API with email "admin@juice-sh.op" and password "admin123"
    Then the API response status should be 200
    And the response should contain an authentication token