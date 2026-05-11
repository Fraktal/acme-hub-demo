/**
 * ACCESSIBILITY DEMO — settings page has deliberate axe-core findings.
 *
 * Walks the settings form, then asserts that the visible elements are
 * keyboard-reachable. The form has inputs without label associations, a
 * clickable <div> instead of a <button>, and an <img> with no alt. The
 * second assertion fails because the "Save" control is a <div onclick>
 * that doesn't accept Tab focus — the canonical "your tests pass but
 * your form is broken for screen readers" finding.
 *
 * For a fully-instrumented a11y demo (axe-core output, severity scoring,
 * actionable findings), add @cypress/grep + cypress-axe to the project
 * — listed in README v2 backlog.
 */
describe('Acme Hub — settings accessibility', () => {
  it('lets a keyboard user reach the Save button (deliberate fail)', () => {
    cy.visit('/settings');
    cy.get('[data-cy=input-name]').focus().should('have.focus');

    // Save is a clickable <div> — keyboard users can't reach it via Tab.
    // This assertion catches that a11y violation.
    cy.get('[data-cy=save-btn]').then(($el) => {
      const isButton = $el.prop('tagName') === 'BUTTON';
      const hasRole = $el.attr('role') === 'button';
      const hasTabindex = $el.attr('tabindex') !== undefined;
      expect(
        isButton || hasRole || hasTabindex,
        '[data-cy=save-btn] must be a <button>, have role=button, or be tabindex-reachable'
      ).to.equal(true);
    });
  });

  it('email input has an associated label (deliberate fail)', () => {
    cy.visit('/settings');
    // Settings uses a placeholder instead of a real <label for="email">.
    cy.get('[data-cy=input-email]').then(($el) => {
      const id = $el.attr('id');
      cy.document().then((doc) => {
        const label = id && doc.querySelector(`label[for="${id}"]`);
        expect(label, 'every input must have an associated <label for=...>').to.exist;
      });
    });
  });
});
