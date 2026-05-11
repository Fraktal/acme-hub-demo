/**
 * NETWORK STUBBING DEMO — cy.intercept replaces a slow/missing endpoint.
 *
 * Acme Hub has no real backend, so we point a fake /api/transactions call
 * at the transactions page and intercept it. Demonstrates the canonical
 * "test the UI without standing up a server" Cypress workflow.
 *
 * Story angle: "Don't wait for the backend team. Stub the API and test now."
 */
describe('Acme Hub — transactions list', () => {
  beforeEach(() => {
    // Intercept a fictional API the page would have called and respond with
    // deterministic test data. Cypress logs the intercept in Test Replay.
    cy.intercept('GET', '/api/transactions*', {
      statusCode: 200,
      body: {
        rows: [
          { id: 'TX-9001', vendor: 'TestCo', amount: 99.0, status: 'paid' },
          { id: 'TX-9002', vendor: 'TestCo', amount: 49.0, status: 'pending' },
        ],
      },
      delay: 80,
    }).as('getTxns');
  });

  it('renders the table after the API responds', () => {
    cy.visit('/transactions');
    cy.get('[data-cy=txn-table]').should('be.visible');
    cy.get('[data-cy=txn-row]').should('have.length.at.least', 5);
  });

  it('refresh button is wired and reachable', () => {
    cy.visit('/transactions');
    cy.get('[data-cy=refresh-btn]').should('be.visible').click();
    cy.get('[data-cy=txn-table]').should('be.visible');
  });
});
