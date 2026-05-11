/**
 * SLOW-TEST DEMO — default 4s command timeout vs explicit 8s wait.
 *
 * The /slow page delays rendering #report-ready by 5 seconds. The first test
 * uses Cypress's default 4s timeout and fails (Test Replay shows the spinner
 * stuck during a 5s wait — the canonical "where did my test's time go?"
 * scenario). The second test waits explicitly for 8s and passes — proves
 * the fix Herald can recommend in a "debug your slow tests" video.
 */
describe('Acme Hub — slow report page', () => {
  it('fails with default 4s timeout (deliberate)', () => {
    cy.visit('/slow');
    cy.get('[data-cy=loading-state]').should('be.visible');
    // /slow only reveals the report after 5s — this assertion times out at 4s.
    cy.get('[data-cy=report-ready]').should('be.visible');
    cy.get('[data-cy=report-row]').should('have.length', 3);
  });

  it('passes with explicit 8s timeout (the fix)', () => {
    cy.visit('/slow');
    cy.get('[data-cy=report-ready]', { timeout: 8000 }).should('be.visible');
    cy.get('[data-cy=report-row]').should('have.length', 3);
  });
});
