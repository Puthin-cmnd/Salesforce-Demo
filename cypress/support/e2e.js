import './commands';

Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('Aura') ||
    err.message.includes('token') ||
    err.message.includes('cross origin')
  ) {
    return false;
  }
  return true;
});
Cypress.config('includeShadowDom', true);
