/**
 * SESSION CACHING DEMO — cy.session() reuses authenticated state across specs.
 *
 * In a real app, every test would re-run the login form. cy.session() caches
 * the result of a setup function across tests and across specs in the same
 * run — slashing total CI time. Demonstrates the "stop logging in 200 times
 * per CI run" Cypress pattern.
 *
 * Acme Hub's signin page is just a form that redirects to /dashboard on
 * submit — no real session — but the Cypress command shape is identical
 * to the production pattern.
 */
describe('Acme Hub — session caching', () => {
  function signIn() {
    cy.visit('/signin');
    cy.get('[data-cy=input-email]').type('demo@acme.test');
    cy.get('[data-cy=input-password]').type('demo-password');
    cy.get('[data-cy=submit-signin]').click();
    cy.location('pathname').should('eq', '/dashboard');
  }

  it('signs in via the form once', () => {
    cy.session('acme-user', signIn);
    cy.visit('/dashboard');
    cy.get('[data-cy=page-title]').should('contain', 'Dashboard');
  });

  it('reuses the cached session on the next test', () => {
    cy.session('acme-user', signIn);
    cy.visit('/tasks');
    cy.get('[data-cy=page-title]').should('contain', 'Tasks');
  });

  it('reuses the cached session for a third page too', () => {
    cy.session('acme-user', signIn);
    cy.visit('/transactions');
    cy.get('[data-cy=page-title]').should('contain', 'Transactions');
  });
});
