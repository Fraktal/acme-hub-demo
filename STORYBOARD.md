# Herald Storyboard Catalog

> The list of narratives Herald can tell using the Acme Hub demo target.
> Each entry maps a story shape to the specific URL(s) Herald's `browser`
> slide will record and the Cypress Cloud states needed for the footage
> to be meaningful.
>
> When a Herald video is requested for a topic, the herald-author skill
> picks the closest narrative below, deep-links its slide URLs, and writes
> voice_text against the beats sketched here.
>
> **Sourced from:** `cedar_docs/product-capability-map`, `cedar_docs/cypress-business-context`, `cedar_docs/cy-prompt-launch`, `cedar_docs/competitive-landscape-analysis`, recent product/competitive decisions in the context engine.

---

## Reading guide

Each narrative has:

| Field | Meaning |
|---|---|
| **Audience** | Who the video is for — eng leader / IC dev / QA manager / etc. |
| **Hook** | Opening line. ≤15 words. Surprising claim or shared pain. |
| **Beats** | Per-slide outline. 3-6 beats. |
| **URL targets** | Acme Hub pages + Cypress Cloud URLs the recorder will hit |
| **State requirements** | What must exist in 7putzk for the footage to work |
| **Maps to product feature** | Which Cypress capability is the subject |
| **Tier** | 1 = ready today / 2 = needs accumulated runs / 3 = needs new infra |

---

## Tier 1 — ready today

### S01 — Test Replay: stop guessing why your tests fail
- **Audience:** IC devs, QA managers
- **Hook:** "A test fails in CI. You stare at logs. With Test Replay, you watch what actually happened."
- **Beats:** (1) title — Test Replay (2) terminal — `cypress run --record` (3) browser — the auth-fails replay (4) outro — "Stop guessing"
- **URL targets:** `cloud.cypress.io/projects/7putzk/runs/12/overview/d4c6e49e-0393-4b82-8bfd-2c0faed4228f/replay`
- **State requirements:** any failed test in Cloud — already exists in Run #12 (auth-fails)
- **Maps to:** Test Replay (Cloud, all plans)
- **Tier:** 1

### S02 — Your tests are slow. Here's why.
- **Audience:** IC devs frustrated with CI duration
- **Hook:** "Same test, 4-second timeout fails — 8-second timeout passes. The bug isn't your app."
- **Beats:** (1) title — slow tests (2) browser — the 4s-timeout failed replay (3) browser — the 8s-timeout passing replay (4) code — the one-line fix (5) outro
- **URL targets:** `runs/12/.../e92e1f20-d1fb-4c8a-b9ac-d84cc67c6ba2/replay` (4s fail) + the passing companion test
- **State requirements:** slow-checkout spec recorded — exists in Run #12
- **Maps to:** Cypress App command timeouts + Test Replay
- **Tier:** 1

### S03 — Accessibility violations Cypress catches that your eyes miss
- **Audience:** Eng leaders with a11y compliance mandate
- **Hook:** "Your form looks fine. A keyboard user can't reach Save."
- **Beats:** (1) title — accessibility (2) browser — Acme settings page showing form (3) browser — the failed a11y assertion replay (4) terminal — fix snippet (5) outro to AQ add-on
- **URL targets:** `runs/12/.../325b1837-bdb0-4dbf-b814-491d9d81c05b/replay` (clickable-div fail) + `acme-hub-demo.vercel.app/settings`
- **State requirements:** a11y-violation spec recorded — exists in Run #12
- **Maps to:** Accessibility (AQ premium add-on)
- **Tier:** 1

### S04 — UI Coverage: find your blind spots
- **Audience:** QA managers
- **Hook:** "Your dashboard has 5 KPIs. Your tests touch 3. UI Coverage tells you which two."
- **Beats:** (1) title — UI Coverage (2) browser — Acme dashboard (3) browser — Cloud UI Coverage panel showing untested elements (4) code — the missing assertion (5) outro
- **URL targets:** `acme-hub-demo.vercel.app/dashboard` + `cloud.cypress.io/projects/7putzk/ui-coverage/runs/13` (after re-record with UICov on)
- **State requirements:** UI Coverage add-on enabled on 7putzk + ui-coverage spec exists — exists, may need add-on toggle
- **Maps to:** UI Coverage (AQ premium add-on)
- **Tier:** 1 (verify add-on enabled)

### S05 — One failed test, three attempts, one root cause
- **Audience:** IC devs debugging intermittent failures
- **Hook:** "Cypress retried this test three times. Test Replay shows all three attempts side by side."
- **Beats:** (1) title — multi-attempt (2) browser — Test Replay viewer scrubbing through attempts (3) code — what changed in the DOM
- **URL targets:** Any failed test with retries — auth-fails or a11y-violation in Run #12
- **State requirements:** retries enabled in Cypress config — needs config tweak in cypress.config.js
- **Maps to:** Cypress App test retries + Test Replay
- **Tier:** 1 (after config tweak)

---

## Tier 2 — needs accumulated runs (cron over 5-7 nights)

### S06 — Flaky tests, automatically detected
- **Audience:** QA managers, Team plan prospects
- **Hook:** "Test passed yesterday. Failed today. Cypress Cloud tells you it's the test, not your code."
- **Beats:** (1) title — flaky (2) browser — Cloud Flaky Tests dashboard with chart (3) code — the race condition (4) outro to Team plan
- **URL targets:** `cloud.cypress.io/projects/7putzk/flaky-tests`
- **State requirements:** ≥5 runs of flaky-timer.cy.js with mixed pass/fail history — accumulates via nightly cron
- **Maps to:** Flake Detection (Cloud Team+)
- **Tier:** 2

### S07 — Throughput trends: shipping more, breaking less
- **Audience:** Eng leaders justifying tooling spend
- **Hook:** "100 runs ago, this suite took 14 minutes. Today: 6."
- **Beats:** (1) title — throughput (2) browser — Cloud project analytics page (3) browser — duration trend chart (4) outro
- **URL targets:** `cloud.cypress.io/projects/7putzk/analytics`
- **State requirements:** ≥30 historical runs — accumulates via cron
- **Maps to:** Project Analytics (Cloud, all plans)
- **Tier:** 2

### S08 — Spec prioritization: fail-first
- **Audience:** Devs waiting on slow CI
- **Hook:** "The spec most likely to fail is also your slowest. Run it first."
- **Beats:** (1) title — prioritization (2) terminal — `cypress run --record` (3) browser — Cloud run timeline showing prioritized order (4) outro
- **URL targets:** A Cloud run with spec prioritization enabled — needs config + multi-failure history
- **State requirements:** Spec prioritization enabled (Business plan setting); needs ≥3 prior fails on same spec
- **Maps to:** Spec Prioritization (Cloud Business+)
- **Tier:** 2

---

## Tier 3 — needs new infrastructure on Acme

### S09 — Smart Orchestration: don't queue, cancel
- **Audience:** Eng leaders watching CI bills
- **Hook:** "First spec fails. Specs 2-50 still queued for 8 more minutes. Why pay for that?"
- **Beats:** (1) title — auto-cancel (2) browser — Cloud run with cancellation banner (3) terminal — the dollars saved (4) outro
- **URL targets:** Cloud run showing auto-cancellation event
- **State requirements:** Auto-cancellation enabled (Business plan) + a deliberate failing run that triggers it
- **Maps to:** Auto Cancellation (Cloud Business+)
- **Tier:** 3 — needs project setting flip + a forced-fail run

### S10 — Branch Review: catch the regression before merge
- **Audience:** IC devs / eng managers gating PRs
- **Hook:** "This PR adds 3 new flaky tests and drops UI Coverage by 8 percent. Should it merge?"
- **Beats:** (1) title — branch review (2) browser — Cloud branch comparison view (3) browser — the regression highlighted (4) outro
- **URL targets:** `cloud.cypress.io/projects/7putzk/branch-review/<branch>`
- **State requirements:** ≥2 git branches on the demo repo, each with recorded runs
- **Maps to:** Branch Review (Cloud, all plans)
- **Tier:** 3 — needs feature-toggle.html page + branch on acme-hub-demo + recorded run from that branch

### S11 — cy.prompt(): describe the test, in English
- **Audience:** Devs new to Cypress / PMs writing acceptance criteria
- **Hook:** "Your PM described the feature in Slack. Now Cypress writes the test."
- **Beats:** (1) title — cy.prompt (2) terminal — cy.prompt natural-language prompt (3) code — the generated test (4) browser — running the generated test (5) outro
- **URL targets:** Mostly synthetic — Acme signin page for the running test (6) Cloud run page
- **State requirements:** Hand-authored — no Cloud state needed. Generated test code is fabricated for the demo (true to cy.prompt output shape).
- **Maps to:** cy.prompt() (AI feature, all plans)
- **Tier:** 3 — code/terminal slides only, no recording infra change

### S12 — Parallelization: 12-minute suite in 3 minutes
- **Audience:** Eng leaders, CI cost owners
- **Hook:** "Sequential: 12 minutes. Across 4 machines: 3 minutes. Same suite. Same cost."
- **Beats:** (1) title — parallelization (2) terminal — `cypress run --record --parallel` (3) browser — Cloud parallelization view showing 4 lanes (4) browser — duration chart before/after (5) outro
- **URL targets:** Cloud run page with parallel execution
- **State requirements:** A parallel run on 7putzk — needs `--parallel` flag + multiple specs + matching CI key
- **Maps to:** Parallelization + Load Balancing (Cloud, all plans)
- **Tier:** 3 — needs orchestrated multi-runner invocation

---

## Page coverage matrix (what we need on Acme)

| Page | Used by narratives |
|---|---|
| `/` | S01 (entry footage), S11 outro |
| `/dashboard` | S04 (UICov), S05 (retries on KPI card), S07 |
| `/tasks` | S05 (retries), general flows |
| `/checkout` | S02 (slow context), general flows |
| `/settings` | S03 (a11y), S10 (PR regression) |
| `/signin` | S11 (cy.prompt target), auth flows |
| `/slow` | S02 (slow tests), S05 |
| `/broken` | S01 (404), generally |
| **NEW: `/transactions`** | S08 (data-heavy), S12 (parallelization target), S07 |
| **NEW: `/search?q=...`** | S10 (regression candidate — a filter that gets "broken" between branches), S05 |
| **NEW: `/feature-toggle`** | S09 (auto-cancel demo), S10 (branch review demo) |
| **NEW: `/form-multi-step`** | S03 (a11y on multi-step forms), validation demos |

---

## Spec coverage matrix (what we need in cypress/e2e/)

| Spec | Status | Stories |
|---|---|---|
| passes-cleanly.cy.js | ✓ exists | green-baseline noise for every narrative |
| auth-fails.cy.js | ✓ exists | S01 |
| slow-checkout.cy.js | ✓ exists | S02, S07 |
| flaky-timer.cy.js | ✓ exists | S06 |
| a11y-violation.cy.js | ✓ exists | S03 |
| ui-coverage.cy.js | ✓ exists | S04 |
| **NEW: network-stub.cy.js** | needed | cy.intercept demo (adjacent feature, often paired with Test Replay) |
| **NEW: session-cache.cy.js** | needed | cy.session demo (a "your tests are slow" alt) |
| **NEW: regression-button.cy.js** | needed | S10 (the test passes on main, fails on feature-branch) |
| **NEW: transactions-api.cy.js** | needed | S12 (parallelization candidate — runs against /transactions) |
| **NEW: form-multi-step.cy.js** | needed | S03, validation flows |
| **NEW: retries.cy.js** | needed | S05 — multi-attempt failure |

---

## Build order

1. New pages: `/transactions`, `/search`, `/feature-toggle`, `/form-multi-step` (4 HTML files, ~15 min)
2. New specs: 6 specs above (~30 min)
3. cypress.config.js: enable retries: `retries: { runMode: 2, openMode: 0 }` (1 min)
4. Vercel re-deploy + Cypress re-record → Run #13+ (5 min)
5. Confirm new failed test URLs via Cypress MCP (1 min)
6. Update STORYBOARD.md with the actual recorded URLs (5 min)

After build: all Tier-1 narratives are immediately fileable. Tier-2 accumulates over the nightly cron. Tier-3 ships in follow-up PRs.
