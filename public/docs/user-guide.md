# Onboarding Runner — User Guide (non-technical)

## What this is

This tool keeps track of everything that has to happen before a new employee's first day — and during their first week. Instead of onboarding living in one person's memory and a chat thread, every hire gets a checklist with owners and due dates, and anything overdue is flagged automatically.

**Who it's for:** HR staff, team leads, and small-business owners who onboard people regularly.

## The sample hires

Open [`../dist/index.html`](../dist/index.html) and you'll see three fictional hires already loaded. Ana Lim is mid-onboarding: several tasks are done, several are overdue (look for the red **Overdue** tags). Mark Tan starts in a few days; Liza Ramos is nearly finished. Feel free to tick, add and delete things — **Reset sample** restores these three.

## Adding a new hire

1. Fill in **Full name, Role, Manager, Start date** on the left.
2. Click **Start onboarding**. It instantly builds the standard 11-task checklist:
   - **Paperwork** — contract & NDA, government IDs (SSS, PhilHealth, Pag-IBIG, TIN), filing
   - **Access & equipment** — email/SSO accounts, laptop, gate pass/ID
   - **Payroll enrollment** — payroll system + bank details, attendance policy
   - **First week** — buddy assignment, day-one tour, 30-day check-in
3. Each task already has an owner (HR, IT, Finance, Manager) and a due date worked out from the start date.

## Working a case

- Click a hire in the left list to open their checklist. The coloured circle shows their initials; the percentage is completion progress.
- **Tick the checkbox** when a task is done. Progress updates everywhere immediately.
- Tasks past their due date and still unticked show an **Overdue** tag — that's your morning to-do list.
- The ✕ button removes a task you no longer need (e.g. “laptop not required for this role”).
- **Add a task** at the bottom of the checklist for role-specific steps — title, owner, due date.

## Handing work over

**Download this case (CSV)** exports the hire's full checklist: task, phase, owner, due date and status. Handy for a manager update or an audit trail. Dates in the export are in `YYYY-MM-DD` format, which spreadsheets sort correctly.

## Good to know

- **Where is the data?** Only in this browser, on this device. Nothing is uploaded or shared. Export CSVs if you need a copy elsewhere.
- **“Remove this case”** deletes the hire and their checklist permanently — export first if you might need it.
- **Dates:** due dates are generated from the start date, so a hire starting Monday gets paperwork due the week before, not after they've arrived.
- **Overdue means overdue:** a task due today is not yet flagged; it flags the morning after its due date while still unticked.

## FAQ

**I ticked a task by accident — can I untick it?**
Yes. Clicking the checkbox again unticks it, and progress adjusts immediately.

**A task shows overdue but we finished it offline.**
Tick it off — the flag clears instantly. If the due date itself was wrong, delete the task and re-add it with the correct date.

**Can two HR staff share this?**
Not in this demo version — each browser keeps its own cases. For a team, export the case CSVs and share those, or ask for the shared-workspace version.
