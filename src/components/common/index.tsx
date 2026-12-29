import type { ReactNode } from 'react';
import { LineReveal, Parallax, Reveal } from '@/components/animations';
import { cx } from '@/utils';
import { Picture } from './Picture';

export { Button, ButtonLink } from './Button';
export { Logo } from './Logo';
export { Picture } from './Picture';
export { InstagramIcon, WhatsAppIcon } from './BrandIcons';

export function SectionHeading({ lines, eyebrow, text, className, action }: { lines: string[]; eyebrow?: string; text?: string; className?: string; action?: ReactNode }) {
  return (
    <div className={cx('grid items-end gap-x-12 gap-y-6 lg:grid-cols-12', className)}>
      <div className="lg:col-span-7">
        {eyebrow && <Reveal><p className="eyebrow mb-6 text-(--accent)">{eyebrow}</p></Reveal>}
        <h2 className="text-h2"><LineReveal lines={lines} /></h2>
      </div>
      {(text || action) && (
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
          {text && <p className="max-w-[40ch] text-lead opacity-80">{text}</p>}
          {action && <div className="mt-6">{action}</div>}
        </Reveal>
      )}
    </div>
  );
}

/** Marks demonstration content so it can never be mistaken for completed company work. */
export const SampleTag = ({ children = 'Demonstration', className }: { children?: ReactNode; className?: string }) => (
  <span className={cx('inline-block bg-yellow px-2.5 py-1.5 text-[0.8rem] font-semibold leading-none text-ink', className)}>{children}</span>
);

export function PageHero({ title, eyebrow, text, image, children, tall }: { title: string[]; eyebrow?: string; text?: string; image: string; children?: ReactNode; tall?: boolean }) {
  return (
    <section className={cx('on-dark relative isolate flex items-end overflow-hidden bg-ink', tall ? 'min-h-[92svh]' : 'min-h-[78svh]')}>
      <div className="absolute inset-0 -z-20 motion-safe:animate-[heroZoom_2.4s_cubic-bezier(.22,.8,.2,1)_both]">
        <Parallax className="h-full w-full" amount={7}><Picture image={image} eager /></Parallax>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-navy)_2%,rgb(8_9_11/.55)_45%,rgb(8_9_11/.45))]" />
      <div className="shell pb-14 pt-44 sm:pb-20">
        {eyebrow && <Reveal delay={0.2}><p className="eyebrow mb-6 text-yellow">{eyebrow}</p></Reveal>}
        <h1 className="max-w-[14ch] text-h1"><LineReveal lines={title} delay={0.3} /></h1>
        {(text || children) && (
          <Reveal delay={0.6} className="mt-7 max-w-[52ch]">
            {text && <p className="text-lead text-white/90">{text}</p>}
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
