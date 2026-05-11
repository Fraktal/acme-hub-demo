/**
 * TRANSACTIONS FLOW DEMO — multi-step user journey on the transactions page.
 *
 * Six small tests in one spec — each touches the table in a different way.
 * Generates rich Test Replay footage AND, when run alongside the other
 * specs with --parallel, demonstrates load-balancing across CI machines
 * (narrative S12).
 */
describe('Acme Hub — transactions', () => {
  beforeEach(() => cy.visit('/transactions'));

  it('shows the transactions table', () => {
    cy.get('[data-cy=txn-table]').should('be.visible');
    cy.get('[data-cy=txn-row]').should('have.length', 7);
  });

  it('shows a count summary', () => {
    cy.get('[data-cy=txn-count]').should('contain', '142 transactions');
  });

  it('renders status badges in three states', () => {
    cy.get('[data-cy=txn-row] span').contains('paid').should('exist');
    cy.get('[data-cy=txn-row] span').contains('pending').should('exist');
    cy.get('[data-cy=txn-row] span').contains('failed').should('exist');
  });

  it('refresh button is clickable', () => {
    cy.get('[data-cy=refresh-btn]').click();
    cy.get('[data-cy=txn-table]').should('be.visible');
  });

  it('shows pagination controls', () => {
    cy.get('[data-cy=pagination] button').should('have.length', 5);
  });

  it('first row has a transaction ID', () => {
    cy.get('[data-cy=txn-row]').first().should('contain', 'TX-');
  });
});
