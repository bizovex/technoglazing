import { motion } from 'framer-motion';
import { Hammer, KeyRound, MessagesSquare, Ruler, ScanEye } from 'lucide-react';
import { LineReveal, PaneReveal, riseItem, Stagger } from '@/components/animations';
import { Picture } from '@/components/common';

const reasons = [
  { icon: Hammer, title: 'Quality Workmanship', text: 'Joints, edges and finishes that hold up to a close look and to daily use.' },
  { icon: ScanEye, title: 'Attention to Detail', text: 'The shadow gap, the handle height, the way a door meets the floor.' },
  { icon: Ruler, title: 'Bespoke Solutions', text: 'Drawn and made for your room, not adapted from a standard size.' },
  { icon: MessagesSquare, title: 'Customer-Focused Service', text: 'Plain answers, realistic options and updates without having to chase.' },
  { icon: KeyRound, title: 'Professional Delivery', text: 'An agreed scope, a sensible sequence and a proper handover.' },
];

export function WhyChooseUs() {
  return (
    <section className="bg-beige section-y">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-h2"><LineReveal lines={['Good work shows', 'in the details.']} /></h2>
            <PaneReveal className="pane-l mt-10 aspect-[5/4] lg:mt-14 lg:aspect-[4/5] lg:max-h-[58vh] lg:w-full"><Picture image="joiner" sizes="(min-width:1024px) 40vw, 100vw" /></PaneReveal>
          </div>
        </div>
        <Stagger className="lg:col-span-6 lg:col-start-7">
          {reasons.map(({ icon: Icon, title, text }) => (
            <motion.div key={title} variants={riseItem} className="group grid grid-cols-[3rem_1fr] gap-x-5 border-t border-charcoal/20 py-9 last:border-b sm:grid-cols-[5rem_1fr] lg:py-12">
              <Icon aria-hidden="true" strokeWidth={1.1} className="mt-1 size-8 text-walnut transition-transform duration-700 ease-pane group-hover:-translate-y-1 sm:size-9" />
              <div>
                <h3 className="text-h3">{title}</h3>
                <p className="mt-3 max-w-[44ch] text-lead text-charcoal/75">{text}</p>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
