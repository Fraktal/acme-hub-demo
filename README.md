# Acme Hub — Herald demo target

Tiny static SaaS-themed demo app used as the recording target for Herald videos.
Cypress runs against it and uploads results to Cypress Cloud project `7putzk`
(Herald Demo), populating Test Replay / UI Coverage / Accessibility / Flaky Test
data that Herald `browser`-type slides point at.

**Theme:** Acme Hub — workflow tool for teams. "Acme" is the universal demo
brand (used by Stripe, AWS, Cypress's own docs); instantly reads as a demo to
anyone watching a Herald video.

## Pages (7)

| Path | Purpose for Herald |
|---|---|
| `/` | Landing — generic feature tiles |
| `/dashboard` | KPI cards + line chart — **UI Coverage demo target** |
| `/tasks` | Interactive task list — generic flow |
| `/checkout` | Cart + summary + place-order button — e-com flow demo |
| `/settings` | Form with **deliberate a11y violations** — Accessibility demo |
| `/signin` | Real email/password form — auth flow |
| `/slow` | 5-second loading spinner → report — **slow-test / timeout demo** |
| _(any missing path)_ | Vercel default 404 — **Test Replay 404 demo** (same shape as Run 1) |

## Deliberate flaws (don't fix)

The settings page has intentionally-broken a11y so axe-core / @cypress/grep
reports a real finding. The slow page deliberately delays content by 5s so
Cypress tests with the default 4s timeout fail. These are the demo signal.

See inline `<!-- DELIBERATE: -->` comments in `settings.html` and `slow.html`.

## Deploy

```
vercel deploy --prod
```

## Cypress integration

Specs + cypress.config live in this repo (`cypress/e2e/*.cy.js`). Recording
goes to project `7putzk` via the record key stored in AWS Secrets Manager
under `herald/cloud-bot` (field: `cypress_record_key`).

Nightly cron rotates which spec is allowed to fail so the Cloud project always
has fresh, varied Test Replay material.

<!-- Auto-deploy connectivity verified: 2026-05-11 -->
