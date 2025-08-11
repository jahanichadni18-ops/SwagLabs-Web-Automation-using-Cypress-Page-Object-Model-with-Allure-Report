Feature: Open Swag_Labs_url End to End

Background: Open Website With Valid url
    Given Open Browser and Visit Website

@TestCase1
Scenario: Verify that Login Successfully
    When Enter Username
    Then Enter Password
    When Click on Login
    Then Check that Login Successful

@TestCase2
Scenario: Verift that Sort by Name Successfully
    When Enter Username
    Then Enter Password
    When Click on Login
    Then Select Z to A
    When Select A to Z

@TestCase3
Scenario: Verift that Sort by Price Successfully
    When Enter Username
    Then Enter Password
    When Click on Login
    When Select Low to High
    Then Select High to Low
    
@TestCase4
Scenario: Verify that add three product successfully
    When Enter Username
    Then Enter Password
    When Click on Login
    Then Click on Add to Cart
    When Click on Shopping

@TestCase5
Scenario: Verify that remove 2nd product from cart successfully
    When Enter Username
    Then Enter Password
    When Click on Login
    Then Click on Add to Cart
    When Click on Shopping
    Then Click on Remove 2nd Product

@TestCase6
Scenario: Verify that Proceed to successful checkout
    When Enter Username
    Then Enter Password
    When Click on Login
    Then Click on Add to Cart
    When Click on Shopping
    Then Click on Remove 2nd Product
    Then Click on Checkout
    When Input First Name
    Then Input Last Name
    When Input Postal Code
    Then Click on Continue
    When Click on Finish

@TestCase7
Scenario: Verify Logout successfully
    When Enter Username
    Then Enter Password
    When Click on Login
    Then Click on three dot
    When Click on Logout
