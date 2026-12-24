import { ArrowUpRight } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cx } from '@/utils';

type Tone = 'dark' | 'light' | 'outline' | 'outline-light';

const tones: Record<Tone, string> = {
  dark: 'bg-forest text-ivory before:bg-walnut',
  light: 'bg-ivory text-charcoal before:bg-bronze',
  outline: 'text-charcoal ring-1 ring-inset ring-charcoal/45 hover:text-ivory before:bg-forest',
  'outline-light': 'text-ivory ring-1 ring-inset ring-ivory/60 hover:text-charcoal before:bg-ivory',
};

const base =
  'group/btn relative isolate inline-flex min-h-13 items-center justify-center gap-3 overflow-hidden px-7 py-3.5 text-[0.95rem] font-medium leading-tight transition-colors duration-500 ease-pane ' +
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-pane before:content-[''] hover:before:scale-y-100";

const Inner = ({ children, arrow }: { children: ReactNode; arrow: boolean }) => (
  <>
    <span>{children}</span>
    {arrow && <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-4.5 shrink-0 transition-transform duration-500 ease-pane group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />}
  </>
);

export function ButtonLink({ to, tone = 'dark', arrow = true, className, children }: { to: string; tone?: Tone; arrow?: boolean; className?: string; children: ReactNode }) {
  return <Link to={to} className={cx(base, tones[tone], className)}><Inner arrow={arrow}>{children}</Inner></Link>;
}

export function Button({ tone = 'dark', arrow = false, className, children, type = 'button', ...rest }: ComponentProps<'button'> & { tone?: Tone; arrow?: boolean }) {
  return <button type={type} className={cx(base, tones[tone], className)} {...rest}><Inner arrow={arrow}>{children}</Inner></button>;
}
