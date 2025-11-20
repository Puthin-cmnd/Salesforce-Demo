Cypress.Commands.add('loginToSalesforceJWT', () => {
  const clientId = Cypress.env('SF_CLIENT_ID');
  const loginUrl = Cypress.env('SF_LOGIN_URL');
  const username = Cypress.env('SF_USERNAME');

  return cy.task('generateJWT', { username, clientId }).then((jwtToken) => {

    return cy.request({
      method: 'POST',
      url: `${loginUrl}/services/oauth2/token`,
      form: true,
      body: {
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwtToken
      }
    }).then((response) => {
      
      const accessToken = response.body.access_token;
      const instanceUrl = response.body.instance_url;

      // Set Salesforce session cookie
      const domain = instanceUrl.replace('https://', '').replace('http://', '');

      cy.setCookie('sid', accessToken, {
        domain: domain,
        httpOnly: true,
        secure: true
      });

      // 🔥 FIX: MUST return wrapped value, NOT raw string
      return cy.wrap(instanceUrl);
    });
  });
});
