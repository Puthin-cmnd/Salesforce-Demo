describe('logs in with JWT successfully', () => {
  it('should login and open the home page', () => {

    cy.loginToSalesforceJWT().then((instanceUrl) => {

      // Visit Lightning home manually
      cy.visit(`${instanceUrl}/lightning/page/home`, {
        timeout: 60000,
        failOnStatusCode: false
      });

      cy.url().should('include', '/lightning/page/home');
    });

  });
});



    /*it('creates a new Account after successful JWT login', () => {
      const username = Cypress.env('SF_USERNAME');
      const accountName = 'Cypress JWT Account ' + Date.now();
      const lightningDomain = Cypress.env('SF_LIGHTNING_ORIGIN'); 
    
      cy.loginToSalesforceJWT(username)
        .then((stableDomain) => { 
          cy.origin(stableDomain, { args: { accountName: accountName } }, ({ accountName }) => { 
            cy.visit('/lightning/o/Account/list?filterName=Recent'); 
            cy.contains('button', 'New', { timeout: 60000 }).should('be.visible').click();
            cy.get('input[name="Name"]', { timeout: 60000 }).type(accountName); 
            cy.contains('button', 'Save').click();
            
            // 6. Verify that the new Account appears
            cy.contains(accountName, { timeout: 60000 }).should('be.visible');
          });
      });
    });*/
