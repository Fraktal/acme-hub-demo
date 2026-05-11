const { defineConfig } = require('cypress');

// Cypress Cloud project ID — Herald Demo (org: Herald's Cypress Instance).
// Record key comes from CYPRESS_RECORD_KEY env var (loaded from AWS Secrets
// Manager `herald/cloud-bot` by the nightly cron) — never committed.
const PROJECT_ID = '7putzk';

module.exports = defineConfig({
  projectId: PROJECT_ID,
  video: true,
  screenshotOnRunFailure: true,
  e2e: {
    baseUrl: 'https://acme-hub.vercel.app',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: false,
    defaultCommandTimeout: 4000,
    // The /slow page deliberately delays content by 5s; tests that need it
    // pass a per-command { timeout: 8000 }. Don't loosen the default — half
    // the demo value is showing a 4s timeout failure on the slow page.
    retries: {
      // 2 attempts on a failed test in CI. Test Replay shows the first
      // failure AND the retry — perfect "see what changed between attempts"
      // demo footage for narrative S05.
      runMode: 2,
      openMode: 0,
    },
  },
});
