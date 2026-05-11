/**
 * TEST REPLAY DEMO — deliberate cy.visit() 404.
 *
 * This is the canonical "test failed in CI — Test Replay shows the real DOM"
 * scenario. Same shape as Run 1 of project 7putzk (the test the v4 PR's first
 * Herald video pointed at). Always fails. The failure IS the demo.
 *
 * Herald `browser` slide for Test Replay videos can deep-link straight to
 * the most recent failed run of this spec via the Cypress MCP get_failed_tests
 * call — no hard-coded test ID needed.
 */
describe('User Sign-up and Login', () => {
  it('should redirect unauthenticated user to the personal page', () => {
    // Acme Hub doesn't have /personal — this 404s on purpose to populate
    // Test Replay with a real cy.visit() failure that the Herald herald-author
    // skill can point at as the textbook example.
    cy.visit('/personal');
    cy.location('pathname').should('eq', '/signin');
  });
});
