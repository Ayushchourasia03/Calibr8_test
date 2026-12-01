import { Fragment, useState } from 'react';
import { Link } from 'react-router';
import { CalendarCheck, Check, ChevronRight, Coins, Info, Layers, List as ListIcon, Lock, Play, Settings, ShieldCheck, Snowflake, Star, Video, Zap } from 'lucide-react';
import { useDaily, useMe, useRevision, useTopics } from '@/api/hooks';
import { LEVEL_LABEL } from '@/config';
import { tierProgress } from '@/lib/scoring';
import { cn, fmt } from '@/lib/utils';
import { Banner, Button, Card, CardHead, DiffTag, Eyebrow, HealthLegend, Icon, IconBox, List, PageHeader, PageSkeleton, SectionHead, Stat, Status, Tag, TierBadge, TierTrack } from '@/components/ui';
import { WeekStrip } from '@/components/layout/WeekStrip';
import { LevelPickerModal } from '@/components/modals/LevelPickerModal';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

function ConceptChain({ chain }) {
  return (
    <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0" aria-label="Concept chain">
      {chain.map((c, i) => (
        <li key={c.name} className="flex items-center gap-1.5">
          {i > 0 && <span className="h-px w-4 bg-line-strong" aria-hidden="true" />}
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-[12.5px] font-medium',
              c.state === 'done' && 'border-line text-muted [&>svg]:text-success',
              c.state === 'current' && 'border-fg bg-fg text-bg',
              c.state === 'next' && 'border-dashed border-line-strong text-subtle',
            )}
            aria-current={c.state === 'current' ? 'step' : undefined}
          >
            {c.state === 'done' && <Check size={13} aria-hidden="true" />}
            {c.name}
          </span>
        </li>
      ))}
    </ol>
  );
}

function DailyCard({ daily }) {
  const r = daily.result;
  return (
    <Card variant="feature" className="animate-rise p-7 max-sm:p-5" aria-labelledby="dq-t">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow icon={CalendarCheck} className="mb-0">Daily question</Eyebrow>
        {daily.done ? <Tag tone="ok"><Check size={13} aria-hidden="true" /> Done · Tier {r.tier} · {r.mode}</Tag> : <Tag tone="accent">About 70% success for you</Tag>}
      </div>
      <h2 id="dq-t" className="mt-3 mb-0 text-[34px] leading-tight font-medium tracking-[-0.05em]">{daily.title}</h2>
      <div className="mt-3 mb-5.5 flex flex-wrap items-center gap-4.5 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5"><Layers size={15} aria-hidden="true" />{daily.topic}</span>
        <DiffTag difficulty={daily.difficulty} />
        {daily.done && (
          <>
            <span className="inline-flex items-center gap-1.5"><Star size={15} aria-hidden="true" />+{r.points} points</span>
            <span className="inline-flex items-center gap-1.5"><Coins size={15} aria-hidden="true" />+{r.coins} coins</span>
            {r.verified && <span className="inline-flex items-center gap-1.5"><ShieldCheck size={15} aria-hidden="true" />Verified</span>}
          </>
        )}
      </div>
      <ConceptChain chain={daily.chain} />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-line bg-bg/50 p-4">
        {daily.done ? (
          <>
            <div><b className="font-medium">Ready for a stretch?</b><p className="m-0 text-[13px] text-muted">Slightly above your level. Solving adds points; failing costs nothing at all.</p></div>
            <Button to={`/problems/${daily.stretch[0].problemId}`}><Zap size={16} aria-hidden="true" /> Take a stretch question</Button>
          </>
        ) : (
          <>
            <div><b className="font-medium">Choose a mode and start</b><p className="m-0 text-[13px] text-muted">Relaxed for learning, strict for 1.5× points.</p></div>
            <Button to={`/problems/${daily.problemId}`}>Open question</Button>
          </>
        )}
      </div>
    </Card>
  );
}

export function TodayPage() {
  const me = useMe().data;
  const daily = useDaily();
  const topics = useTopics();
  const revision = useRevision();
  const [levelsOpen, setLevelsOpen] = useState(false);
  if (!me || daily.isPending) return <PageSkeleton />;
  const d = daily.data;
  const tp = tierProgress(me.rating);
  const weak = (topics.data ?? []).filter((t) => t.health === 'weak' || t.health === 'better').sort((a, b) => a.rating - b.rating).slice(0, 4);
  const dateLabel = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <>
      <PageHeader
        eyebrow={dateLabel}
        title={`${greeting()}, ${me.firstName}`}
        lead={d.done ? 'Your daily question is done. Keep the streak, or take a stretch question while you are warm.' : 'Your daily question is ready. It is picked from your weakest topic, at about a 70% chance of success.'}
        actions={<><Button variant="ghost" onClick={() => setLevelsOpen(true)}><Settings size={16} aria-hidden="true" /> Your levels</Button><Button to="/problems"><ListIcon size={16} aria-hidden="true" /> Browse problems</Button></>}
      />
      {me.calibrating && (
        <Banner className="mb-4">Calibrating: day {me.calibrationDay} of about 15. Your tier is revealed once your score passes the threshold. <Link to="/reveal">Preview the reveal</Link></Banner>
      )}
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex flex-col gap-4">
          <DailyCard daily={d} />
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHead as="h3" title="This week"><span className="text-[13px] text-muted">{me.streak}-day streak</span></CardHead>
              <WeekStrip />
              <p className="mt-4 mb-0 flex items-center gap-1.5 text-[13px] text-muted"><Snowflake size={14} aria-hidden="true" /> A freeze saved Wednesday. {me.freezes} left.</p>
            </Card>
            <Card>
              <CardHead as="h3" title="Your tier"><TierBadge tier={tp.tier.name} /></CardHead>
              <TierTrack current={tp.tier.name} progress={tp.progress} />
              <div className="mt-4 flex justify-between text-[13px] text-muted"><span>Rating <b className="text-fg">{fmt(me.rating)}</b></span>{tp.next && <span>{tp.next.name} at <b className="text-fg">{fmt(tp.next.min)}</b></span>}</div>
              {me.demotionShieldDays > 0 && <p className="mt-2 mb-0 text-[13px] text-muted">Demotion shield: {me.demotionShieldDays} days left.</p>}
            </Card>
          </div>

          <section aria-labelledby="st-t">
            <SectionHead id="st-t" title="Stretch chain"><span>Solve one and the next appears</span></SectionHead>
            <div className="grid gap-3 md:grid-cols-3">
              {d.stretch.map((s) => {
                const body = (
                  <>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong font-mono text-[13px] text-muted">{s.unlocked ? s.n : <Lock size={14} aria-label="Locked" />}</span>
                    <div className="min-w-0 grow"><b className="block truncate font-medium">{s.unlocked ? s.title : 'Next in chain'}</b><span className="text-[13px] text-muted">{s.unlocked ? `${s.topic} · ${LEVEL_LABEL[s.difficulty]}` : `Appears after #${s.n - 1}`}</span></div>
                    {s.unlocked && <ChevronRight size={16} className="shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true" />}
                  </>
                );
                return s.unlocked ? (
                  <Link key={s.n} to={`/problems/${s.problemId}`} className="group flex items-center gap-3 rounded-lg border border-line bg-card p-3.5 text-fg no-underline transition hover:border-line-strong hover:bg-card-2">{body}</Link>
                ) : (
                  <div key={s.n} className="flex items-center gap-3 rounded-lg border border-dashed border-line-strong p-3.5 opacity-60">{body}</div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="rv-t">
            <SectionHead id="rv-t" title="Revise"><Link to="/revise" className="inline-flex items-center gap-1">Revision queue <ChevronRight size={14} aria-hidden="true" /></Link></SectionHead>
            <div className="grid gap-3 md:grid-cols-3">
              {revision.data?.queue.slice(0, 3).map((r) => (
                <Card key={r.problemId} pad="sm" to={`/problems/${r.problemId}`}>
                  <div className="flex items-center justify-between"><Tag tone={r.due === 'today' ? 'warn' : 'default'}>{r.due === 'today' ? 'Due today' : r.due}</Tag><span className="text-xs text-muted">{r.interval}-day review</span></div>
                  <h4 className="mt-3 mb-0">{r.title}</h4>
                  <p className="m-0 text-[13px] text-muted">{r.topic} · last result {r.last}</p>
                </Card>
              ))}
            </div>
          </section>

          <section aria-labelledby="lv-t">
            <SectionHead id="lv-t" title="Your levels"><button type="button" className="cursor-pointer text-[13px] font-medium text-accent-text hover:underline" onClick={() => setLevelsOpen(true)}>Edit levels</button></SectionHead>
            <Card pad="none">
              <ul className="m-0 grid list-none p-0 md:grid-cols-2">
                {(topics.data ?? []).slice(0, 6).map((t) => (
                  <li key={t.slug} className="flex items-center gap-3 border-b border-line px-5 py-3.5 md:odd:border-r md:[&:nth-last-child(-n+2)]:border-b-0 max-md:last:border-b-0">
                    <span className="grow font-medium">{t.name}</span>
                    <Status health={t.health} />
                    <Tag tone={t.level}>{LEVEL_LABEL[t.level]}</Tag>
                  </li>
                ))}
              </ul>
              <HealthLegend className="border-t border-line bg-card-2 px-5 py-3" />
            </Card>
          </section>
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-20" aria-label="Your progress">
          <Card>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              <Stat label="Score" value={fmt(me.score)} delta={`+${me.scoreWeek} this week`} />
              <Stat label="Ideas learned" value={me.ideasLearned} delta="+4 this week" />
              <Stat label="Verified solves" value={me.verifiedSolves} />
              <Stat label="Success rate" value={`${Math.round(me.successRate * 100)}%`} note="target ≈ 70%" />
            </div>
          </Card>
          <Card>
            <CardHead as="h3" title="Weak spots"><Link to="/revise?tab=weak" className="text-[13px]">Dashboard</Link></CardHead>
            <List>
              {weak.map((t) => (
                <Fragment key={t.slug}>
                  <IconBox><Icon name={t.icon} size={15} /></IconBox>
                  <div className="min-w-0 grow"><b>{t.name}</b><div className="text-[13px] text-muted"><Status health={t.health} /> · rating {t.rating}</div></div>
                  <Button size="sm" variant="soft" to={`/library/${t.slug}`}>Practise</Button>
                </Fragment>
              ))}
            </List>
            <Banner className="mt-3"><span className="text-[13px]">Most common failure: <b>time limit exceeded</b> (6 of last 14). Try the <Link to="/algorithms/sliding-window">sliding window</Link> pattern note.</span></Banner>
          </Card>
          <Card variant="feature">
            <div className="flex items-center gap-3"><IconBox grad><Video size={18} aria-hidden="true" /></IconBox><div><b>Up next: {d.nextVideo.title}</b><p className="m-0 text-[13px] text-muted">{d.nextVideo.minutes}-minute concept video before your next idea.</p></div></div>
            <Button variant="soft" block className="mt-3" to={`/videos/${d.nextVideo.topic}`}><Play size={15} aria-hidden="true" /> Watch</Button>
          </Card>
          <p className="flex items-center gap-1.5 text-xs text-subtle"><Info size={13} aria-hidden="true" /> Numbers are sample data from the mock API.</p>
        </aside>
      </div>
      <LevelPickerModal open={levelsOpen} onClose={() => setLevelsOpen(false)} />
    </>
  );
}
