import { Link } from 'react-router';
import { cn } from '@/lib/utils';

export function Logo({ className, compact }) {
  return (
    <Link to="/" aria-label="Calibr8 home" className={cn('inline-flex items-center gap-2 font-display text-[17px] font-semibold tracking-[-0.04em] whitespace-nowrap text-fg no-underline', className)}>
      <span className="grid size-7 place-items-center rounded-full bg-fg font-mono text-[14px] font-bold text-bg">8</span>
      <span className={cn(compact && 'max-sm:hidden')}>calibr8</span>
    </Link>
  );
}
