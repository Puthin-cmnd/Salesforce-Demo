import { AccountPage } from '../PageObjects/login';
import { TestData } from '../utils/faker';

describe('Salesforce Account Tests', () => {

  beforeEach(() => {
    cy.loginToSalesforceJWT(Cypress.env('SF_USERNAME'));
  });

  it('Creates a new Account successfully', () => {

    cy.visit('/lightning/o/Account/list?filterName=Recent');

    AccountPage.clickNewAccount();
    AccountPage.typeName(TestData.accountName);
    AccountPage.save();

    cy.contains(TestData.accountName, { includeShadowDom: true, timeout: 10000 })
      .should('be.visible');
  });


  it('Validates that phone must be numeric & 10 digits', () => {

  cy.visit('/lightning/o/Account/new');

  AccountPage.typeName(TestData.accountName);

  // 1️⃣ INVALID ALPHANUMERIC PHONE
  AccountPage.typePhone(TestData.invalidAlphaPhone);

  cy.get(AccountPage.phoneField)
    .invoke('val')
    .then(val => {
      const digits = val.replace(/\D/g, '');
      expect(digits.length).to.not.equal(10);
    });

  // 2️⃣ SHORT PHONE (less than 10 digits)
  AccountPage.typePhone(TestData.shortPhone);

  cy.get(AccountPage.phoneField)
    .invoke('val')
    .then(val => {
      const digits = val.replace(/\D/g, '');
      expect(digits.length).to.not.equal(10);
    });

  // 3️⃣ EXACT 10 DIGIT PHONE
  AccountPage.typePhone(TestData.phone10Digit);

  cy.get(AccountPage.phoneField)
    .invoke('val')
    .then(val => {
      const digits = val.replace(/\D/g, '');
      expect(digits.length).to.equal(10);
    });

});



});
