import { Check, Gem } from 'lucide-react';
import { HEALTH_LABEL, LEVEL_LABEL } from '@/config';
import { cn } from '@/lib/utils';

const tagTones = {
  default: 'bg-fill border-line text-muted',
  accent: 'bg-accent/10 border-accent/25 text-accent-text',
  easy: 'bg-easy/10 border-easy/20 text-easy',
  medium: 'bg-medium/10 border-medium/20 text-medium',
  hard: 'bg-hard/10 border-hard/20 text-hard',
  strict: 'bg-danger-bg border-danger/20 text-danger',
  ok: 'bg-success-bg border-success/20 text-success',
  warn: 'bg-warn-bg border-warn/20 text-warn',
  solid: 'bg-fg border-0 text-bg',
};

export function Tag({ tone = 'default', className, children, ...rest }) {
  return (
    <span className={cn('inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-pill border px-2.5 text-xs font-medium', tagTones[tone], className)} {...rest}>
      {children}
    </span>
  );
}

const diffBars = { easy: 1, medium: 2, hard: 3 };
/** Difficulty as signal bars + label (colour is never the only cue). */
export function DiffTag({ difficulty, className }) {
  const n = diffBars[difficulty] ?? 0;
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-fg', className)}>
      <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[5, 8, 11].map((h, i) => <i key={h} className={cn('w-[3px] rounded-[1px]', i < n ? `bg-${difficulty}` : 'bg-fill-2')} style={{ height: h }} />)}
      </span>
      {LEVEL_LABEL[difficulty] ?? difficulty}
    </span>
  );
}

const healthColor = { good: 'bg-good', better: 'bg-better', weak: 'bg-weak', none: 'bg-none' };
/** Topic health: always colour + text label, never colour alone. */
export function Status({ health, label, className }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-[12.5px] font-semibold text-muted', className)}>
      <span className={cn('size-[9px] shrink-0 rounded-full', healthColor[health])} style={{ boxShadow: `0 0 0 3px color-mix(in srgb, var(--${health}) 22%, transparent)` }} aria-hidden="true" />
      {label ?? HEALTH_LABEL[health]}
    </span>
  );
}

export function HealthLegend({ className }) {
  return (
    <div className={cn('flex flex-wrap gap-4 text-xs', className)}>
      {Object.keys(HEALTH_LABEL).map((h) => <Status key={h} health={h} />)}
    </div>
  );
}

export function TierBadge({ tier = 'Spark', className }) {
  return (
    <span className={cn('inline-flex items-center gap-2 rounded-pill border border-line bg-fill py-0.5 pr-3 pl-0.5 text-[13px] font-medium', `tier-gem-${tier.toLowerCase()}`, className)}>
      <span className="grid size-6 rotate-45 place-items-center rounded-[8px] text-white" style={{ background: 'var(--tier-c)' }}>
        <Gem size={13} className="-rotate-45" aria-hidden="true" />
      </span>
      {tier}
    </span>
  );
}

export function Verified({ className, label = 'Verified strict solve' }) {
  return (
    <span className={cn('inline-grid size-[18px] place-items-center rounded-full bg-accent align-[-3px] text-white', className)} title={label} role="img" aria-label={label}>
      <Check size={11} strokeWidth={3.2} aria-hidden="true" />
    </span>
  );
}

export function Coin({ size = 18, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-grid shrink-0 place-items-center rounded-full align-[-3px] font-extrabold text-[#5a3d00]', className)}
      style={{ width: size, height: size, fontSize: size * 0.55, background: 'radial-gradient(circle at 35% 30%, #fff3b0, #f5b301 55%, #b07800)', boxShadow: 'inset 0 -1px 0 rgba(0,0,0,.25)' }}
    >
      c
    </span>
  );
}

export function Avatar({ initials, size = 40, className, style, ...rest }) {
  return (
    <span
      className={cn('inline-grid shrink-0 place-items-center rounded-full bg-accent/18 font-semibold text-accent-text no-underline ring-1 ring-accent/25', className)}
      style={{ width: size, height: size, fontSize: size * 0.36, ...style }}
      {...rest}
    >
      {initials}
    </span>
  );
}

export function Kbd({ children }) {
  return <kbd className="inline-block min-w-[22px] rounded-[6px] border border-b-2 border-line-strong bg-card-2 px-1.5 text-center font-mono text-xs">{children}</kbd>;
}
