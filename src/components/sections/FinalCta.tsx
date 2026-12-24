import { LineReveal, Parallax, Reveal } from '@/components/animations';
import { ButtonLink, Picture } from '@/components/common';

export function FinalCta({ image = 'gable-interior' }: { image?: string }) {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-charcoal text-ivory">
      <Parallax className="absolute inset-0 -z-20"><Picture image={image} alt="" /></Parallax>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-charcoal/62" />
      <div className="shell section-y text-center">
        <h2 className="text-h1"><LineReveal lines={['Ready to Transform', 'Your Space?']} /></h2>
        <Reveal delay={0.2} className="mt-11 flex flex-col justify-center gap-3 min-[480px]:flex-row">
          <ButtonLink to="/quote" tone="light">Request a Free Quote</ButtonLink>
          <ButtonLink to="/contact" tone="outline-light" arrow={false}>Contact Our Team</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
