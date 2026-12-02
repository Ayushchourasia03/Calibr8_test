import { Link, Outlet, ScrollRestoration } from 'react-router';
import { useMe } from '@/api/hooks';
import { Button } from '@/components/ui';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

/** Marketing / public pages: no app chrome. */
export function SiteLayout({ footer = true }) {
  const { data: me } = useMe();
  return (
    <div className="min-h-screen">
      <a href="#main" className="fixed -top-16 left-4 z-100 rounded-md bg-accent px-4 py-2.5 font-semibold text-on-accent no-underline focus:top-3">Skip to content</a>
      <header className="sticky top-3 z-30 mx-auto mt-3 w-[min(1080px,calc(100%-24px))]">
        <div className="flex h-[52px] items-center gap-4 rounded-pill border border-line-strong bg-topbar pr-1.5 pl-5 shadow-pop glass">
          <Logo />
          <nav aria-label="Primary" className="mx-auto flex gap-0.5 max-md:hidden">
            {[['/#how', 'How it works'], ['/#scoring', 'Scoring'], ['/#modes', 'Modes'], ['/tracks', 'Tracks'], ['/rankings', 'Rankings']].map(([to, l]) => (
              <Link key={to} to={to} className="rounded-pill px-3 py-1.5 text-[13.5px] text-muted no-underline transition hover:text-fg">{l}</Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5 md:ml-0">
            <ThemeToggle />
            {me ? (
              <Button size="sm" to="/today" className="h-9 px-4">Open app</Button>
            ) : (
              <>
                <Link to="/auth?mode=login" className="px-3 text-[13.5px] font-medium text-fg no-underline hover:opacity-80">Log in</Link>
                <Button size="sm" to="/auth" className="h-9 px-4">Sign up</Button>
              </>
            )}
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      {footer && <SiteFooter />}
      <ScrollRestoration />
    </div>
  );
}

const FOOTER_COLUMNS = [
  ['Topics', [
    ['/library/arrays', 'Arrays'], ['/library/strings', 'Strings'], ['/library/hashing', 'Hashing'], ['/library/sliding-window', 'Sliding window'],
    ['/library/dynamic-programming', 'Dynamic programming'], ['/library/trees', 'Trees'], ['/library/graphs', 'Graphs'], ['/library/sql', 'SQL'], ['/library', 'All topics'],
  ]],
  ['Company tracks', [
    ['/tracks/service', 'Service-company style'], ['/tracks/mid-tier', 'Mid-tier product style'], ['/tracks/big-tech', 'Big-tech style'],
    ['/tracks/top-tier', 'Top-tier style'], ['/tracks/service/assessment', 'Mock assessment'], ['/tracks', 'All tracks'],
  ]],
  ['Practice', [
    ['/today', 'Daily question'], ['/problems', 'Problem set'], ['/sql/second-highest-salary', 'SQL practice'], ['/practice', 'Aptitude and CS quizzes'],
    ['/algorithms', 'Algorithms library'], ['/videos/sliding-window', 'Concept videos'], ['/revise', 'Revision queue'],
  ]],
  ['Calibr8', [
    ['/#how', 'How it works'], ['/#scoring', 'Scoring'], ['/#modes', 'Strict mode'], ['/rankings', 'Rankings'], ['/store', 'Store'],
    ['/#faq', 'Frequently asked questions'], ['/privacy', 'Privacy policy'], ['/terms', 'Terms of use'], ['/privacy#strict', 'Strict-mode data'],
  ]],
];

export function SiteFooter() {
  return (
    <footer className="relative mt-20 border-t border-line bg-card">
      <div className="mx-auto max-w-[1200px] px-6 pt-16 pb-10 max-md:px-5">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-10">
          <div>
            <Logo />
            <p className="mt-4 mb-0 max-w-[340px] text-[14px] leading-relaxed text-muted">Placement prep that adapts to you. The right question, in the right amount, every day.</p>
          </div>
          <Button to="/auth">Start practising free</Button>
        </div>
        <nav aria-label="Footer" className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_COLUMNS.map(([title, links]) => (
            <div key={title}>
              <h2 className="mb-5 text-[12px] font-semibold tracking-[0.08em] text-fg uppercase">{title}</h2>
              <ul className="m-0 list-none space-y-3 p-0">
                {links.map(([to, l]) => (
                  <li key={to}><Link to={to} className="text-[14px] text-muted no-underline transition hover:text-fg">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[13px] text-muted">
          <span>© 2026 Calibr8. Money never buys rank.</span>
          <span className="flex gap-5"><Link to="/terms" className="text-muted no-underline hover:text-fg">Terms</Link><Link to="/privacy" className="text-muted no-underline hover:text-fg">Privacy</Link></span>
        </div>
        <p className="mt-4 mb-0 max-w-[720px] text-xs leading-relaxed text-subtle">All problems and explanations are original. Company tracks are labelled “style of” and are built from public patterns. Calibr8 is not affiliated with any company.</p>
      </div>
    </footer>
  );
}

/** Focus layout: strict solve, assessments, rank reveal. No rail, minimal bar. */
export function FocusLayout({ bar, children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-line bg-topbar px-4.5 py-2.5 glass">{bar}</header>
      <main id="main" tabIndex={-1} className="flex-1 px-4.5 pt-4 pb-8 focus:outline-none">{children}</main>
    </div>
  );
}
