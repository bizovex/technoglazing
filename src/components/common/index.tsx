import type { ReactNode } from 'react';
import { LineReveal, Parallax, Reveal } from '@/components/animations';
import { cx } from '@/utils';
import { Picture } from './Picture';

export { Button, ButtonLink } from './Button';
export { Lightbox } from './Lightbox';
export { Logo } from './Logo';
export { Picture } from './Picture';
export { InstagramIcon, WhatsAppIcon } from './BrandIcons';

export function SectionHeading({ lines, text, className, light, action }: { lines: string[]; text?: string; className?: string; light?: boolean; action?: ReactNode }) {
  return (
    <div className={cx('grid items-end gap-x-12 gap-y-6 lg:grid-cols-12', className)}>
      <h2 className="text-h2 lg:col-span-7"><LineReveal lines={lines} /></h2>
      {(text || action) && (
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
          {text && <p className={cx('max-w-[38ch] text-lead', light ? 'text-ivory/85' : 'text-charcoal/80')}>{text}</p>}
          {action && <div className="mt-6">{action}</div>}
        </Reveal>
      )}
    </div>
  );
}

/** Marks demonstration content so it can never be mistaken for completed company work. */
export const SampleTag = ({ children = 'Sample', className }: { children?: ReactNode; className?: string }) => (
  <span className={cx('inline-block bg-ivory px-2.5 py-1 text-[0.8rem] font-medium leading-none text-charcoal', className)}>{children}</span>
);

export function PageHero({ title, text, image, children, tall }: { title: string[]; text?: string; image: string; children?: ReactNode; tall?: boolean }) {
  return (
    <section className={cx('relative isolate flex items-end overflow-hidden bg-charcoal text-ivory', tall ? 'min-h-[88svh]' : 'min-h-[74svh]')}>
      <Parallax className="absolute inset-0 -z-20" amount={5}><Picture image={image} eager /></Parallax>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(34_37_34/.88),rgb(34_37_34/.35)_55%,rgb(34_37_34/.5))]" />
      <div className="shell pb-14 pt-44 sm:pb-20">
        <h1 className="max-w-[16ch] text-h1"><LineReveal lines={title} delay={0.25} /></h1>
        {(text || children) && (
          <Reveal delay={0.55} className="mt-7 max-w-[52ch]">
            {text && <p className="text-lead text-ivory/90">{text}</p>}
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
