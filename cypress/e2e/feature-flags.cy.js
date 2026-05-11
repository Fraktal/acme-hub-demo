/**
 * FEATURE FLAGS DEMO — admin-only flag visibility + state assertions.
 *
 * The feature-toggle page lists 5 internal flags. Tests assert specific
 * flags are in specific states. Useful for "test that we shipped this
 * feature flag flipped on" scenarios — and for narrative S10 (Branch
 * Review): a feature-branch could flip parallel-sync to ON, breaking a
 * downstream test that depended on it being OFF.
 */
describe('Acme Hub — feature flags', () => {
  beforeEach(() => cy.visit('/feature-toggle'));

  it('lists all five flags', () => {
    cy.get('[data-cy=flag-row]').should('have.length', 5);
  });

  it('Parallel sync is OFF by default on main', () => {
    cy.get('[data-cy=flag-status][data-flag=parallel-sync]').should('have.attr', 'data-value', 'off');
  });

  it('AI summaries is enabled', () => {
    cy.get('[data-cy=flag-status][data-flag=ai-summaries]').should('have.attr', 'data-value', 'on');
  });

  it('Slack notifications is enabled', () => {
    cy.get('[data-cy=flag-status][data-flag=slack]').should('have.attr', 'data-value', 'on');
  });
});
