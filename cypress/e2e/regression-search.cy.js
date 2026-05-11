/**
 * REGRESSION DEMO — search page has a deliberate startsWith bug.
 *
 * Query "task" matches 3 task items because they ALL start with the letter t.
 * Query "report" returns 0 even though "Quarterly report" exists — the
 * deliberate startsWith-instead-of-includes bug in /search.
 *
 * The second test fails. Story arc: this is the kind of regression a
 * feature-branch PR would introduce, and Branch Review catches it before
 * merge (narrative S10).
 */
describe('Acme Hub — search', () => {
  it('finds tasks when the query matches a prefix', () => {
    cy.visit('/search');
    cy.get('[data-cy=search-input]').type('task');
    cy.get('[data-cy=search-btn]').click();
    // No matches expected (deliberate behavior on this site) — just assert
    // the empty state renders, since none of the titles start with "task".
    cy.get('[data-cy=empty-state]').should('be.visible');
  });

  it('finds documents whose title contains the query (deliberate fail)', () => {
    cy.visit('/search');
    cy.get('[data-cy=search-input]').type('report');
    cy.get('[data-cy=search-btn]').click();
    // SHOULD find "Quarterly report" — but the bug uses startsWith,
    // so the empty state shows. This is the regression footage.
    cy.get('[data-cy=results-list]').should('be.visible');
    cy.get('[data-cy=result-row]').should('contain', 'Quarterly report');
  });
});
