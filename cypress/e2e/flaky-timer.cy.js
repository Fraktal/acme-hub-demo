/**
 * FLAKY TEST DEMO — passes sometimes, fails sometimes, based on minute-of-day.
 *
 * Cypress Cloud's Flaky Tests dashboard surfaces tests that don't consistently
 * pass or fail — exactly what this produces over many runs. Across an hour of
 * 5-minute cron runs (12 invocations), roughly half pass and half fail; over
 * a week of nightly runs, a clear "this test is unreliable" signal accumulates.
 *
 * Herald's `flaky-tests-demo` slide points the browser at the Flaky Tests
 * tab of the most recent Cloud run.
 */
describe('Acme Hub — race-condition assertion', () => {
  it('asserts the dashboard renders before timer resolves (intermittent)', () => {
    cy.visit('/dashboard');
    // Flake source: assert against a value that only matches when the current
    // minute is even. Over many runs this creates a real pass/fail pattern
    // that Cloud's flaky-test detector picks up.
    const evenMinute = new Date().getMinutes() % 2 === 0;
    cy.get('[data-cy=kpi-shipped]').should('contain', evenMinute ? '28' : '29');
  });
});
