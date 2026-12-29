import { LineReveal } from '@/components/animations';
import { site } from '@/data/site';
import { usePageTitle } from '@/hooks';

/** Working drafts so the footer links lead somewhere real. Have both reviewed before launch. */
const copy = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['This preview website', 'This version of the website does not send, store or share anything you type into its forms. Images you select stay in your browser and are cleared when you leave the page.'],
      ['When enquiries go live', 'Before the forms are connected, this page will explain what information is collected, why it is needed, how long it is kept and who can see it.'],
      ['Browser storage', 'The site stores one temporary value in your browser so that the opening animation plays only once per visit. It contains no personal information. Fonts are loaded from Google Fonts, which receives your IP address when it delivers them.'],
      ['Your rights', 'UK data protection law gives you rights over your personal information, including the right to ask for a copy, a correction or its deletion.'],
      ['Contact', `Questions about privacy can be sent to ${site.email}.`],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      ['About this website', 'The information on this website is general and is provided to introduce the services of Techno Glazing Ltd. It is not a quotation or an offer.'],
      ['Images and projects', 'Photographs, 3D visualisations and projects marked “Demonstration” are illustrative. They do not show work completed by the company.'],
      ['Quotations', 'The scope, price and terms for any work are those set out in the written quotation agreed for that project.'],
      ['Links', 'This website links to Instagram and WhatsApp. Those services have their own terms and privacy policies.'],
      ['Contact', `Questions about these terms can be sent to ${site.email}.`],
    ],
  },
} as const;

export default function Legal({ page }: { page: keyof typeof copy }) {
  const { title, sections } = copy[page];
  usePageTitle(title);
  return (
    <article className="on-dark bg-navy pb-[clamp(5rem,10vw,10rem)] pt-36 lg:pt-48">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="text-h1"><LineReveal lines={[title]} delay={0.15} /></h1>
          <p className="mt-6 inline-block bg-yellow px-4 py-2.5 font-semibold text-ink">Draft for client review</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          {sections.map(([h, t]) => <section key={h} className="border-t border-white/20 py-8"><h2 className="text-h3">{h}</h2><p className="mt-3 max-w-[62ch] break-words text-lead text-white/80">{t}</p></section>)}
        </div>
      </div>
    </article>
  );
}
