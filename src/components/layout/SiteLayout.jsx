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
      <a href="#main" className="fixed -top-16 left-4 z-100 rounded-pill bg-accent px-4 py-2.5 font-semibold text-on-accent no-underline focus:top-3">Skip to content</a>
      <header className="sticky top-3 z-30 mx-auto mt-3 flex h-[62px] w-[min(1180px,calc(100%-24px))] items-center gap-4 rounded-pill border border-line bg-topbar pr-2.5 pl-5 shadow-glow glass">
        <Logo />
        <nav aria-label="Primary" className="ml-auto flex gap-1 max-md:hidden">
          {[['/#how', 'How it works'], ['/#scoring', 'Scoring'], ['/#modes', 'Modes'], ['/tracks', 'Tracks'], ['/rankings', 'Rankings']].map(([to, l]) => (
            <Link key={to} to={to} className="rounded-pill px-3.5 py-2 text-sm font-medium text-fg no-underline hover:bg-fill">{l}</Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <ThemeToggle />
          {me ? (
            <Button size="sm" to="/today">Open app</Button>
          ) : (
            <>
              <Button size="sm" variant="ghost" to="/auth?mode=login">Log in</Button>
              <Button size="sm" to="/auth">Get started</Button>
            </>
          )}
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

export function SiteFooter() {
  const col = (title, links) => (
    <div>
      <h4 className="mb-2 text-[13px] text-fg">{title}</h4>
      <ul className="m-0 list-none space-y-1 p-0">
        {links.map(([to, l]) => <li key={to}><Link to={to} className="text-muted no-underline hover:text-fg">{l}</Link></li>)}
      </ul>
    </div>
  );
  return (
    <footer className="mt-16 border-t border-line px-[8vw] pt-8 pb-12 text-[13px] text-muted">
      <div className="grid gap-6 md:grid-cols-[2fr_1fr_1fr_1fr] max-md:grid-cols-2">
        <div className="max-md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-[320px]">Get better quietly. The right question, in the right amount, every day.</p>
          <p className="text-xs">Company tracks are labelled “style of” and are built from public patterns. Calibr8 is not affiliated with any company.</p>
        </div>
        {col('Product', [['/today', 'Today'], ['/problems', 'Problems'], ['/library', 'Library'], ['/tracks', 'Tracks']])}
        {col('Community', [['/rankings', 'Rankings'], ['/profile', 'Profiles'], ['/store', 'Store']])}
        {col('Trust', [['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/privacy#strict', 'Strict-mode data']])}
      </div>
      <p className="mt-6 text-xs">© 2026 Calibr8. Money never buys rank.</p>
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
