import { ClipboardCheck, Compass, FileText, Hammer, KeyRound, MessageCircle, type LucideIcon } from 'lucide-react';
import { PaneReveal, Reveal } from '@/components/animations';
import { PageHero, Picture } from '@/components/common';
import { FinalCta } from '@/components/sections/FinalCta';
import { processSteps } from '@/data/content';
import { usePageTitle } from '@/hooks';
import { cx } from '@/utils';

const icons: LucideIcon[] = [MessageCircle, Compass, ClipboardCheck, FileText, Hammer, KeyRound];

export default function Process() {
  usePageTitle('Our Process');
  return (
    <>
      <PageHero title={['How a project', 'comes together.']} image="plans" text="Six stages, each with a clear purpose. You decide when to move from one to the next." />
      <section className="bg-ivory section-y">
        <ol className="shell space-y-20 lg:space-y-36">
          {processSteps.map((s, i) => {
            const Icon = icons[i];
            const flip = i % 2 === 1;
            return (
              <li key={s.title} className="grid items-center gap-9 lg:grid-cols-12 lg:gap-8">
                <PaneReveal className={cx('aspect-[4/3] lg:row-start-1', flip ? 'pane-r lg:col-span-6 lg:col-start-7' : 'pane-l lg:col-span-6')}><Picture image={s.image} sizes="(min-width:1024px) 50vw, 100vw" /></PaneReveal>
                <Reveal className={cx('lg:row-start-1', flip ? 'lg:col-span-5' : 'lg:col-span-5 lg:col-start-8')}>
                  <div className="flex items-center justify-between border-b border-charcoal/20 pb-5 text-walnut">
                    <span className="font-display text-[clamp(3rem,2rem+3vw,5rem)] leading-none">{i + 1}</span>
                    <Icon aria-hidden="true" strokeWidth={1} className="size-10 lg:size-12" />
                  </div>
                  <h2 className="mt-7 text-h2">{s.title}</h2>
                  <p className="mt-5 max-w-[48ch] text-lead text-charcoal/80">{s.detail}</p>
                  <p className="mt-7 max-w-[48ch] border-l-2 border-bronze pl-5"><span className="font-medium">What you get: </span>{s.youGet}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>
      <FinalCta />
    </>
  );
}
