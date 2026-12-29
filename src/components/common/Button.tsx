import { ArrowUpRight } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Magnetic } from '@/components/animations';
import { cx } from '@/utils';

type Tone = 'primary' | 'ghost' | 'ghost-dark' | 'ink';

const tones: Record<Tone, string> = {
  primary: 'bg-yellow text-ink before:bg-white',
  ghost: 'text-white ring-2 ring-inset ring-white/55 before:bg-white hover:text-ink',
  'ghost-dark': 'text-ink ring-2 ring-inset ring-ink/55 before:bg-ink hover:text-white',
  ink: 'bg-ink text-white before:bg-navy-2',
};

const base =
  'group/btn relative isolate inline-flex min-h-13 w-full items-center justify-center gap-3 overflow-hidden px-7 py-3.5 text-[0.97rem] font-semibold leading-tight transition-colors duration-500 ease-pane ' +
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-pane before:content-[''] hover:before:scale-y-100";

const Inner = ({ children, arrow }: { children: ReactNode; arrow: boolean }) => (
  <>
    <span>{children}</span>
    {arrow && <ArrowUpRight aria-hidden="true" strokeWidth={2} className="size-4.5 shrink-0 transition-transform duration-500 ease-pane group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1" />}
  </>
);

export function ButtonLink({ to, tone = 'primary', arrow = true, className, children }: { to: string; tone?: Tone; arrow?: boolean; className?: string; children: ReactNode }) {
  return <Magnetic><Link to={to} className={cx(base, tones[tone], className)}><Inner arrow={arrow}>{children}</Inner></Link></Magnetic>;
}

export function Button({ tone = 'primary', arrow = false, className, children, type = 'button', ...rest }: ComponentProps<'button'> & { tone?: Tone; arrow?: boolean }) {
  return <Magnetic><button type={type} className={cx(base, tones[tone], className)} {...rest}><Inner arrow={arrow}>{children}</Inner></button></Magnetic>;
}
