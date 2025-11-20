import { LeadPage } from '../PageObjects/login';
import { LeadTestData } from '../utils/faker';

describe('creates and converts Lead successfully', () => {

  beforeEach(() => {
    cy.loginToSalesforceJWT(Cypress.env('SF_USERNAME'));
  });

  it('creates and converts Lead', () => {

    cy.loginToSalesforceJWT(Cypress.env('SF_USERNAME'));

    cy.visit('/lightning/o/Lead/list?filterName=Recent');

    LeadPage.clickNewLead();
    LeadPage.typeLastName(LeadTestData.leadLastName);
    LeadPage.typeCompany(LeadTestData.companyName);
    LeadPage.save();

    cy.contains('h1', LeadTestData.leadLastName, { timeout: 20000 })
      .should('be.visible');

    LeadPage.openConvertMenu();
    LeadPage.clickConvertFinal();

    cy.contains('Converted', { timeout: 20000 })
      .should('be.visible');

  });

  it('verifies created Opportunity exists under created Account', () => {

  cy.visit('/lightning/o/Opportunity/list?filterName=Recent');
  cy.get('table tbody tr th span a span[title]', { timeout: 20000 })
    .first()
    .should('be.visible')
    .click({ force: true });
  cy.get('records-record-layout-item span.test-id__field-value')
    .first()
    .invoke('text')
    .then(t => t.trim())
    .as('OpportunityName');

  // 4️⃣ Capture Account Name
  cy.get('a[data-refid="recordId"] span')
    .eq(1)
    .invoke('text')
    .then(t => t.trim())
    .as('AccountName');

  // 5️⃣ Navigate to Account → Opportunities list
  cy.get('@AccountName').then(account => {
    cy.visit(`/lightning/r/Account/${account}/related/Opportunities/view`);
  });

  // 6️⃣ Validate Opportunity exists under that Account
  cy.get('@OpportunityName').then(opp => {
    cy.contains('a', opp, { timeout: 20000 })
      .scrollIntoView()
      .should('be.visible');
  });

});




});
