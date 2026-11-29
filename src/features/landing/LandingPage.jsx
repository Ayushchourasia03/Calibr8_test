import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import {
  ArrowRight, CalendarCheck, Check, Clock, Copy, Eye, Gem, Lightbulb, Maximize, NotebookPen, Play, ShieldCheck, Sparkles, Target, Zap,
} from 'lucide-react';
import { LANGUAGES } from '@/config';
import { Accordion, Button, Card, Eyebrow, IconBox, Icon, ProgressBar, Tag, TierLadder } from '@/components/ui';
import { cn } from '@/lib/utils';

const TICKER = [['Grid3x3', 'Arrays'], ['Type', 'Strings'], ['Hash', 'Hashing'], ['Layers', 'Sliding window'], ['RefreshCw', 'Recursion'], ['Table2', 'Dynamic programming'], ['Network', 'Trees'], ['Share2', 'Graphs'], ['Database', 'SQL'], ['Puzzle', 'Aptitude'], ['Box', 'OOPs'], ['Cpu', 'Operating systems'], ['Globe', 'Networks'], ['BookOpen', 'Verbal']];

function Section({ id, eyebrow, title, lead, children, className }) {
  return (
    <section id={id} aria-labelledby={id && `${id}-t`} className={cn('mx-auto max-w-[1360px] px-[8vw] py-18 max-md:px-5 max-md:py-14', className)}>
      {title && (
        <header className="mb-9 max-w-[720px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={id && `${id}-t`} className="mb-3 text-[clamp(32px,4vw,52px)] leading-[1.05] font-light tracking-[-0.04em]">{title}</h2>
          {lead && <p className="text-[17px] text-muted">{lead}</p>}
        </header>
      )}
      {children}
    </section>
  );
}
const B = ({ children }) => <b className="font-semibold text-grad">{children}</b>;

function Float({ className, label, value, children }) {
  return (
    <div aria-hidden="true" className={cn('absolute z-1 animate-rise rounded-lg border border-line-strong bg-topbar px-4 py-3.5 text-[13px] shadow-glow glass max-lg:hidden', className)}>
      <span className="text-muted">{label}</span>
      <b className="block font-display text-[26px] leading-tight tracking-tight">{value}</b>
      {children}
    </div>
  );
}

export function LandingPage() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <>
      <section aria-labelledby="hero-t" className="relative grid min-h-[min(880px,100vh)] items-center overflow-hidden px-[8vw] pt-15 pb-20 max-md:min-h-0 max-md:px-5 max-md:pt-10">
        <div className="glow-orb top-1/2 -right-[4vw] w-[min(66vw,640px)] -translate-y-1/2 max-md:-right-[40vw] max-md:w-[110vw] max-md:opacity-45" aria-hidden="true" />
        <Float className="top-[18%] right-[12vw] [animation-delay:.3s]" label="Today's question" value="Longest Calm Window"><Tag tone="medium" className="mt-1">Medium · Sliding window</Tag></Float>
        <Float className="right-[30vw] bottom-[16%] [animation-delay:.5s]" label="Strict mode" value="1.5× points" />
        <Float className="right-[6vw] bottom-[26%] [animation-delay:.7s]" label="Rank reveal" value="Seed → Zenith" />
        <div className="relative z-2 max-w-[720px]">
          <Eyebrow icon={Sparkles} className="animate-rise">Placement prep that adapts to you</Eyebrow>
          <h1 id="hero-t" className="mb-5.5 animate-rise text-[clamp(54px,9.5vw,132px)] leading-[0.92] font-light tracking-[-0.055em] [animation-delay:.08s]">
            Get better<br /><em className="font-semibold not-italic text-grad">quietly.</em>
          </h1>
          <p className="mb-7.5 max-w-[520px] animate-rise text-[clamp(17px,1.6vw,20px)] text-muted [animation-delay:.16s]">
            One personalised question a day, at exactly your level. Coding, SQL, aptitude, CS fundamentals and verbal, all in one place, so you improve without noticing the climb.
          </p>
          <div className="inline-flex animate-rise flex-wrap items-center gap-2 rounded-pill border max-sm:rounded-[28px] border-line-strong bg-topbar p-1.5 shadow-glow glass [animation-delay:.24s]">
            <Button size="lg" to="/auth">Start free <ArrowRight size={18} aria-hidden="true" /></Button>
            <Button size="lg" variant="ghost" href="#how" className="border-transparent">See how it works</Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-4.5 text-[13px] text-subtle">
            {['No entry test', '19 languages', 'Money never buys rank'].map((t) => <span key={t} className="inline-flex items-center gap-1.5"><Check size={14} aria-hidden="true" />{t}</span>)}
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="overflow-hidden border-y border-line py-3.5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-ticker gap-10 font-semibold text-muted">
          {[...TICKER, ...TICKER].map(([i, t], k) => <span key={k} className="inline-flex items-center gap-2.5 whitespace-nowrap"><Icon name={i} size={15} />{t}</span>)}
        </div>
      </div>

      <Section id="how" eyebrow="How it works" title={<>The right question, <B>every day.</B></>} lead="Calibr8 quietly measures what you know per topic, then keeps every question hard enough to teach you something and easy enough to solve with real thinking.">
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-2 xl:grid-cols-4">
          {[
            [Target, 'Pick a topic and a level', 'Arrays, SQL, Aptitude and more. Easy, Medium or Hard. No entry test.'],
            [CalendarCheck, 'Get your daily question', 'Chosen for about a 70% chance of success. No two students get the same one.'],
            [Zap, 'Stretch if you want', 'Optional, chained, slightly harder. Failing a stretch never costs you anything.'],
            [Gem, 'Reveal your tier', 'After about 10 to 15 days of calibration you find out where you stand: Seed to Zenith.'],
          ].map(([I, t, d], i) => (
            <Card as="li" key={t}>
              <span className="mb-4 block font-mono text-[13px] font-bold tracking-[0.1em] text-accent-text">{String(i + 1).padStart(2, '0')}</span>
              <IconBox className="mb-4"><I size={18} aria-hidden="true" /></IconBox>
              <h3 className="text-[17px]">{t}</h3>
              <p className="text-[13px] text-muted">{d}</p>
            </Card>
          ))}
        </ol>
      </Section>

      <Section id="scoring">
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <div>
            <Eyebrow>Solution quality scoring</Eyebrow>
            <h2 id="scoring-t" className="mb-3 text-[clamp(32px,4vw,52px)] leading-[1.05] font-light tracking-[-0.04em]">Brute force, better, <B>optimal.</B></h2>
            <p className="text-[17px] text-muted">Every problem has three tiers of tests. Points depend on the highest tier your code fully passes, judged by real runs, not by guessing from the code.</p>
            <ul className="mt-6 space-y-2.5 p-0">
              {[['Tier 1', 'small inputs. A brute force solution passes.'], ['Tier 2', 'larger inputs. Brute force times out, a better idea passes.'], ['Tier 3', 'large inputs with tight limits. Only the optimal approach passes.']].map(([a, b]) => (
                <li key={a} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-success" aria-hidden="true" /><span><b>{a}</b>: {b}</span></li>
              ))}
            </ul>
          </div>
          <Card variant="feature">
            <div className="mb-3 flex items-start justify-between"><div><Eyebrow>Example</Eyebrow><h3 className="text-[17px]">Longest Calm Window · 25 points</h3></div><Tag tone="medium">Medium</Tag></div>
            <TierLadder rungs={[{ tier: 1, note: 'O(n²)', points: 7.5, reached: true }, { tier: 2, note: 'O(n log n)', points: 16, reached: true }, { tier: 3, note: 'O(n)', points: 25, reached: true }]} />
            <p className="mt-4 text-[13px] text-muted">Come back later to improve a Tier 1 solve. Only the difference is added.</p>
          </Card>
        </div>
      </Section>

      <Section id="modes" eyebrow="Two modes" title={<>Learn in relaxed. <B>Prove it in strict.</B></>} lead="You choose the mode before the question opens, and it stays locked.">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['Relaxed', 'For learning', '1.0×', 'text-accent-text', '', [[Lightbulb, 'Hint ladder: nudge, idea, approach (each costs a little score)'], [Play, 'Dry run: watch your own code execute step by step'], [Eye, 'See the first failing test case'], [NotebookPen, 'Personal notes on every problem']]],
            ['Strict', 'For proof', '1.5×', 'text-danger', 'danger', [[Maximize, 'Fullscreen only, no hints, no dry run'], [Copy, 'Paste only from inside the editor itself'], [Clock, 'Leave for more than 15 seconds twice and the question locks'], [ShieldCheck, 'Clean solves earn the verified mark on your profile']]],
          ].map(([t, s, m, mc, v, items]) => (
            <Card key={t} variant={v || 'default'}>
              <div className="mb-3 flex items-start justify-between"><div><h3 className="text-[17px]">{t}</h3><p className="m-0 text-[13px] text-muted">{s}</p></div><span className={cn('font-display text-6xl font-light tracking-[-0.05em]', mc)}>{m}</span></div>
              <ul className="m-0 list-none p-0">
                {items.map(([I, x]) => <li key={x} className="flex items-start gap-2.5 border-b border-line py-2 last:border-b-0"><I size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{x}</li>)}
              </ul>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-subtle">Honest note: a browser cannot physically stop tab switching. Calibr8 detects it and reacts, and signals are combined into a fair, reversible risk score.</p>
      </Section>

      <Section>
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <Link to="/videos/monotonic-deque" aria-label="Watch a sample concept video" className="relative grid aspect-video place-items-center overflow-hidden rounded-xl border border-line-strong bg-card-solid shadow-glow" style={{ backgroundImage: 'radial-gradient(600px 300px at 30% 30%, color-mix(in srgb, var(--accent) 45%, transparent), transparent 70%), radial-gradient(500px 300px at 80% 80%, color-mix(in srgb, var(--accent-3) 40%, transparent), transparent 70%)' }}>
            <span className="grid size-21 place-items-center rounded-full bg-white/95 text-[#0a1530] shadow-[0_20px_50px_-10px_rgba(0,0,0,.6)] transition hover:scale-105"><Play size={32} fill="currentColor" className="ml-1" aria-hidden="true" /></span>
          </Link>
          <div>
            <Eyebrow>Concept videos</Eyebrow>
            <h2 className="mb-3 text-[clamp(32px,4vw,52px)] leading-[1.05] font-light tracking-[-0.04em]">Taught by a person, <B>not a prompt.</B></h2>
            <p className="text-[17px] text-muted">Before each big idea, a short concept video made by the founder explains the thought process. A quick check afterwards earns the completion tag.</p>
            <ul className="mt-4 space-y-2 p-0">
              {['Speeds 1×, 1.25× and 1.5× only', 'Plus an Algorithms library with visual walk-throughs'].map((t) => <li key={t} className="flex gap-2.5"><Check size={18} className="text-success" aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="Company tracks" title={<>A ladder that <B>opens as you grow.</B></>} lead="From service-company style tests to top-tier style interviews. Each track opens at 70% readiness.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[['Service-company style', 0.86], ['Mid-tier product style', 0.72], ['Big-tech style', 0.48], ['Top-tier style', 0.21]].map(([n, v]) => (
            <Card key={n}>
              <Tag tone={v >= 0.7 ? 'ok' : 'default'}>{v >= 0.7 ? 'Open' : 'Locked'}</Tag>
              <h3 className="mt-3 text-[17px]">{n}</h3>
              <ProgressBar className="mt-3" value={v} mark={0.7} label={`${n} readiness`} />
              <p className="mt-2 text-[13px] text-muted">{Math.round(v * 100)}% ready in the demo profile</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <Eyebrow>Fair by design</Eyebrow>
            <h2 className="mb-3 text-[clamp(32px,4vw,52px)] leading-[1.05] font-light tracking-[-0.04em]">Questions, <B>answered.</B></h2>
            <p className="text-[17px] text-muted">Two currencies keep it honest: score decides rank and is never spent. Coins buy cosmetics and help tools.</p>
          </div>
          <div>
            <Accordion defaultOpen summary="Can I pay to rank higher?">No. Money can only buy coins and cosmetics. Score and rating are earned inside the platform and can be verified.</Accordion>
            <Accordion summary="Is there an entry test?">No. Pick a topic and a level and you get your first question straight away, chosen to be at or just above your level.</Accordion>
            <Accordion summary="What does strict mode collect?">Only counts and timings: paste attempts, tab leaves, fullscreen exits and typing timing summaries. Never your code as telemetry and never which keys you pressed.</Accordion>
            <Accordion summary="Which languages are supported?">{LANGUAGES.join(', ')}.</Accordion>
            <Accordion summary="Do company tracks use real company questions?">No. Tracks are labelled “style of” and are built from public patterns and formats. Calibr8 is not affiliated with any company.</Accordion>
          </div>
        </div>
      </Section>

      <Section>
        <div className="relative overflow-hidden rounded-xl border border-line-strong bg-card bg-grad-soft px-6 py-20 text-center shadow-glow">
          <div className="glow-orb top-1/2 left-1/2 w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-35" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-[clamp(36px,5vw,64px)] leading-none font-light tracking-[-0.045em]">Find your rank.<br />Seed to Zenith.</h2>
            <p className="mt-4 mb-6 text-[17px] text-muted">Free to start. Your first question is ready in under a minute.</p>
            <Button size="lg" to="/auth">Create your account <ArrowRight size={18} aria-hidden="true" /></Button>
          </div>
        </div>
      </Section>
    </>
  );
}

