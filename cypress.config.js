const { defineConfig } = require('cypress');
const { generateJwtToken } = require('./cypress/utils/jwtHelper');
 
const envFile = require('./Cypress.env.json');
 
module.exports = defineConfig({
  e2e: {
    baseUrl: "https://orgfarm-895e1413d5-dev-ed.develop.lightning.force.com",
    experimentalSessionAndOrigin: true,
    experimentalModifyObstructiveThirdPartyCode: true,
    chromeWebSecurity: false,
    experimentalModifyObstructiveThirdPartyCode: true,
    experimentalSessionAndOrigin: true,
    pageLoadTimeout: 120000,
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      config.env.SF_CLIENT_ID = envFile.SF_CLIENT_ID;
      config.env.SF_USERNAME = envFile.SF_USERNAME;
      config.env.SF_LOGIN_URL = envFile.SF_LOGIN_URL || 'https://login.salesforce.com';
 
      on('task', {
        generateJWT({ username, clientId }) {
          const token = generateJwtToken({ username, clientId });
          return token;
        }
      });
 
      return config;
    }
  }
});
 
 