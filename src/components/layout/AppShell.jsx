import { useState } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useNavigate } from 'react-router';
import { BarChart3, BookOpen, CalendarCheck, Check, ChevronRight, Coins, Flame, Gem, List as ListIcon, Route, Search, Settings, ShoppingBag, Star, User } from 'lucide-react';
import { useMe } from '@/api/hooks';
import { tierFor } from '@/lib/scoring';
import { cn, fmt } from '@/lib/utils';
import { useHotkey } from '@/hooks';
import { Avatar, IconButton, Kbd } from '@/components/ui';
import { StatDetailsModal } from '@/components/modals/StatDetailsModal';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

const NAV = [
  ['/today', 'Today', CalendarCheck],
  ['/problems', 'Problems', ListIcon],
  ['/library', 'Library', BookOpen],
  ['/tracks', 'Tracks', Route],
  ['/rankings', 'Rankings', BarChart3],
  ['/profile', 'Profile', User],
  ['/store', 'Store', ShoppingBag],
];
// Mobile bottom bar keeps the five most used sections
const MOBILE = ['/today', '/problems', '/library', '/rankings', '/profile'];

function SideLink({ to, label, icon: I }) {
  return (
    <NavLink
      to={to}
      title={label}
      className={({ isActive }) =>
        cn(
          'group relative flex h-9 items-center gap-3 rounded-[10px] px-3 text-sm font-medium no-underline transition max-lg:justify-center max-lg:px-0',
          isActive ? 'bg-fg text-bg' : 'text-muted hover:bg-fill-2 hover:text-fg',
        )
      }
    >
      {({ isActive }) => (
        <>
          <I size={17} aria-hidden="true" className="shrink-0" />
          <span className="max-lg:sr-only">{label}</span>
        </>
      )}
    </NavLink>
  );
}

function DailyCard({ me }) {
  const done = me?.dailyDone;
  return (
    <Link
      to={done ? '/today' : '/problems/longest-calm-window'}
      className="group block rounded-[14px] border border-line bg-card p-3.5 text-fg no-underline transition hover:border-line-strong max-lg:hidden"
      aria-label={done ? 'Daily question done' : "Open today's daily question"}
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-muted">
        {done ? (
          <span className="grid size-4 place-items-center rounded-full bg-success text-[#04120b]"><Check size={10} strokeWidth={3.5} aria-hidden="true" /></span>
        ) : (
          <span className="size-2 rounded-full bg-accent-2 shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent-2)_25%,transparent)]" />
        )}
        {done ? 'Daily done' : 'Daily question'}
        <ChevronRight size={14} className="ml-auto text-subtle transition group-hover:translate-x-0.5" aria-hidden="true" />
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <Flame size={16} className="origin-bottom animate-flame self-center text-[#ff8a3d]" aria-hidden="true" />
        <b className="font-display text-2xl font-medium tracking-[-0.04em] tabular-nums">{me?.streak ?? '–'}</b>
        <span className="text-xs text-muted">day streak</span>
      </div>
    </Link>
  );
}

export function Sidebar() {
  const { data: me } = useMe();
  return (
    <aside className="sticky top-0 flex h-screen shrink-0 flex-col gap-1 border-r border-line bg-card/40 px-3 py-4 max-md:hidden lg:w-[236px] md:w-[68px]">
      <div className="mb-5 flex h-9 items-center px-2 max-lg:justify-center max-lg:px-0">
        <Logo compact className="max-lg:[&>span:last-child]:hidden" />
      </div>
      <nav aria-label="Sections" className="flex flex-col gap-0.5">
        <div className="mb-1.5 px-3 text-[12.5px] font-medium text-fg max-lg:hidden">Practice</div>
        {NAV.slice(0, 4).map(([to, l, I]) => <SideLink key={to} to={to} label={l} icon={I} />)}
        <div className="mt-5 mb-1.5 px-3 text-[12.5px] font-medium text-fg max-lg:hidden">You</div>
        <div className="my-2 h-px bg-line lg:hidden" aria-hidden="true" />
        {NAV.slice(4).map(([to, l, I]) => <SideLink key={to} to={to} label={l} icon={I} />)}
      </nav>
      <div className="mt-auto flex flex-col gap-2">
        <DailyCard me={me} />
        <SideLink to="/settings" label="Settings" icon={Settings} />
      </div>
    </aside>
  );
}

function MobileNav() {
  return (
    <nav aria-label="Sections" className="fixed inset-x-2 bottom-2 z-30 flex justify-around rounded-[20px] border border-line-strong bg-topbar p-1 shadow-pop glass md:hidden">
      {NAV.filter(([to]) => MOBILE.includes(to)).map(([to, label, I]) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => cn('flex flex-1 flex-col items-center gap-0.5 rounded-[14px] py-1.5 text-[10.5px] font-medium no-underline', isActive ? 'bg-fg text-bg' : 'text-muted')}
        >
          <I size={19} aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

function StatChip({ icon: I, label, value, onClick, className, iconClass }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${label} ${value}, open details`}
      title={label}
      className={cn('inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-pill px-2.5 font-mono text-[12.5px] whitespace-nowrap text-fg transition hover:bg-fill-2', className)}
    >
      <I size={15} aria-hidden="true" className={cn('text-accent-text', iconClass)} />
      <b className="font-medium tabular-nums">{value}</b>
    </button>
  );
}

function SearchBox() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  useHotkey('/', () => document.getElementById('global-search')?.focus());
  return (
    <form
      role="search"
      className="relative w-full max-w-[380px] max-sm:hidden"
      onSubmit={(e) => {
        e.preventDefault();
        navigate(`/problems?q=${encodeURIComponent(q)}`);
      }}
    >
      <Search size={15} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-subtle" />
      <label htmlFor="global-search" className="sr-only">Search problems, topics and algorithms</label>
      <input
        id="global-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search problems, topics…"
        className="h-9 w-full rounded-pill border border-line bg-card pr-10 pl-9 text-sm text-fg placeholder:text-subtle hover:border-line-strong focus:border-fg/30 focus:ring-3 focus:ring-fg/8 focus:outline-none"
      />
      <span className="absolute top-1/2 right-2 -translate-y-1/2"><Kbd>/</Kbd></span>
    </form>
  );
}

export function TopBar() {
  const { data: me } = useMe();
  const [stat, setStat] = useState(null);
  const tier = me ? tierFor(me.rating).name : '—';
  return (
    <header className="sticky top-0 z-30 flex h-[60px] items-center gap-2 border-b border-line bg-topbar px-8 glass max-md:px-3">
      <span className="md:hidden"><Logo compact /></span>
      <SearchBox />
      <IconButton label="Search" to="/problems" className="ml-auto sm:hidden">
        <Search size={17} aria-hidden="true" />
      </IconButton>
      {me && (
        <div className="ml-auto flex items-center gap-0.5 rounded-pill border border-line bg-card p-0.5 max-sm:ml-0" role="group" aria-label="Your stats">
          <StatChip icon={Star} label="Score" value={fmt(me.score)} onClick={() => setStat('score')} className="max-sm:hidden" />
          <StatChip icon={Gem} label="Tier" value={me.calibrating ? 'Calibrating' : tier} onClick={() => setStat('tier')} className="max-md:hidden" />
          <StatChip icon={Coins} label="Coins" value={fmt(me.coins)} onClick={() => setStat('coins')} iconClass="text-[#f5b301]" className="max-md:hidden" />
          <StatChip icon={Flame} label="Streak" value={me.streak} onClick={() => setStat('streak')} iconClass="text-[#ff8a3d]" />
        </div>
      )}
      <ThemeToggle />
      <Link to="/profile" aria-label="Your profile" className="ml-1 no-underline">
        <Avatar initials={me?.initials ?? '··'} size={32} />
      </Link>
      <StatDetailsModal kind={stat} me={me} onClose={() => setStat(null)} />
    </header>
  );
}

/** App shell: sidebar navigation, slim sticky top bar, centred content column. */
export function AppShell() {
  return (
    <div className="flex min-h-screen">
      <a href="#main" className="fixed -top-16 left-4 z-100 rounded-pill bg-fg px-4 py-2.5 font-semibold text-bg no-underline focus:top-3">Skip to content</a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 focus:outline-none max-md:pb-24">
          <div className="mx-auto max-w-[1200px] px-10 pt-10 pb-16 max-md:px-4 max-md:pt-6">
            <Outlet />
          </div>
        </main>
      </div>
      <MobileNav />
      <ScrollRestoration />
    </div>
  );
}
