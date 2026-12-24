import { PageHero } from '@/components/common';
import { FinalCta } from '@/components/sections/FinalCta';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { usePageTitle } from '@/hooks';

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageHero title={['Eight services.', 'One standard.']} image="glazed-wall" text="From structural openings to the drawer beside your bed. Take one service on its own, or let us plan several as one project." />
      <section className="bg-ivory section-y"><div className="shell"><h2 className="sr-only">All services</h2><ServicesGrid /></div></section>
      <FinalCta />
    </>
  );
}
