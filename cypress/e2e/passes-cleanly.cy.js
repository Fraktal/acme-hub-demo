/**
 * BASELINE — should always pass.
 * Exists so Cloud has a green baseline (UI Coverage / Accessibility numbers
 * accumulate against successful runs). Herald demos that need "look at this
 * healthy suite" footage point here.
 */
describe('Acme Hub — happy path', () => {
  it('lands on the marketing page and shows the hero', () => {
    cy.visit('/');
    cy.get('[data-cy=hero-title]').should('contain', 'Workflow for teams');
    cy.get('[data-cy=feature-card]').should('have.length.at.least', 3);
  });

  it('navigates to the dashboard and renders KPIs', () => {
    cy.visit('/dashboard');
    cy.get('[data-cy=kpi-card]').should('have.length', 4);
    cy.get('[data-cy=kpi-open]').should('have.text', '42');
    cy.get('[data-cy=chart-line]').should('exist');
  });

  it('navigates to tasks and sees the list', () => {
    cy.visit('/tasks');
    cy.get('[data-cy=task-item]').should('have.length.at.least', 4);
    cy.get('[data-cy=filter-bar]').should('be.visible');
  });

  it('walks through checkout and sees a total', () => {
    cy.visit('/checkout');
    cy.get('[data-cy=cart-line]').should('have.length', 3);
    cy.get('[data-cy=total]').should('contain', '$189.88');
    cy.get('[data-cy=place-order]').should('be.visible');
  });
});
