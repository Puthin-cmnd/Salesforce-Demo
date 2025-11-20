class LoginToSalesforce {
  loginWithJwt() {
    cy.loginToSalesforceJWT(Cypress.env('SF_USERNAME'));
  }
}

export const loginmethod = new LoginToSalesforce();

//Account
export const AccountPage = {
  newButton: 'a[role="button"]',
  nameField: 'input[name="Name"]',
  phoneField: 'input[name="Phone"]',
  saveButton: 'button[name="SaveEdit"]',

  clickNewAccount() {
    cy.contains(this.newButton, 'New', { includeShadowDom: true })
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true });
  },

  typeName(name) {
    cy.get(this.nameField, { includeShadowDom: true })
      .should('be.visible')
      .type(name);
  },

  typePhone(phone) {
    cy.get(this.phoneField, { includeShadowDom: true })
      .should('be.visible')
      .clear()
      .type(phone);
  },

  save() {
    cy.contains(this.saveButton, 'Save', { includeShadowDom: true })
      .click({ force: true });
  }
};


export const LeadPage = {

  // LOCATORS 
  locators: {
    newButton: 'a[role="button"]:contains("New")',
    lastNameInput: 'input[name="lastName"]',
    companyInput: 'input[name="Company"]',
    saveButton: 'button[name="SaveEdit"]',
    actionsMenuButton: 'button.slds-button_icon-border-filled.slds-button_last',
    convertMenuSpan: 'span:contains("Convert")',
    convertButton: 'button:contains("Convert")'
  },

  // CLICK NEW LEAD 
  clickNewLead() {
    cy.contains('a[role="button"]', 'New', { timeout: 25000 })
      .filter(':visible')
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true });
  },

  // TYPE LAST NAME
  typeLastName(lastName) {
    cy.get(this.locators.lastNameInput, { timeout: 20000 })
      .should('be.visible')
      .clear()
      .type(lastName);
  },

  // TYPE COMPANY  
  typeCompany(company) {
    cy.get(this.locators.companyInput, { timeout: 20000 })
      .should('be.visible')
      .clear()
      .type(company);
  },

  // CLICK SAVE  
  save() {
    cy.get(this.locators.saveButton, { timeout: 20000 })
      .filter(':visible')
      .should('be.visible')
      .click({ force: true });
  },

  // OPEN ACTIONS → CONVERT MENU
  openConvertMenu() {
    cy.get(this.locators.actionsMenuButton, { timeout: 20000 })
      .filter(':visible')
      .should('be.visible')
      .click({ force: true });

    cy.contains('span', 'Convert', { timeout: 20000 })
      .filter(':visible')
      .should('be.visible')
      .click({ force: true });
  },
clickConvertFinal() {
  cy.contains('button:visible', 'Convert', { includeShadowDom: true, timeout: 20000 })
    .should('be.visible')
    .click({ force: true });
}



};




