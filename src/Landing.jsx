import { ArrowRight, ClipboardList, Clock3, Download, Lock, RefreshCw, UserPlus, Users } from 'lucide-react';
import { Button } from './components/ui/button.jsx';
import BackFab from './components/BackFab.jsx';

function go() { window.location.hash = '#/app'; }

export default function Landing() {
  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-40 border-b border-line bg-[#f7f4fc]/92 backdrop-blur" aria-label="Product">
        <div className="mx-auto flex w-full max-w-[1180px] items-center gap-6 px-[var(--gutter)] py-3.5">
          <a href="#/" className="inline-flex items-center gap-2.5 font-display text-[1.08rem] font-extrabold tracking-tight text-[#3d2470]">
            <span className="grid size-[34px] place-items-center rounded-lg bg-brand text-white" aria-hidden="true"><Users className="size-[19px]" /></span>Onboarding Runner
          </a>
          <div className="ml-auto hidden items-center gap-6 text-sm font-semibold text-muted sm:flex">
            <a className="hover:text-[#3d2470]" href="#/docs">Docs</a><a className="hover:text-[#3d2470]" href="#features">Features</a>
            <a className="hover:text-[#3d2470]" href="#how">How it works</a>
            <a className="hover:text-[#3d2470]" href="#problems">The problem</a>
          </div>
          <Button className="ml-auto sm:ml-0" onClick={go}>Start onboarding</Button>
        </div>
      </nav>

      <header className="mx-auto w-full max-w-[1180px] px-[var(--gutter)] pb-2.5 pt-16 text-center">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand">Onboarding, handled</p>
        <h1 className="mx-auto mt-4 max-w-[20ch] font-display text-[clamp(2.1rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-tight text-[#3d2470]">
          Day-one ready, <span className="text-brand">every single hire.</span>
        </h1>
        <p className="mx-auto mt-[18px] max-w-[56ch] text-muted">Turn a start date into a complete onboarding checklist — paperwork, accounts, equipment, payroll — each task owned and dated, overdue items flagged before they surprise you.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={go}>Add a sample hire</Button>
          <a href="#how" className="inline-flex h-12 items-center rounded-[10px] border border-[#cfc2ee] px-6 text-[15px] font-bold text-[#3d2470] hover:bg-white">See how it works</a>
        </div>
        <dl className="mt-9 flex flex-wrap justify-center gap-x-9 gap-y-3" aria-label="Sample onboarding at a glance">
          <div><dd className="font-display text-xl font-extrabold text-[#3d2470]">3 hires</dd><dd className="text-xs font-semibold text-muted">loaded in the sample</dd></div>
          <div><dd className="font-display text-xl font-extrabold text-[#3d2470]">11 tasks</dd><dd className="text-xs font-semibold text-muted">auto-generated per hire</dd></div>
          <div><dd className="font-display text-xl font-extrabold text-[#3d2470]">4 phases</dd><dd className="text-xs font-semibold text-muted">paperwork to first week</dd></div>
          <div><dd className="font-display text-xl font-extrabold text-[#3d2470]">0 sign-ups</dd><dd className="text-xs font-semibold text-muted">cases stay in your browser</dd></div>
        </dl>

        <div className="mt-11 overflow-hidden rounded-[18px] border border-line bg-white text-left shadow-[0_28px_64px_rgba(61,36,112,.16)]">
          <div className="flex items-center gap-1.5 border-b border-line bg-[#efe9fa] px-4 py-2.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#e4572e]" /><span className="size-2.5 rounded-full bg-[#e8b93e]" /><span className="size-2.5 rounded-full bg-[#3aa655]" />
            <span className="ml-2.5 rounded-md border border-line bg-white px-3 py-0.5 text-xs font-semibold text-muted">onboarding runner</span>
          </div>
          <img src="assets/onboarding-tool.webp" width="1280" height="800" alt="Onboarding Runner app: new-hire form, case list with progress, and phased task checklist" className="block h-auto w-full" />
        </div>

        <div className="mt-11 grid text-left sm:grid-cols-2 lg:grid-cols-4" aria-label="Onboarding phases">
          {[
            ['Before start', 'Paperwork', 'Contract, NDA and government IDs collected and verified ahead of day one.', '3 tasks'],
            ['Ready by day one', 'Access & equipment', 'Email and SSO accounts created, laptop prepared, gate pass issued.', '3 tasks'],
            ['First days', 'Payroll enrollment', 'Payroll system, bank details and attendance policy sorted while it\'s still simple.', '2 tasks'],
            ['First week', 'First-week welcome', 'Buddy assigned, workspace tour done, 30-day check-in scheduled.', '3 tasks'],
          ].map(([when, h, p, count], i) => (
            <article key={h} className={`border border-line bg-surface p-5 ${i === 0 ? 'rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none' : ''} ${i === 3 ? 'rounded-b-2xl lg:rounded-r-2xl lg:rounded-bl-none' : ''}`}>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">{when}</p>
              <h3 className="mt-2 font-display text-base font-extrabold text-[#3d2470]">{h}</h3>
              <p className="mt-1.5 text-[13.5px] text-muted">{p}</p>
              <span className="mt-3 inline-block rounded-full bg-[#efe9fa] px-3 py-1 text-xs font-extrabold text-[#3d2470]">{count}</span>
            </article>
          ))}
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1180px] px-[var(--gutter)]">
        <section id="problems" className="scroll-mt-20 pt-[72px]">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-tight text-[#3d2470]">Onboarding shouldn't depend on memory</h2>
          <p className="mt-2.5 max-w-[58ch] text-muted">In most small companies, onboarding lives in one HR person's head — and in a chat thread nobody can find later.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              [<ClipboardList key="i" />, 'The new hire arrives to no laptop', 'Equipment and accounts were “someone\'s job,” so day one is spent watching the new hire wait.'],
              [<RefreshCw key="i" />, 'HR chases the same IDs by chat', 'SSS, PhilHealth, Pag-IBIG, TIN — requested three times, filed once, never verified against a list.'],
              [<Clock3 key="i" />, 'Nobody knows what\'s left', 'Two weeks in, someone asks whether payroll enrollment happened. Nobody can answer without asking around.'],
            ].map(([icon, h, p]) => (
              <article key={h} className="rounded-2xl border border-line bg-surface p-6">
                <span className="mb-3.5 grid size-10 place-items-center rounded-full bg-[#f1eafa] text-brand" aria-hidden="true">{icon}</span>
                <h3 className="font-display text-base font-extrabold text-[#3d2470]">{h}</h3>
                <p className="mt-1.5 text-sm text-muted">{p}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="scroll-mt-20 pt-[72px]">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-tight text-[#3d2470]">From start date to day-one ready</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              ['STEP 01', 'Add the hire', 'Name, role, manager, start date. That\'s the whole form.'],
              ['STEP 02', 'The checklist generates itself', 'Eleven tasks across paperwork, access, payroll and the first week — each with an owner and a due date derived from the start date.'],
              ['STEP 03', 'Tick it off, or get flagged', 'Progress updates per hire. Anything past due without a tick turns into an overdue flag automatically.'],
            ].map(([no, h, p]) => (
              <article key={h} className="rounded-2xl border border-line bg-surface p-6">
                <p className="font-display text-xs font-extrabold tracking-[0.14em] text-brand">{no}</p>
                <h3 className="mt-2 font-display text-base font-extrabold text-[#3d2470]">{h}</h3>
                <p className="mt-1.5 text-sm text-muted">{p}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="features" className="scroll-mt-20 pt-[72px]">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-tight text-[#3d2470]">Everything a checklist should be</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [<ClipboardList key="i" />, 'Auto-generated template', '11 standard tasks with owners (HR, IT, Finance, Manager) and dates relative to the start date.'],
              [<Clock3 key="i" />, 'Overdue flags', 'Unfinished tasks past their due date are marked automatically — visible in the case list at a glance.'],
              [<RefreshCw key="i" />, 'Progress per hire', 'Done/total and percentage on every case, with a progress bar in the detail view.'],
              [<UserPlus key="i" />, 'Custom tasks', 'Add role-specific steps to any case with an owner and due date, on top of the template.'],
              [<Download key="i" />, 'Export a case', 'Download any hire\'s full checklist as CSV — handy for audits and manager updates.'],
              [<Lock key="i" />, 'Private by design', 'Cases save only in your browser. No account, no server — employee data never leaves the device.'],
            ].map(([icon, h, p]) => (
              <article key={h} className="flex gap-3.5 rounded-2xl border border-line bg-surface p-5">
                <span className="grid size-[38px] flex-none place-items-center rounded-full bg-[#f1eafa] text-brand" aria-hidden="true">{icon}</span>
                <div><h3 className="text-[0.98rem] font-extrabold text-[#3d2470]">{h}</h3><p className="mt-1 text-[13.5px] text-muted">{p}</p></div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-[72px] grid items-center gap-6 rounded-3xl bg-[#3d2470] p-[clamp(28px,5vw,52px)] text-[#e6defc] lg:grid-cols-[1.4fr_auto]">
          <div>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold tracking-tight text-white">Run your next hire through it</h2>
            <p className="mt-2 max-w-[48ch] text-[#bfa9ec]">Three sample hires are loaded — one mid-flight with overdue tasks flagged. Add your own in under a minute.</p>
          </div>
          <Button size="lg" variant="white" onClick={go}>Add a sample hire <ArrowRight aria-hidden="true" /></Button>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line pb-14 pt-11 text-[13px] text-muted">
          <span>Onboarding Runner — demo build, fictional sample hires, stored locally.</span>
        </footer>
      </main>
      <BackFab />
    </div>
  );
}
