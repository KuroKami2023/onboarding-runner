# HireFlow (Onboarding Runner) — Technical Documentation

## Purpose

A single-file, browser-local onboarding case manager. Entering a hire (name, role, manager, start date) generates a standard 11-task checklist with owners and due dates derived from the start date; HR ticks tasks off and overdue unfinished work is flagged automatically. It models the UiPath onboarding automations from the author's professional experience, reduced to a self-contained demo.

## Architecture

- **Form factor:** one static HTML file (`index.html`), vanilla HTML/CSS/JavaScript, no backend, no network calls.
- **State:** `cases[]` in memory, persisted to `localStorage` under `onboardingRunner.v1`. Seed-on-first-load with three fictional hires whose start dates are relative to today (so overdue states are always demonstrable).
- **Rendering:** case rail + detail panel re-rendered on every mutation (`renderCases()` / `renderDetail()`). Selection state (`selectedId`) is preserved across re-renders.
- **Styling:** violet HR theme via CSS variables; avatar chips in the case rail use deterministic hues from the hire's name.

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

Playwright end-to-end: sample seed (3 cases), add hire via form (11 template tasks generated, case selected), progress advances on check (36% → 45% in test), custom task insertion, case CSV export content, persistence across reload — plus syntax, HTTP-serving, and mobile-overflow checks. Zero page errors.

## Limitations & extension points

- Single-user browser storage; no notifications actually sent (overdue is visual only). Natural extensions: n8n/webhook reminders when a task crosses its due date, per-owner workload views, certificate/attachment uploads per task, and a server-backed shared HR workspace.
