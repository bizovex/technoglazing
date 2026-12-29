import { AnimatePresence, m } from 'framer-motion';
import { useState } from 'react';
import { EASE, LineReveal, PaneReveal, riseItem, Stagger } from '@/components/animations';
import { Picture } from '@/components/common';
import { cx } from '@/utils';

const reasons = [
  { title: 'Quality workmanship', text: 'Joints, edges and finishes that hold up to a close look and to daily use.', image: 'joiner' },
  { title: 'Attention to detail', text: 'The shadow gap, the handle height, the way a door meets the floor.', image: 'timber-doors' },
  { title: 'Bespoke solutions', text: 'Drawn and made for your room, not adapted from a standard size.', image: 'shelving-room' },
  { title: 'Customer-focused service', text: 'Plain answers, realistic options and updates without having to chase.', image: 'signing' },
  { title: 'Professional delivery', text: 'An agreed scope, a sensible sequence and a proper handover.', image: 'plans' },
];

export function WhyChooseUs() {
  const [active, setActive] = useState(0);
  return (
    <section className="on-dark bg-ink section-y">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-6 text-yellow">Why Techno Glazing</p>
            <h2 className="text-h2"><LineReveal lines={['Good work shows', 'in the details.']} /></h2>
            <PaneReveal className="mt-10 aspect-[5/4] lg:max-h-[52vh] lg:w-full">
              <AnimatePresence initial={false}>
                <m.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}>
                  <Picture image={reasons[active].image} sizes="(min-width:1024px) 40vw, 100vw" />
                </m.div>
              </AnimatePresence>
            </PaneReveal>
          </div>
        </div>
        <Stagger className="lg:col-span-6 lg:col-start-7">
          {reasons.map((r, i) => (
            <m.div key={r.title} variants={riseItem} onPointerEnter={() => setActive(i)} onViewportEnter={() => setActive(i)} viewport={{ margin: '-45% 0px -45% 0px' }} className="border-t border-white/20 py-9 last:border-b lg:py-14">
              <h3 className={cx('text-[clamp(1.8rem,1.2rem+2vw,3rem)] leading-[1.05] tracking-[-0.025em] transition-colors duration-500', active === i ? 'text-yellow' : 'text-white')}>{r.title}</h3>
              <p className="mt-4 max-w-[44ch] text-lead text-white/75">{r.text}</p>
            </m.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
