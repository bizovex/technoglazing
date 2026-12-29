import { LineReveal, PaneReveal, Parallax, Reveal } from '@/components/animations';
import { ButtonLink, Picture } from '@/components/common';
import { processSteps } from '@/data/content';
import { services } from '@/data/services';

const facts = [
  ['Services under one roof', String(services.length)],
  ['Stages from enquiry to handover', String(processSteps.length)],
  ['Before work begins', 'A written quotation'],
];

export function AboutIntro() {
  return (
    <section id="introduction" className="on-dark relative bg-navy section-y">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal><p className="eyebrow mb-6 text-yellow">About Techno Glazing</p></Reveal>
          <h2 className="text-h2"><LineReveal lines={['Glazing, joinery', 'and building work,', 'planned as one.']} /></h2>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-[48ch] text-lead text-white/80">We bring construction, glazing and interior work together, so the parts of your home that belong together are planned together. It means fewer gaps between trades, and a finish that feels considered throughout.</p>
            <dl className="mt-10 border-b border-white/20">
              {facts.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 border-t border-white/20 py-4">
                  <dt className="text-white/75">{k}</dt><dd className="text-right font-display text-h3 font-bold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9"><ButtonLink to="/about">About Us</ButtonLink></div>
          </Reveal>
        </div>
        <div className="grid grid-cols-5 gap-3 sm:gap-4 lg:col-span-5 lg:col-start-8">
          <PaneReveal className="col-span-3 aspect-[3/5]"><Parallax className="h-full w-full"><Picture image="living-glazed" sizes="(min-width:1024px) 24vw, 60vw" /></Parallax></PaneReveal>
          <PaneReveal className="col-span-2 mt-16 aspect-[2/5]" delay={0.15}><Parallax className="h-full w-full" amount={12}><Picture image="kitchen-walnut" sizes="(min-width:1024px) 18vw, 40vw" /></Parallax></PaneReveal>
        </div>
      </div>
    </section>
  );
}
