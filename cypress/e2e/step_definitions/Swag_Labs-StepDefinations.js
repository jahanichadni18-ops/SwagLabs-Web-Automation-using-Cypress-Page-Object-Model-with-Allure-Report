import {Given,When,Then} from "@badeball/cypress-cucumber-preprocessor";
import Swag_Labs_locatorsPage from "../../Locators/Swag_Labs-locators";
import allData from '../../data/data'
import 'cypress-file-upload';

Cypress.config('defaultCommandTimeout', 60000)
const locator = new Swag_Labs_locatorsPage();
const data = new allData();


Given('Open Browser and Visit Website',()=> {
    cy.visit(data.SauceDemo_url);
    });


//Test Case 1 [Login]------------------------------------------------------------------------------------------
When('Enter Username', () => {
    cy.wait(2000);
    cy.xpath(locator.Username).should('be.visible')
    cy.xpath(locator.Username).type('standard_user');
    });
Then('Enter Password', () => {
    cy.wait(2000);
    cy.xpath(locator.Password).should('be.visible')
    cy.xpath(locator.Password).type('secret_sauce');
    });
When('Click on Login',  ()=> {
    cy.wait(2000);
    cy.xpath(locator.Login).should('be.visible')
    cy.xpath(locator.Login).click()
    });
Then('Check that Login Successful', () => {
    cy.wait(2000);
    cy.xpath(locator.Products).should('be.visible')
    });


//Test Case 2 [Sort by Name]------------------------------------------------------------------------------------------
Then('Select Z to A',  () => {
    cy.wait(2000);
    cy.xpath(locator.Filter)
    .scrollIntoView()
    .should('be.visible')
    .select('Name (Z to A)');
    });
Then('Select A to Z',  () => {
    cy.wait(5000);
    cy.xpath(locator.Filter)
    .scrollIntoView()
    .should('be.visible')
    .select('Name (A to Z)');
    cy.wait(5000);
    });


//Test Case 3 [Sort by Price]------------------------------------------------------------------------------------------
Then('Select Low to High',  () => {
    cy.wait(2000);
    cy.xpath(locator.Filter)
    .scrollIntoView()
    .should('be.visible')
    .select('Price (low to high)');
    });
Then('Select High to Low',  () => {
    cy.wait(5000);
    cy.xpath(locator.Filter)
    .scrollIntoView()
    .should('be.visible')
    .select('Price (high to low)');
    cy.wait(5000);
    });


//Test Case 4 [Add 3 Product]------------------------------------------------------------------------------------------
Then('Click on Add to Cart', () => {
    cy.wait(2000);
    cy.xpath(locator.AddToCart1).should('be.visible')
    cy.xpath(locator.AddToCart1).click()
    cy.wait(2000);
    cy.xpath(locator.AddToCart2).should('be.visible')
    cy.xpath(locator.AddToCart2).click()
    cy.wait(2000);
    cy.xpath(locator.AddToCart3).should('be.visible')
    cy.xpath(locator.AddToCart3).click()
    });
When('Click on Shopping',  ()=> {
    cy.wait(2000);
    cy.xpath(locator.Shopping).should('be.visible')
    cy.xpath(locator.Shopping).click()
    cy.wait(5000);
    });


//Test Case 5 [remove 2nd product]------------------------------------------------------------------------------------------
Then('Click on Remove 2nd Product', () => {
    cy.xpath(locator.Remove).should('be.visible')
    cy.xpath(locator.Remove).click()
    cy.wait(5000);
    });


//Test Case 6 [Checkout]------------------------------------------------------------------------------------------
Then('Click on Checkout', () => {
    cy.wait(2000);
    cy.xpath(locator.Checkout).should('be.visible')
    cy.xpath(locator.Checkout).click()
    });
When('Input First Name', () => {
    cy.wait(2000);
    cy.xpath(locator.FirstName).should('be.visible')
    cy.xpath(locator.FirstName).type('Jahani Shabnam');
    });
Then('Input Last Name', () => {
    cy.wait(2000);
    cy.xpath(locator.LastName).should('be.visible')
    cy.xpath(locator.LastName).type('Chadni');
    });
When('Input Postal Code', () => {
    cy.wait(2000);
    cy.xpath(locator.PostalCode).should('be.visible')
    cy.xpath(locator.PostalCode).type('1215');
    });
Then('Click on Continue', () => {
    cy.wait(2000);
    cy.xpath(locator.Continue).should('be.visible')
    cy.xpath(locator.Continue).click()
    });
When('Click on Finish', () => {
    cy.wait(2000);
    cy.xpath(locator.Finish).should('be.visible')
    cy.xpath(locator.Finish).click()
    cy.wait(2000);
    });


//Test Case 7 [Logout]------------------------------------------------------------------------------------------
Then('Click on three dot', () => {
    cy.wait(2000);
    cy.xpath(locator.ThreeDot).should('be.visible')
    cy.xpath(locator.ThreeDot).click()
    });
When('Click on Logout', () => {
    cy.wait(2000);
    cy.xpath(locator.Logout).should('be.visible')
    cy.xpath(locator.Logout).click()
    cy.wait(2000);
    });
    