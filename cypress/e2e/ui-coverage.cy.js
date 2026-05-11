/**
 * UI COVERAGE DEMO — exercises 3 of 5 dashboard panels.
 *
 * Cypress Cloud UI Coverage measures which DOM elements your tests actually
 * interact with vs. which they ignore. This spec deliberately touches only
 * the KPI cards + chart card + first activity item — leaving 2 KPIs, the
 * activity timestamps, and the range picker uncovered. Result: 50–60%ish
 * UI Coverage on /dashboard, which Herald can point at for a "find your
 * untested code paths" video.
 */
describe('Acme Hub — dashboard partial interactions', () => {
  it('opens the dashboard and clicks the first KPI', () => {
    cy.visit('/dashboard');
    cy.get('[data-cy=kpi-card]').first().click();
    cy.get('[data-cy=kpi-open]').should('have.text', '42');
  });

  it('hovers the chart and checks one data point', () => {
    cy.visit('/dashboard');
    cy.get('[data-cy=chart-card]').trigger('mouseover');
    cy.get('[data-cy=chart-line]').should('exist');
  });

  it('reads the first activity row', () => {
    cy.visit('/dashboard');
    cy.get('[data-cy=activity-item]').first().should('contain', 'Q2');
  });

  // Deliberately NOT interacting with:
  //   - [data-cy=kpi-progress] / [data-cy=kpi-shipped] / [data-cy=kpi-blocked]
  //   - [data-cy=range-picker]
  //   - other activity-item rows
  // These uncovered selectors are what UI Coverage will flag — the demo value.
});
