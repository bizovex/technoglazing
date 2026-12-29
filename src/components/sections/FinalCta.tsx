import { LineReveal, Reveal } from '@/components/animations';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { ButtonLink } from '@/components/common';
import { site } from '@/data/site';

/** Closing section: a light pane with the offer on the left and a short enquiry form on the right. */
export function FinalCta() {
  return (
    <section className="on-light bg-paper section-y">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-h1"><LineReveal lines={['Start with', 'a free quote.']} /></h2>
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-[40ch] text-lead opacity-80">Tell us about the space you would like to change. Rough ideas and approximate sizes are fine.</p>
            <ul className="mt-8 text-lead font-semibold">
              {site.phones.map((p) => <li key={p.href}><a href={p.href} className="inline-flex min-h-11 items-center"><span className="link-line">{p.display}</span></a></li>)}
              <li><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-all"><span className="link-line">{site.email}</span></a></li>
            </ul>
            <div className="mt-8"><ButtonLink to="/quote" tone="ghost-dark">Send photos and details</ButtonLink></div>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.15}><EnquiryForm /></Reveal>
      </div>
    </section>
  );
}
