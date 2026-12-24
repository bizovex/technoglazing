import { motion } from 'framer-motion';
import { LineReveal, PaneReveal, Parallax, Reveal, riseItem, Stagger } from '@/components/animations';
import { ButtonLink, PageHero, Picture } from '@/components/common';
import { FinalCta } from '@/components/sections/FinalCta';
import { usePageTitle } from '@/hooks';

const values = [
  { title: 'Listen first', text: 'The best ideas for a home usually come from the people who live in it.' },
  { title: 'Be clear', text: 'Scope, sequence and cost explained in plain English, before work begins.' },
  { title: 'Make it last', text: 'Materials and fixings chosen for years of use, not only for the first day.' },
  { title: 'Leave it right', text: 'Clean edges, working doors and a proper look round together at the end.' },
];

export default function About() {
  usePageTitle('About Us');
  return (
    <>
      <PageHero title={['Built, glazed and', 'finished with care.']} image="living-open" tall text="Techno Glazing Ltd is a UK company working across construction, glazing and interiors." />

      <section className="bg-ivory section-y">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <h2 className="text-h2 lg:col-span-6"><LineReveal lines={['A home is one', 'thing, not a list', 'of trades.']} /></h2>
          <Reveal className="space-y-6 text-lead text-charcoal/80 lg:col-span-5 lg:col-start-8">
            <p>A new window changes the light in a kitchen. The kitchen changes how you use the room beside it. Storage decides whether either one stays tidy. We work across all of it, so each decision is made with the next one in mind.</p>
            <p>Our work covers kitchens, wardrobes, interior design, glazing, shutters, garage roofing, construction and storage. You can bring us a single room or a whole house.</p>
          </Reveal>
        </div>
        <div className="shell mt-16 grid grid-cols-12 gap-3 sm:gap-5 lg:mt-24">
          <PaneReveal className="pane-l col-span-12 aspect-[4/3] sm:col-span-7 sm:aspect-auto sm:h-[clamp(24rem,48vw,44rem)]"><Picture image="kitchen-dark-oak" sizes="(min-width:640px) 58vw, 100vw" /></PaneReveal>
          <PaneReveal delay={0.12} className="pane-r col-span-12 aspect-[4/3] sm:col-span-5 sm:mt-24 sm:aspect-auto sm:h-[clamp(24rem,48vw,44rem)]"><Picture image="corner-glazing" sizes="(min-width:640px) 42vw, 100vw" /></PaneReveal>
        </div>
      </section>

      <section className="bg-forest text-ivory section-y">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-h2"><LineReveal lines={['Our vision is simple:', 'homes that feel right', 'to live in.']} /></h2>
            <Reveal><p className="mt-8 max-w-[44ch] text-lead text-ivory/85">We want people to notice the light, the space and the ease of a room before they notice the work that went into it.</p></Reveal>
          </div>
          <Stagger className="lg:col-span-5 lg:col-start-8">
            {values.map((v) => (
              <motion.div key={v.title} variants={riseItem} className="border-t border-ivory/25 py-7 last:border-b">
                <h3 className="text-h3">{v.title}</h3>
                <p className="mt-2 max-w-[46ch] text-ivory/80">{v.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-beige section-y">
        <div className="shell grid items-center gap-14 lg:grid-cols-12">
          <Parallax className="pane-r aspect-[4/5] lg:col-span-5"><Picture image="joiner" sizes="(min-width:1024px) 42vw, 100vw" /></Parallax>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="text-h2"><LineReveal lines={['Quality you can', 'run a hand along.']} /></h2>
            <Reveal className="mt-8 space-y-6 text-lead text-charcoal/80">
              <p>Workmanship is easiest to judge up close. Mitres that meet, doors that hang level, glass that sits square in its frame. These are small things, and they are where the time goes.</p>
              <p>Before handover we walk through the finished work with you, so anything that needs attention is seen and dealt with together.</p>
              <ButtonLink to="/process" className="mt-4">See How We Work</ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>
      <FinalCta image="terrace-night" />
    </>
  );
}
