import { LineReveal, PaneReveal, Reveal } from '@/components/animations';
import { ButtonLink, Picture } from '@/components/common';

export function AboutIntro() {
  return (
    <section id="introduction" className="relative bg-ivory section-y">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:col-span-7">
          <PaneReveal className="pane-l aspect-[3/5]"><Picture image="living-glazed" sizes="(min-width:1024px) 28vw, 50vw" /></PaneReveal>
          <PaneReveal className="pane-r aspect-[3/5]" delay={0.14}><Picture image="kitchen-walnut" sizes="(min-width:1024px) 28vw, 50vw" /></PaneReveal>
        </div>
        <div className="lg:col-span-5 lg:pl-8">
          <Reveal><p className="mb-6 flex items-center gap-4 font-medium text-walnut"><span aria-hidden="true" className="h-px w-12 bg-bronze" />About Techno Glazing</p></Reveal>
          <h2 className="text-h2"><LineReveal lines={['One team, from', 'the first opening to', 'the last fitting.']} /></h2>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-[46ch] text-lead text-charcoal/80">We bring construction, glazing and interior work together, so the parts of your home that belong together are planned together. It means fewer gaps between trades, and a finish that feels considered throughout.</p>
            <ButtonLink to="/about" tone="outline" className="mt-9">Learn More</ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
