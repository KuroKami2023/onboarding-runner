import { useEffect, useMemo, useState } from 'react';
import { Download, Trash2, Users } from 'lucide-react';
import { Button } from './components/ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card.jsx';
import { Badge } from './components/ui/badge.jsx';
import BackFab from './components/BackFab.jsx';

const KEY = 'onboardingRunner.v1';
let uid = 0;
function nextId(p) { uid += 1; return `${p}${uid}-${Date.now().toString(36)}`; }
function pad(n) { return String(n).padStart(2, '0'); }
function iso(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function addDays(isoStr, days) { const d = new Date(`${isoStr}T00:00:00`); d.setDate(d.getDate() + days); return iso(d); }
function today() { return iso(new Date()); }
function fmtD(s) {
  const d = new Date(`${s}T00:00:00`);
  return Number.isNaN(d) ? s : d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
}
function hueFor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return `hsl(${h} 52% 40%)`;
}
function initials(name) {
  return (String(name || '?').trim().split(/\s+/).map((w) => w.charAt(0)).join('').slice(0, 2).toUpperCase() || '?');
}
function downloadCSV(name, rows) {
  const csv = rows.map((r) => r.map((c) => {
    const v = String(c == null ? '' : c);
    return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
  }).join(',')).join('\r\n');
  const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

const TEMPLATE = [
  { phase: 'Paperwork', title: 'Collect signed contract & NDA', owner: 'HR', offset: -3 },
  { phase: 'Paperwork', title: 'Collect government IDs (SSS, PhilHealth, Pag-IBIG, TIN)', owner: 'HR', offset: -2 },
  { phase: 'Paperwork', title: 'Verify IDs and file 201 records', owner: 'HR', offset: 1 },
  { phase: 'Access & equipment', title: 'Create email + SSO accounts', owner: 'IT', offset: -1 },
  { phase: 'Access & equipment', title: 'Prepare laptop and peripherals', owner: 'IT', offset: 0 },
  { phase: 'Access & equipment', title: 'Issue gate pass / company ID', owner: 'HR', offset: 0 },
  { phase: 'Payroll enrollment', title: 'Enroll in payroll system + bank details', owner: 'Finance', offset: 1 },
  { phase: 'Payroll enrollment', title: 'Explain attendance & overtime policy', owner: 'HR', offset: 2 },
  { phase: 'First week', title: 'Buddy assignment + team introductions', owner: 'Manager', offset: 0 },
  { phase: 'First week', title: 'Day-1 schedule and workspace tour', owner: 'Manager', offset: 0 },
  { phase: 'First week', title: '30-day check-in scheduled', owner: 'Manager', offset: 5 },
];
function makeTasks(startDate) {
  return TEMPLATE.map((t) => ({ id: nextId('t'), phase: t.phase, title: t.title, owner: t.owner, due: addDays(startDate, t.offset), done: false }));
}
function makeCase(name, role, manager, startDate, doneTitles = []) {
  const tasks = makeTasks(startDate);
  doneTitles.forEach((title) => tasks.forEach((t) => { if (t.title === title) t.done = true; }));
  return { id: nextId('c'), name, role, manager: manager || '—', startDate, tasks };
}
function sample() {
  const now = today();
  return [
    makeCase('Ana Lim', 'Accounting Staff', 'J. Dela Cruz', addDays(now, -4),
      ['Collect signed contract & NDA', 'Collect government IDs (SSS, PhilHealth, Pag-IBIG, TIN)', 'Create email + SSO accounts', 'Prepare laptop and peripherals']),
    makeCase('Mark Tan', 'Warehouse Associate', 'R. Villanueva', addDays(now, 2), []),
    makeCase('Liza Ramos', 'Customer Support', 'M. Aquino', addDays(now, -11),
      ['Collect signed contract & NDA', 'Collect government IDs (SSS, PhilHealth, Pag-IBIG, TIN)', 'Verify IDs and file 201 records', 'Create email + SSO accounts', 'Prepare laptop and peripherals', 'Issue gate pass / company ID', 'Enroll in payroll system + bank details', 'Explain attendance & overtime policy', 'Buddy assignment + team introductions', 'Day-1 schedule and workspace tour']),
  ];
}
function loadInitial() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const arr = JSON.parse(raw); if (Array.isArray(arr) && arr.length) return arr; }
  } catch { /* fall through */ }
  return null;
}

export default function Tool() {
  const [cases, setCases] = useState(() => loadInitial() || sample());
  const [selectedId, setSelectedId] = useState(null);
  const [formMsg, setFormMsg] = useState('');
  const [detailMsg, setDetailMsg] = useState('');

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(cases)); } catch { /* ignore */ } }, [cases]);
  useEffect(() => { if (!selectedId && cases.length) setSelectedId(cases[0].id); }, [cases, selectedId]);

  const selected = cases.find((c) => c.id === selectedId) || null;
  const todayStr = today();

  const progressOf = (c) => {
    const done = c.tasks.filter((t) => t.done).length;
    return { done, total: c.tasks.length, pct: c.tasks.length ? Math.round((done / c.tasks.length) * 100) : 0 };
  };
  const overdueOf = (c) => c.tasks.filter((t) => !t.done && t.due < todayStr).length;

  const phases = useMemo(() => {
    if (!selected) return [];
    const out = [];
    selected.tasks.forEach((t) => { if (!out.includes(t.phase)) out.push(t.phase); });
    return out;
  }, [selected]);

  function updateCase(id, fn) {
    setCases((prev) => prev.map((c) => (c.id === id ? fn(c) : c)));
  }

  function onAdd(ev) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const name = String(fd.get('name') || '').trim();
    const role = String(fd.get('role') || '').trim();
    const manager = String(fd.get('manager') || '').trim();
    const start = String(fd.get('start') || '');
    if (!name || !role || !start) { setFormMsg('Missing details. Name, role and a start date are required.'); return; }
    const c = makeCase(name, role, manager, start, []);
    setCases((prev) => [c, ...prev]);
    setSelectedId(c.id);
    setFormMsg(`Onboarding started for ${name}. ${c.tasks.length} template tasks generated from ${fmtD(start)}.`);
    ev.currentTarget.reset();
    const si = document.getElementById('f-start');
    if (si) si.value = addDays(today(), 3);
  }

  function onAddTask(ev) {
    ev.preventDefault();
    if (!selected) { setDetailMsg('Select a case first.'); return; }
    const fd = new FormData(ev.currentTarget);
    const title = String(fd.get('ttitle') || '').trim();
    if (!title) { setDetailMsg('Give the task a title.'); return; }
    const task = {
      id: nextId('t'), phase: 'Custom', title,
      owner: String(fd.get('towner') || '').trim() || 'Unassigned',
      due: String(fd.get('tdue') || '') || selected.startDate,
      done: false,
    };
    updateCase(selected.id, (c) => ({ ...c, tasks: [...c.tasks, task] }));
    setDetailMsg(`Task added to ${selected.name}.`);
    ev.currentTarget.reset();
  }

  const selProgress = selected ? progressOf(selected) : { pct: 0 };
  const selOverdue = selected ? overdueOf(selected) : 0;

  const inputCls = 'rounded-lg border border-line bg-surface px-3 py-2.5 text-[15px] text-ink w-full';
  const labelCls = 'grid gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted';

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between gap-4 border-b border-line bg-surface px-[var(--gutter)] py-3.5">
        <span className="inline-flex items-center gap-2.5 font-display text-[1.05rem] font-extrabold tracking-tight">
          <span className="grid size-9 place-items-center rounded-lg bg-brand text-white" aria-hidden="true"><Users className="size-5" /></span>
          Onboarding Runner
        </span>
        <span className="app-tag text-[13px] font-bold text-muted">Live demo · Saved in your browser</span>
      </header>

      <main className="mx-auto w-full max-w-[1220px] px-[var(--gutter)] pb-16">
        <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand">Software &amp; Automation · HR Ops</p>
        <h1 className="mt-2 font-display text-[clamp(1.55rem,3vw,2.15rem)] font-extrabold leading-[1.08] tracking-tight">Onboarding Runner</h1>
        <p className="mt-2.5 max-w-[64ch] text-muted">New-hire onboarding, run like a checklist that manages itself: paperwork, accounts, equipment and first-week tasks — each with an owner and a due date, overdue items flagged before day one surprises anyone.</p>

        <div className="mt-7 grid items-start gap-5 lg:grid-cols-[356px_minmax(0,1fr)]" id="tool">
          <aside className="grid gap-5">
            <Card>
              <CardHeader>
                <CardTitle>New hire</CardTitle>
                <p className="text-[13.5px] text-muted">The full checklist template is generated automatically from the start date.</p>
              </CardHeader>
              <CardContent>
                <form id="add-form" onSubmit={onAdd} className="grid gap-3">
                  <label className={labelCls} htmlFor="f-name">Full name
                    <input id="f-name" name="name" required placeholder="e.g. Ana Lim" className={inputCls} />
                  </label>
                  <label className={labelCls} htmlFor="f-role">Role
                    <input id="f-role" name="role" required placeholder="e.g. Accounting Staff" className={inputCls} />
                  </label>
                  <label className={labelCls} htmlFor="f-manager">Manager
                    <input id="f-manager" name="manager" placeholder="e.g. J. Dela Cruz" className={inputCls} />
                  </label>
                  <label className={labelCls} htmlFor="f-start">Start date
                    <input id="f-start" name="start" type="date" required defaultValue={addDays(today(), 3)} className={inputCls} />
                  </label>
                  <div className="mt-1 flex flex-wrap gap-2.5">
                    <Button type="submit">Start onboarding</Button>
                    <Button type="button" variant="outline" onClick={() => { const s = sample(); setCases(s); setSelectedId(s[0] ? s[0].id : null); setFormMsg('Sample cases restored.'); }}>Reset sample</Button>
                  </div>
                  {formMsg && <p className="text-sm font-semibold text-muted" role="status" aria-live="polite">{formMsg}</p>}
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>In progress</CardTitle></CardHeader>
              <CardContent>
                <div id="case-list">
                  {cases.length ? cases.map((c) => {
                    const p = progressOf(c); const od = overdueOf(c);
                    return (
                      <button key={c.id} type="button" data-case={c.id} onClick={() => setSelectedId(c.id)}
                        className={`mt-3 flex w-full items-start gap-3 rounded-xl border bg-surface p-4 text-left transition hover:border-muted ${c.id === selectedId ? 'border-brand shadow-[inset_3px_0_0_var(--color-brand)]' : 'border-line'}`}>
                        <span className="grid size-9 flex-none place-items-center rounded-full text-[13px] font-extrabold text-white" style={{ background: hueFor(c.name) }} aria-hidden="true">{initials(c.name)}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-base font-extrabold tracking-tight">{c.name}</span>
                          <span className="mt-0.5 block text-[13px] text-muted">{c.role} · starts {fmtD(c.startDate)}</span>
                          <span className="mt-2.5 block h-2 overflow-hidden rounded-full bg-thead"><i className="block h-full rounded-full bg-brand transition-all" style={{ width: `${p.pct}%` }} /></span>
                          <span className="mt-1.5 block text-xs font-extrabold text-brand">
                            {p.pct}% · {p.done}/{p.total} done{od ? <span className="text-brand"> · {od} overdue</span> : ''}
                          </span>
                        </span>
                      </button>
                    );
                  }) : <p className="py-6 text-center text-muted">No onboarding cases yet. Add a hire above.</p>}
                </div>
              </CardContent>
            </Card>
          </aside>

          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3.5">
                <div>
                  <h2 id="detail-name" className="font-display text-[1.35rem] font-extrabold tracking-tight">{selected ? selected.name : 'Select a case'}</h2>
                  <p className="mt-1 text-[13.5px] text-muted">
                    {selected
                      ? `${selected.role} · Manager: ${selected.manager} · Start: ${fmtD(selected.startDate)}${selOverdue ? ` · ${selOverdue} task(s) overdue` : ''}`
                      : 'Pick a new hire on the left to see their checklist.'}
                  </p>
                </div>
                <Badge tone={selected && selProgress.pct === 100 ? 'solid' : selOverdue ? 'hot' : 'neutral'}>{selProgress.pct}% done</Badge>
              </div>
              <div className="mt-3.5 h-2.5 overflow-hidden rounded-full bg-thead" aria-hidden="true">
                <i className="block h-full rounded-full bg-brand transition-all" style={{ width: `${selProgress.pct}%` }} />
              </div>

              <div id="task-groups">
                {selected ? phases.map((ph) => (
                  <div key={ph} className="mt-5">
                    <h3 className="font-display text-[0.85rem] font-extrabold uppercase tracking-wider text-brand">{ph}</h3>
                    {selected.tasks.filter((t) => t.phase === ph).map((t) => {
                      const isOd = !t.done && t.due < todayStr;
                      return (
                        <div key={t.id} className={`mt-2.5 flex items-start gap-3 rounded-[10px] border border-line bg-surface px-3.5 py-3 ${t.done ? 'opacity-60' : ''}`}>
                          <input type="checkbox" checked={t.done} aria-label={`Mark done: ${t.title}`}
                            onChange={(e) => updateCase(selected.id, (c) => ({ ...c, tasks: c.tasks.map((x) => (x.id === t.id ? { ...x, done: e.target.checked } : x)) }))}
                            className="mt-0.5 size-5 flex-none cursor-pointer accent-brand" />
                          <div className="min-w-0 flex-1">
                            <div className={`font-bold ${t.done ? 'line-through' : ''}`}>{t.title}</div>
                            <div className="mt-0.5 text-[13px] text-muted">
                              {t.owner} · due {fmtD(t.due)}
                              {isOd && <>{' '}<Badge tone="hot">Overdue</Badge></>}
                              {t.done && <>{' '}<Badge tone="solid">Done</Badge></>}
                            </div>
                          </div>
                          <button type="button" aria-label={`Delete task ${t.title}`}
                            onClick={() => updateCase(selected.id, (c) => ({ ...c, tasks: c.tasks.filter((x) => x.id !== t.id) }))}
                            className="flex-none rounded-lg p-1.5 text-muted hover:text-brand">
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )) : <p className="py-7 text-center text-muted">No case selected.</p>}
              </div>

              <form id="task-form" onSubmit={onAddTask} className="mt-6 border-t border-line pt-5">
                <h2 className="font-display text-base font-extrabold">Add a task to this case</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
                  <label className={labelCls} htmlFor="t-title">Task
                    <input id="t-title" name="ttitle" placeholder="e.g. Issue company ID" className={inputCls} />
                  </label>
                  <label className={labelCls} htmlFor="t-owner">Owner
                    <input id="t-owner" name="towner" placeholder="HR / IT / Manager" className={inputCls} />
                  </label>
                  <label className={labelCls} htmlFor="t-due">Due
                    <input id="t-due" name="tdue" type="date" className={inputCls} />
                  </label>
                </div>
                <div className="mt-3.5"><Button type="submit" variant="outline" size="sm">Add task</Button></div>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
                <Button variant="outline" size="sm" disabled={!selected}
                  onClick={() => selected && downloadCSV(`onboarding-${selected.name.replace(/\s+/g, '-').toLowerCase()}.csv`,
                    [['employee', 'role', 'manager', 'start_date', 'task', 'phase', 'owner', 'due', 'status']]
                      .concat(selected.tasks.map((t) => [selected.name, selected.role, selected.manager, selected.startDate, t.title, t.phase, t.owner, t.due, t.done ? 'done' : 'pending'])))}
                ><Download aria-hidden="true" /> Download this case (CSV)</Button>
                <Button variant="outline" size="sm" disabled={!selected}
                  onClick={() => { if (!selected) return; const rest = cases.filter((x) => x.id !== selected.id); setCases(rest); setSelectedId(rest.length ? rest[0].id : null); setDetailMsg('Case removed.'); }}>
                  Remove this case
                </Button>
                {detailMsg && <span className="text-sm font-semibold text-muted" role="status" aria-live="polite">{detailMsg}</span>}
              </div>
            </CardContent>
          </Card>
        </div>

        <footer className="mt-12 border-t border-line pt-8 pb-12 text-[13px] text-muted">
          <p>Sample hires are fictional. Cases are stored only in this browser (localStorage). Template steps mirror common SME onboarding: documents → access &amp; equipment → payroll enrollment → first-week schedule. Built by Gerome Blanco · Software &amp; Automation Engineer.</p>
        </footer>
      </main>
      <BackFab />
    </div>
  );
}
