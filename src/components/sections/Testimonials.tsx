import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { EASE, PaneReveal } from '@/components/animations';
import { Picture } from '@/components/common';
import { testimonials } from '@/data/content';

const nav = 'grid size-13 place-items-center ring-1 ring-charcoal/40 transition-colors duration-300 hover:bg-forest hover:text-ivory';

export function Testimonials() {
  const [[i, dir], set] = useState<[number, number]>([0, 1]);
  const go = (d: number) => set([(i + d + testimonials.length) % testimonials.length, d]);
  const t = testimonials[i];
  return (
    <section className="bg-ivory section-y" aria-label="Customer reviews">
      <div className="shell grid items-stretch gap-12 lg:grid-cols-12">
        <PaneReveal className="pane-l hidden min-h-[34rem] lg:col-span-4 lg:block"><Picture image="lounge-green" sizes="33vw" /></PaneReveal>
        <div className="flex flex-col justify-between gap-12 lg:col-span-7 lg:col-start-6">
          <div className="min-h-[21rem] sm:min-h-[19rem]" aria-live="polite">
            <h2 className="mb-10 text-h3 text-walnut">In our customers’ words</h2>
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure key={i} custom={dir} variants={{ in: (d: number) => ({ opacity: 0, x: d * 40 }), on: { opacity: 1, x: 0 }, out: (d: number) => ({ opacity: 0, x: d * -30 }) }} initial="in" animate="on" exit="out" transition={{ duration: 0.5, ease: EASE }}>
                <blockquote className="font-display text-[clamp(1.6rem,1.2rem+1.7vw,2.75rem)] leading-[1.25]">{t.quote}</blockquote>
                <figcaption className="mt-8"><span className="block font-medium">{t.name}</span><span className="text-charcoal/75">{t.context}</span></figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-charcoal/20 pt-7">
            <p className="max-w-[36ch] text-[0.95rem] text-charcoal/75">{t.isPlaceholder ? 'Placeholder text. Genuine customer reviews will be added here.' : `${i + 1} of ${testimonials.length}`}</p>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => go(-1)} className={nav} aria-label="Previous review"><ArrowLeft strokeWidth={1.4} /></button>
              <button type="button" onClick={() => go(1)} className={nav} aria-label="Next review"><ArrowRight strokeWidth={1.4} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
