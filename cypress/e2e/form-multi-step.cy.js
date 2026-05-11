/**
 * MULTI-STEP FORM DEMO — assertion on enabled/disabled state.
 *
 * The Next button is disabled until both Project name and Project key are
 * filled. Demonstrates form-state assertions, the kind of test that
 * traditionally requires Selenium-style polling but Cypress handles via
 * automatic retries.
 */
describe('Acme Hub — new project wizard', () => {
  beforeEach(() => cy.visit('/form-multi-step'));

  it('renders all three step indicators', () => {
    cy.get('[data-cy=step-dot]').should('have.length', 3);
    cy.get('[data-cy=step-dot][data-step=1]').should('have.attr', 'data-active', 'true');
  });

  it('disables Next when required fields are empty', () => {
    cy.get('[data-cy=next-btn]').should('have.attr', 'data-state', 'disabled');
    cy.get('[data-cy=next-btn]').should('be.disabled');
  });

  it('enables Next once project name and key are filled', () => {
    cy.get('[data-cy=input-project-name]').type('Acme Migration');
    cy.get('[data-cy=input-project-key]').type('ACME');
    cy.get('[data-cy=next-btn]').should('have.attr', 'data-state', 'enabled');
    cy.get('[data-cy=next-btn]').should('not.be.disabled');
  });

  it('Back is always disabled on step 1', () => {
    cy.get('[data-cy=back-btn]').should('be.disabled');
  });
});
