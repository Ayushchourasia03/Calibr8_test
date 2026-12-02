import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import {
  ArrowRight, BarChart3, BookOpen, CalendarCheck, Check, Clock, Copy, Eye, Flame, Lightbulb, List as ListIcon, Maximize, NotebookPen, Play, Plus, Route, ShieldCheck, User,
} from 'lucide-react';
import { LANGUAGES } from '@/config';
import { Button, DiffTag, Icon, Tag } from '@/components/ui';
import { cn } from '@/lib/utils';
import { LandingBackground } from './LandingBackground';

const TICKER = [['Grid3x3', 'Arrays'], ['Type', 'Strings'], ['Hash', 'Hashing'], ['Layers', 'Sliding window'], ['RefreshCw', 'Recursion'], ['Table2', 'Dynamic programming'], ['Network', 'Trees'], ['Share2', 'Graphs'], ['Database', 'SQL'], ['Puzzle', 'Aptitude'], ['Box', 'OOPs'], ['Cpu', 'Operating systems'], ['Globe', 'Networks'], ['BookOpen', 'Verbal']];

const PROBLEMS = [
  ['Longest Calm Window', 'Sliding window', 'Monotonic deque', 'medium', true],
  ['Twin Ledger Sum', 'Hashing', 'Two-pass map', 'easy', true],
  ['Coin Path Grid', 'Dynamic programming', '2D DP', 'medium', false],
  ['Fewest Bridges', 'Graphs', 'Multi-source BFS', 'hard', false],
  ['Median Stream', 'Heaps', 'Two heaps', 'hard', false],
  ['Bracket Relay', 'Stacks', 'Matching stack', 'easy', true],
];

/* ---------- Layout helpers ---------- */

function Section({ id, title, lead, aside, children, className }) {
  return (
    <section id={id} aria-labelledby={id && `${id}-t`} className={cn('mx-auto max-w-[1200px] px-6 py-24 max-md:px-5 max-md:py-16', className)}>
      {title && (
        <header className="mb-12 grid items-end gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <h2 id={id && `${id}-t`} className="m-0 max-w-[560px] text-[clamp(32px,3.6vw,46px)] leading-[1.05] font-medium tracking-[-0.045em]">{title}</h2>
          <div className="md:justify-self-end">{aside ?? (lead && <p className="m-0 max-w-[460px] text-[15.5px] leading-relaxed text-muted">{lead}</p>)}</div>
        </header>
      )}
      {children}
    </section>
  );
}

function WindowFrame({ url, children, className }) {
  return (
    <div className={cn('overflow-hidden rounded-[18px] border border-line-strong bg-card shadow-pop', className)}>
      <div className="flex h-10 items-center gap-3 border-b border-line bg-card-2 px-4">
        <span className="flex gap-1.5" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-fill-2" />)}</span>
        <span className="rounded-md border border-line bg-bg px-2.5 py-0.5 font-mono text-[11.5px] text-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

/* ---------- Hero product preview (decorative) ---------- */

function AppPreview() {
  const nav = [[CalendarCheck, 'Today', true], [ListIcon, 'Problems'], [BookOpen, 'Library'], [Route, 'Tracks'], [BarChart3, 'Rankings'], [User, 'Profile']];
  return (
    <WindowFrame url="calibr8.app/today">
      <div className="grid grid-cols-[200px_minmax(0,1fr)_250px] gap-4 bg-bg p-4 text-left max-xl:grid-cols-[180px_minmax(0,1fr)] max-lg:grid-cols-1">
        <div className="flex flex-col gap-1 rounded-[14px] border border-line bg-card p-3 max-lg:hidden">
          <div className="mb-1.5 px-2 text-[12px] font-medium">Practice</div>
          {nav.map(([I, l, on]) => (
            <div key={l} className={cn('flex h-8 items-center gap-2.5 rounded-[9px] px-2.5 text-[12.5px] font-medium', on ? 'bg-fg text-bg' : 'text-muted')}>
              <I size={14} />{l}
            </div>
          ))}
          <div className="mt-auto rounded-[11px] border border-line bg-card-2 p-2.5">
            <div className="text-[11px] text-muted">Streak</div>
            <div className="flex items-center gap-1.5 text-lg font-medium tracking-[-0.04em]"><Flame size={14} className="text-[#ff8a3d]" />12 days</div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="rounded-[14px] border border-line bg-card bg-[image:var(--grad-soft)] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11.5px] text-muted">Daily question · Tue 1 Dec</span>
              <Tag tone="accent">~70% success for you</Tag>
            </div>
            <div className="mt-3 text-[26px] leading-tight font-medium tracking-[-0.045em]">Longest Calm Window</div>
            <div className="mt-2 flex items-center gap-3 text-[12.5px] text-muted">Sliding window <DiffTag difficulty="medium" /></div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {[['Fixed window', 1], ['Variable window', 1], ['Monotonic deque', 2], ['Strings', 0]].map(([n, st]) => (
                <span key={n} className={cn('inline-flex items-center gap-1 rounded-pill border px-2.5 py-0.5 text-[11.5px] font-medium', st === 1 && 'border-line text-muted', st === 2 && 'border-fg bg-fg text-bg', st === 0 && 'border-dashed border-line-strong text-subtle')}>
                  {st === 1 && <Check size={11} className="text-success" />}{n}
                </span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[14px] border border-line bg-card">
            <div className="grid grid-cols-[24px_minmax(0,1fr)_120px_80px] items-center gap-3 border-b border-line px-4 py-2.5 text-[11.5px] text-subtle max-sm:grid-cols-[24px_minmax(0,1fr)_80px]">
              <span /><span>Problem</span><span className="max-sm:hidden">Pattern</span><span>Difficulty</span>
            </div>
            {PROBLEMS.slice(0, 4).map(([t, topic, pat, d, done]) => (
              <div key={t} className="grid grid-cols-[24px_minmax(0,1fr)_120px_80px] items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0 max-sm:grid-cols-[24px_minmax(0,1fr)_80px]">
                <span className={cn('grid size-4 place-items-center rounded-full border', done ? 'border-accent bg-accent text-white' : 'border-line-strong')}>{done && <Check size={10} strokeWidth={3} />}</span>
                <span className="min-w-0"><b className="block truncate text-[13px] font-medium">{t}</b><span className="text-[11.5px] text-muted">{topic}</span></span>
                <span className="truncate rounded-[6px] bg-fill-2 px-2 py-0.5 text-[11px] text-muted max-sm:hidden">{pat}</span>
                <DiffTag difficulty={d} className="text-[12px]" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 max-xl:hidden">
          <div className="rounded-[14px] border border-line bg-card p-4">
            <div className="text-[12.5px] font-medium">Rating</div>
            <div className="mt-2 flex items-baseline gap-4">
              <span><b className="block text-[30px] leading-none font-medium tracking-[-0.05em]">1,184</b><span className="text-[11px] text-muted">Spark tier</span></span>
              <span><b className="block text-[22px] leading-none font-medium tracking-[-0.05em]">71%</b><span className="text-[11px] text-muted">success</span></span>
            </div>
            <svg viewBox="0 0 200 50" className="mt-3 h-12 w-full" aria-hidden="true">
              <polyline points="0,30 20,36 40,44 60,40 80,38 100,39 120,33 140,30 160,26 180,24 200,20" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          </div>
          <div className="rounded-[14px] border border-accent/30 bg-accent/10 p-4">
            <div className="text-[12.5px] font-medium">Strict mode</div>
            <div className="mt-1.5 text-[26px] leading-none font-medium tracking-[-0.05em]">1.5× points</div>
            <div className="mt-3 inline-flex h-7 items-center rounded-pill bg-fg px-3 text-[11.5px] font-medium text-bg">Start strict solve</div>
          </div>
          <div className="rounded-[14px] border border-line bg-card p-4">
            <div className="mb-2 text-[12.5px] font-medium">Weak spots</div>
            {[['Dynamic programming', 880], ['Recursion', 930], ['Trees', 1050]].map(([n, r]) => (
              <div key={n} className="flex items-center justify-between border-b border-line py-1.5 text-[12px] last:border-b-0">
                <span className="text-muted">{n}</span><span className="font-mono text-[11.5px]">{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

/* ---------- Section mocks ---------- */

function CodeMock() {
  const files = ['solution.py', 'solution.cpp', 'Solution.java', 'solution.js'];
  const [file, setFile] = useState(0);
  const lines = [
    ['kw', 'from '], ['', 'collections '], ['kw', 'import '], ['', 'deque'], null,
    ['kw', 'def '], ['fn', 'longest_calm'], ['', '(readings, k):'], null,
    ['', '    lo, hi, left, best = deque(), deque(), 0, 0'], null,
    ['kw', '    for '], ['', 'right, x '], ['kw', 'in '], ['fn', 'enumerate'], ['', '(readings):'], null,
    ['', '        push(lo, hi, right, x)'], null,
    ['kw', '        while '], ['', 'readings[hi[0]] - readings[lo[0]] > k:'], null,
    ['', '            left = shrink(lo, hi, left)'], null,
    ['', '        best = '], ['fn', 'max'], ['', '(best, right - left + 1)'], null,
    ['kw', '    return '], ['', 'best'],
  ];
  const rows = [[]];
  lines.forEach((l) => (l ? rows[rows.length - 1].push(l) : rows.push([])));
  return (
    <div className="grid overflow-hidden rounded-[18px] border border-line-strong bg-card lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div className="min-w-0 border-line lg:border-r">
        <div role="tablist" aria-label="Language" className="flex gap-1 overflow-x-auto border-b border-line px-3 pt-2">
          {files.map((f, i) => (
            <button key={f} type="button" role="tab" aria-selected={file === i} onClick={() => setFile(i)}
              className={cn('-mb-px cursor-pointer border-b-2 px-3 py-2 font-mono text-[12.5px] whitespace-nowrap', file === i ? 'border-fg text-fg' : 'border-transparent text-subtle hover:text-muted')}>
              {f}
            </button>
          ))}
        </div>
        <pre className="code-view m-0 overflow-x-auto bg-transparent py-4" aria-label="Sample solution">
          {rows.map((r, i) => <span key={i} className="ln">{r.map(([t, x], j) => <span key={j} className={t && `tok-${t}`}>{x}</span>)}</span>)}
        </pre>
      </div>
      <div className="flex flex-col">
        <div className="flex h-[46px] items-center justify-between border-b border-line px-4">
          <span className="text-[13px] font-medium">Test tiers</span>
          <span className="inline-flex h-7 items-center gap-1.5 rounded-pill bg-fg px-3 text-[12px] font-medium text-bg"><Play size={11} fill="currentColor" aria-hidden="true" /> Run</span>
        </div>
        <div className="flex flex-col gap-2.5 p-4">
          {[['Tier 1', 'Small inputs · brute force passes', 'n ≤ 100', '7.5'], ['Tier 2', 'Larger inputs · a better idea passes', 'n ≤ 10⁴', '16'], ['Tier 3', 'Tight limits · only optimal passes', 'n ≤ 10⁶', '25']].map(([t, d, n, p]) => (
            <div key={t} className="rounded-[12px] border border-line bg-card-2 p-3.5">
              <div className="flex items-center gap-2 text-[13px] font-medium"><span className="grid size-4 place-items-center rounded-full bg-success text-[#03140a]"><Check size={10} strokeWidth={3.5} aria-hidden="true" /></span>{t}<span className="ml-auto font-mono text-[12px] text-muted">+{p} pts</span></div>
              <div className="mt-1.5 font-mono text-[11.5px] text-muted">{d}<br />{n}</div>
            </div>
          ))}
        </div>
        <div className="mt-auto border-t border-line px-4 py-3 text-[12.5px] text-muted">Improve a Tier 1 solve later. Only the difference is added.</div>
      </div>
    </div>
  );
}

function Faq({ q, children, open: defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="border-b border-line">
      <h3 className="m-0">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-[15.5px] font-medium text-fg">
          {q}
          <span className={cn('grid size-7 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition', open && 'rotate-45')}><Plus size={14} aria-hidden="true" /></span>
        </button>
      </h3>
      {open && <p className="mt-0 mb-5 max-w-[620px] animate-fade text-[14.5px] leading-relaxed text-muted">{children}</p>}
    </div>
  );
}

/* ---------- Page ---------- */

export function LandingPage() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <div className="relative isolate">
      <LandingBackground />
      {/* Hero */}
      <section aria-labelledby="hero-t" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[360px] h-[800px] bg-[radial-gradient(55%_45%_at_50%_45%,color-mix(in_srgb,var(--accent)_30%,transparent),transparent_70%)] opacity-70" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[420px] h-[600px] bg-[radial-gradient(40%_40%_at_30%_50%,color-mix(in_srgb,var(--accent-3)_22%,transparent),transparent_70%),radial-gradient(40%_40%_at_75%_55%,color-mix(in_srgb,var(--accent)_25%,transparent),transparent_70%)] blur-2xl" />
        <div className="relative mx-auto max-w-[1200px] px-6 pt-24 text-center max-md:px-5 max-md:pt-14">
          <a href="#how" className="inline-flex animate-rise items-center gap-2.5 rounded-pill border border-line-strong bg-card/70 py-1 pr-3.5 pl-1 text-[13px] text-fg no-underline glass hover:bg-card-2">
            <span className="rounded-pill bg-fg px-2 py-0.5 text-[11.5px] font-medium text-bg">New</span>
            Strict mode with verified solves <ArrowRight size={13} aria-hidden="true" />
          </a>
          <h1 id="hero-t" className="mx-auto mt-7 mb-6 max-w-[1000px] animate-rise text-[clamp(42px,6.2vw,76px)] leading-[1.02] font-medium tracking-[-0.055em] [animation-delay:.06s]">
            Get better every day,<br /><span className="text-muted">one right question at a time.</span>
          </h1>
          <p className="mx-auto mb-9 max-w-[560px] animate-rise text-[clamp(15.5px,1.4vw,18px)] leading-relaxed text-muted [animation-delay:.12s]">
            Coding, SQL, aptitude, CS fundamentals and verbal in one place. Calibr8 picks each question at exactly your level, so you climb without noticing.
          </p>
          <div className="flex animate-rise flex-wrap items-center justify-center gap-3 [animation-delay:.18s]">
            <Button size="lg" to="/auth">Start practising <ArrowRight size={17} aria-hidden="true" /></Button>
            <a href="#how" className="inline-flex h-11 items-center gap-2 px-4 text-[15px] font-medium text-fg no-underline hover:opacity-80"><Play size={14} fill="currentColor" aria-hidden="true" /> See how it works</a>
          </div>
          <div className="mt-6 flex animate-rise flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-muted [animation-delay:.22s]">
            {['No entry test', `${LANGUAGES.length} languages`, 'Money never buys rank'].map((t) => <span key={t} className="inline-flex items-center gap-1.5"><Check size={14} aria-hidden="true" />{t}</span>)}
          </div>
        </div>
        <div className="relative mx-auto mt-16 max-w-[1240px] animate-rise px-6 pb-10 [animation-delay:.28s] max-md:px-3" aria-hidden="true">
          <div className="rounded-[24px] border border-line bg-card/30 p-2 glass">
            <AppPreview />
          </div>
        </div>
      </section>

      {/* Topic strip */}
      <section aria-label="Topics covered" className="mx-auto max-w-[1200px] px-6 pt-14 pb-6 text-center max-md:px-5">
        <p className="mb-6 text-[13.5px] text-muted">Every topic placement rounds actually test</p>
        <div className="relative border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div aria-hidden="true" className="absolute inset-x-0 -top-px h-px bg-[linear-gradient(90deg,transparent,var(--accent),transparent)] opacity-60" />
          <div className="flex w-max animate-ticker gap-12 text-[15px] font-medium text-fg">
            {[...TICKER, ...TICKER].map(([i, t], k) => <span key={k} className="inline-flex items-center gap-2.5 whitespace-nowrap" aria-hidden={k >= TICKER.length || undefined}><Icon name={i} size={17} className="text-muted" />{t}</span>)}
          </div>
        </div>
      </section>

      {/* How it works: roadmap + problems */}
      <Section id="how" title="From your first array to your final round" lead="Calibr8 measures what you know per topic, then keeps every question hard enough to teach you something and easy enough to solve with real thinking.">
        <div className="grid overflow-hidden rounded-[20px] border border-line bg-card lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
          <ol className="m-0 list-none border-line p-6 lg:border-r">
            {[
              ['Pick a topic and a level', 'Arrays, SQL, Aptitude and more. Easy, Medium or Hard. No entry test.'],
              ['Get your daily question', 'Chosen for about a 70% chance of success. No two students get the same one.'],
              ['Stretch if you want', 'Optional, chained, slightly harder. Failing a stretch never costs you anything.'],
              ['Reveal your tier', 'After 10 to 15 days of calibration you find out where you stand: Seed to Zenith.'],
            ].map(([t, d], i) => (
              <li key={t} className="relative grid grid-cols-[56px_minmax(0,1fr)] gap-2 pb-7 last:pb-0">
                {i < 3 && <span aria-hidden="true" className="absolute top-10 bottom-1 left-[19px] w-px bg-line-strong" />}
                <span className={cn('font-mono text-[28px] leading-none font-medium tracking-[-0.04em]', i === 0 ? 'text-accent-text' : 'text-subtle')}>{String(i + 1).padStart(2, '0')}</span>
                <span><b className="block text-[15.5px] font-medium">{t}</b><span className="text-[13.5px] text-muted">{d}</span></span>
              </li>
            ))}
          </ol>
          <div className="min-w-0">
            <div className="flex items-center gap-5 border-b border-line px-6 pt-5 text-[13.5px]">
              {['Picked for you', 'To do', 'Solved'].map((t, i) => <span key={t} className={cn('-mb-px border-b-2 pb-3', i === 0 ? 'border-accent font-medium text-fg' : 'border-transparent text-muted')}>{t}</span>)}
            </div>
            <ul className="m-0 list-none p-0">
              {PROBLEMS.map(([t, topic, pat, d, done]) => (
                <li key={t} className="grid grid-cols-[28px_minmax(0,1fr)_150px_96px] items-center gap-3 border-b border-line px-6 py-3.5 last:border-b-0 max-sm:grid-cols-[28px_minmax(0,1fr)_86px]">
                  <span className={cn('grid size-[18px] place-items-center rounded-full border', done ? 'border-accent bg-accent text-white' : 'border-line-strong')}>{done && <Check size={11} strokeWidth={3} aria-hidden="true" />}<span className="sr-only">{done ? 'Solved' : 'Not solved'}</span></span>
                  <span className="min-w-0"><b className="block truncate text-[14.5px] font-medium">{t}</b><span className="text-[12.5px] text-muted">{topic}</span></span>
                  <span className="w-fit rounded-[7px] bg-fill-2 px-2 py-0.5 text-[12px] text-muted max-sm:hidden">{pat}</span>
                  <DiffTag difficulty={d} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <Button to="/auth">Get your first question <ArrowRight size={15} aria-hidden="true" /></Button>
          <a href="#scoring" className="text-sm text-muted no-underline hover:text-fg">How scoring works</a>
        </div>
      </Section>

      {/* Scoring: code editor */}
      <Section id="scoring" title="Brute force, better, optimal" lead="Every problem has three tiers of tests. Points depend on the highest tier your code fully passes, judged by real runs, not by guessing from the code.">
        <CodeMock />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[['Concept chains', 'Each idea builds on the last.'], ['Hint ladder', 'Nudge, idea, approach. Each costs a little.'], ['Dry run', 'Watch your own code execute.'], ['Revision queue', 'Back at 3, 7 and 21 days.']].map(([t, d]) => (
            <div key={t} className="border-t border-line-strong pt-4">
              <b className="block text-[15px] font-medium">{t}</b>
              <span className="text-[13.5px] text-muted">{d}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Modes */}
      <Section id="modes" title="Learn in relaxed. Prove it in strict." lead="You choose the mode before the question opens, and it stays locked for that attempt.">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['Relaxed', 'For learning', '1.0×', false, [[Lightbulb, 'Hint ladder: nudge, idea, approach'], [Play, 'Dry run: watch your code execute step by step'], [Eye, 'See the first failing test case'], [NotebookPen, 'Personal notes on every problem']]],
            ['Strict', 'For proof', '1.5×', true, [[Maximize, 'Fullscreen only, no hints, no dry run'], [Copy, 'Paste only from inside the editor itself'], [Clock, 'Leave for more than 15 seconds twice and it locks'], [ShieldCheck, 'Clean solves earn the verified mark']]],
          ].map(([t, s, m, hot, items]) => (
            <div key={t} className={cn('relative flex flex-col overflow-hidden rounded-[20px] border p-7', hot ? 'border-accent/40 bg-[radial-gradient(120%_90%_at_50%_0%,color-mix(in_srgb,var(--accent)_20%,transparent),transparent_65%)] bg-card' : 'border-line bg-card')}>
              <div className="flex items-start justify-between gap-3">
                <div><h3 className="m-0 text-[17px] font-medium">{t}</h3><p className="m-0 text-[13.5px] text-muted">{s}</p></div>
                {hot && <span className="rounded-pill border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-[11.5px] font-medium text-accent-text">Verified</span>}
              </div>
              <div className="mt-6 flex items-baseline gap-2"><span className="text-[52px] leading-none font-medium tracking-[-0.055em]">{m}</span><span className="text-[13.5px] text-muted">points</span></div>
              <ul className="mt-6 mb-0 list-none border-t border-line p-0 pt-5">
                {items.map(([I, x]) => <li key={x} className="flex items-start gap-3 py-1.5 text-[14px] text-muted"><I size={16} className="mt-0.5 shrink-0 text-fg" aria-hidden="true" />{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[13px] text-subtle">Honest note: a browser cannot physically stop tab switching. Calibr8 detects it and reacts, and signals are combined into a fair, reversible risk score.</p>
      </Section>

      {/* Tracks: comparison table */}
      <Section title="A ladder that opens as you grow" lead="From service-company style tests to top-tier style interviews. Each track opens at 70% readiness.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
            <caption className="sr-only">Company-style tracks and demo readiness</caption>
            <thead>
              <tr className="border-b border-line text-[13px] text-muted">
                <th scope="col" className="py-3 font-normal">Track</th>
                <th scope="col" className="py-3 font-normal">Readiness</th>
                <th scope="col" className="py-3 font-normal">Rounds</th>
                <th scope="col" className="py-3 text-right font-normal">Status</th>
              </tr>
            </thead>
            <tbody>
              {[['Service-company style', 0.86, 'Aptitude · Coding · HR'], ['Mid-tier product style', 0.72, 'OA · 2 coding · CS'], ['Big-tech style', 0.48, 'OA · 3 coding · Design'], ['Top-tier style', 0.21, '4 coding · Design · Bar']].map(([n, v, r]) => (
                <tr key={n} className="border-b border-line">
                  <td className="py-4 font-medium">{n}</td>
                  <td className="py-4">
                    <span className="flex items-center gap-3">
                      <span className="relative h-1.5 w-40 overflow-hidden rounded-full bg-fill-2"><span className="absolute inset-y-0 left-0 rounded-full bg-fg" style={{ width: `${v * 100}%` }} /></span>
                      <span className="font-mono text-[12.5px] text-muted">{Math.round(v * 100)}%</span>
                    </span>
                  </td>
                  <td className="py-4 text-muted">{r}</td>
                  <td className="py-4 text-right">{v >= 0.7 ? <span className="inline-flex items-center gap-1.5 text-success"><Check size={15} aria-hidden="true" />Open</span> : <span className="text-subtle">Opens at 70%</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-subtle">Tracks are labelled “style of” and built from public patterns. Calibr8 is not affiliated with any company.</p>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="faq-t" className="m-0 text-[clamp(32px,3.6vw,46px)] leading-[1.05] font-medium tracking-[-0.045em]">Questions,<br />answered</h2>
            <p className="mt-4 max-w-[340px] text-[15px] text-muted">Two currencies keep it honest: score decides rank and is never spent. Coins buy cosmetics and help tools.</p>
          </div>
          <div className="border-t border-line">
            <Faq open q="Can I pay to rank higher?">No. Money can only buy coins and cosmetics. Score and rating are earned inside the platform and can be verified.</Faq>
            <Faq q="Is there an entry test?">No. Pick a topic and a level and you get your first question straight away, chosen to be at or just above your level.</Faq>
            <Faq q="What does strict mode collect?">Only counts and timings: paste attempts, tab leaves, fullscreen exits and typing timing summaries. Never your code as telemetry and never which keys you pressed.</Faq>
            <Faq q="Which languages are supported?">{LANGUAGES.join(', ')}.</Faq>
            <Faq q="Do company tracks use real company questions?">No. Tracks are labelled “style of” and are built from public patterns and formats.</Faq>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="pt-6">
        <div className="relative overflow-hidden rounded-[22px] border border-line-strong bg-card">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_120%_at_0%_100%,color-mix(in_srgb,var(--accent)_35%,transparent),transparent_60%)]" />
          <div className="relative flex flex-wrap items-end justify-between gap-8 px-12 py-16 max-md:px-6 max-md:py-10">
            <div>
              <h2 className="m-0 max-w-[520px] text-[clamp(30px,3.4vw,44px)] leading-[1.05] font-medium tracking-[-0.045em]">Your next verified solve starts here</h2>
              <p className="mt-4 mb-0 max-w-[440px] text-[15px] text-muted">Make an account, pick a topic and solve your first question in a couple of minutes. Free to start.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" to="/auth">Sign up free <ArrowRight size={17} aria-hidden="true" /></Button>
              <Button size="lg" variant="ghost" to="/tracks">Explore tracks</Button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
