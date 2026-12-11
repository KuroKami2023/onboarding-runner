# HireFlow — Onboarding Runner

New-hire onboarding as a managed checklist: entering a name, role and start date generates 11 owned, dated tasks across paperwork, IT access, payroll enrollment and the first week — with overdue flags and per-hire progress.

- **Landing page:** [`landing.html`](landing.html)
- **App:** [`index.html`](index.html)
- **Non-technical user guide:** [`docs/USER-GUIDE.md`](docs/USER-GUIDE.md)
- **Technical documentation:** [`docs/TECHNICAL.md`](docs/TECHNICAL.md)

## Quick start

1. Open `index.html` — three sample hires are loaded (one mid-onboarding with overdue tasks flagged).
2. Add a hire with the form; the full template checklist is generated from the start date.
3. Tick tasks off in the detail panel; progress and overdue flags update immediately.
4. Add custom tasks, export any case as CSV, or remove a case. Everything persists in your browser (`localStorage` key `onboardingRunner.v1`).
