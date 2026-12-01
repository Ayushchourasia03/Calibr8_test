import { Link } from 'react-router';
import { cn } from '@/lib/utils';

const pads = { none: 'p-0 overflow-hidden', sm: 'p-4', md: 'p-5 sm:p-6' };

/**
 * variant: default | feature (glowing gradient) | danger | success
 * Pass `to` to make the whole card a link with a hover lift.
 */
export function Card({ as: As = 'section', variant = 'default', pad = 'md', to, className, children, ...rest }) {
  const cls = cn(
    'relative min-w-0 rounded-lg border border-line bg-card shadow-card',
    pads[pad],
    variant === 'feature' && 'border-line-strong bg-[image:var(--grad-soft)]',
    variant === 'danger' && 'border-danger/35',
    variant === 'success' && 'border-success/35',
    to && 'block text-inherit no-underline transition duration-150 hover:border-line-strong hover:bg-card-2',
    className,
  );
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  return <As className={cls} {...rest}>{children}</As>;
}

export function CardHead({ title, children, as: H = 'h2', className, sub }) {
  return (
    <div className={cn('mb-3 flex items-start justify-between gap-3', className)}>
      <div className="min-w-0">
        <H className={cn('m-0 font-medium', H === 'h2' ? 'text-[17px]' : 'text-[15px]')}>{title}</H>
        {sub && <p className="mt-1 mb-0 text-[13px] text-muted">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

export function Eyebrow({ children, className, icon: I }) {
  return (
    <div className={cn('mb-1.5 inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-muted', className)}>
      {I && <I size={14} aria-hidden="true" />}
      {children}
    </div>
  );
}

export function IconBox({ children, grad, size = 'md', className }) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center',
        size === 'lg' ? 'size-12 rounded-[14px]' : size === 'sm' ? 'size-8 rounded-[9px]' : 'size-10 rounded-[11px]',
        grad ? 'bg-accent text-white' : 'border border-line bg-fill text-fg',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Stat({ label, value, delta, note, down, className, size = 'md' }) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-0.5', className)}>
      <span className="text-[13px] text-muted">{label}</span>
      <span className={cn('font-display font-medium tracking-[-0.04em] tabular-nums', size === 'sm' ? 'text-xl' : 'text-[32px] leading-tight')}>{value}</span>
      {delta && <span className={cn('font-mono text-xs', down ? 'text-danger' : 'text-success')}>{delta}</span>}
      {note && <span className="text-[13px] text-muted">{note}</span>}
    </div>
  );
}
