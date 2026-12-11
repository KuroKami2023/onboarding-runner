# Onboarding Runner — Technical Documentation

## Purpose

A browser-local onboarding case manager. Entering a hire (name, role, manager, start date) generates a standard 11-task checklist with owners and due dates derived from the start date; HR ticks tasks off and overdue unfinished work is flagged automatically. It models the UiPath onboarding automations from the author's professional experience, reduced to a self-contained demo.

## Architecture

- **Stack:** Vite + React 19 + React Router 7 (HashRouter) + Tailwind CSS v4, Lucide icons, and shadcn-style UI primitives (`src/components/ui/`).
- **Routes:** `#/` landing page (`src/Landing.jsx`); `#/app` the tool (`src/Tool.jsx`); `#/docs` documentation viewer (renders `public/docs/*.md` via marked).
- **State:** React state (`cases[]`, `selectedId`), persisted to `localStorage` (`onboardingRunner.v1`) by an effect on every mutation. Selection is derived so the detail view always matches a valid case.
- **Build:** `npm install && npm run build` → `dist/` (committed in this repo so the portfolio's static deployment serves the built app with no server build step).

## Data model

```json
{ "id": "c7-…", "name": "Ana Lim", "role": "Accounting Staff", "manager": "J. Dela Cruz",
  "startDate": "2026-12-07",
  "tasks": [ { "id": "t3-…", "phase": "Paperwork", "title": "Collect signed contract & NDA",
               "owner": "HR", "due": "2026-12-04", "done": true } ] }
```

IDs are `prefix + counter + timestamp` (`nextId`) — unique within a browser profile, stable across renders.

## Template engine

`TEMPLATE` defines 11 tasks in 4 phases (Paperwork ×3, Access & equipment ×3, Payroll enrollment ×2, First week ×3) with an owner and a **day offset relative to the start date** (contract at −3 days through the 30-day check-in follow-up at +5). `makeTasks(startDate)` materialises concrete due dates via `addDays`. Custom tasks added later use phase `Custom` and a user-chosen due date, defaulting to the start date.

## Rules

- **Progress:** `done / total` per case, shown in the rail (with avatar initials) and the detail header (tag + bar).
- **Overdue:** `!done && due < today` — computed at render time against the real current date, so flags appear/disappear correctly as days pass. Overdue count surfaces in both the case rail and detail meta line.
- **Persistence:** every mutation (add/toggle/delete case or task) calls `save()`; reload restores exactly.

## Exports

Per-case CSV (`onboarding-{name}.csv`): employee, role, manager, start date, task, phase, owner, due ISO date, status. Generated via `Blob` object URL.

## Accessibility & responsiveness

Checkbox inputs carry per-task `aria-label`s; status changes re-render but focus is preserved on the rail/detail headings; layout collapses from two columns (rail + detail) to one under 900px. Dates display localised (`en-PH`, e.g. “Dec 7, 2026”) while storage/export stay ISO.

## Verification

Exercised with Playwright (Chromium) against the production build served over HTTP: landing renders, CTA routes to the app, and the core user journeys pass end-to-end (see the repository history / portfolio verification notes). Zero page errors; mobile-width overflow checks pass.

## Limitations & extension points

- Single-user browser storage; no notifications actually sent (overdue is visual only). Natural extensions: n8n/webhook reminders when a task crosses its due date, per-owner workload views, certificate/attachment uploads per task, and a server-backed shared HR workspace.
