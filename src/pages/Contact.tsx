import { Mail, MapPin, Phone } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { LineReveal, Reveal } from '@/components/animations';
import { Button, ButtonLink, InstagramIcon, Logo, PageHero, WhatsAppIcon } from '@/components/common';
import { DemoNotice } from '@/components/forms/DemoNotice';
import { TextArea, TextField } from '@/components/forms/fields';
import { useForm } from '@/components/forms/useForm';
import { site } from '@/data/site';
import { usePageTitle } from '@/hooks';
import { checks } from '@/utils/validation';

const Row = ({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) => (
  <li className="grid grid-cols-[2.75rem_1fr] border-t border-charcoal/20 py-6 last:border-b">
    <span className="pt-1 text-walnut">{icon}</span>
    <div><h3 className="font-sans! font-medium">{title}</h3><div className="mt-1 flex flex-col items-start text-lead text-charcoal/80 [&_a]:inline-flex [&_a]:min-h-10 [&_a]:items-center [&_a]:break-all">{children}</div></div>
  </li>
);
const Ext = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noreferrer"><span className="link-line">{children}</span><span className="sr-only"> (opens in a new tab)</span></a>;
const ico = 'size-6';

export default function Contact() {
  usePageTitle('Contact Us');
  const [done, setDone] = useState(false);
  const form = useForm({ name: '', email: '', phone: '', message: '' } as Record<'name' | 'email' | 'phone' | 'message', string>, {
    name: checks.name, email: checks.email, phone: (v) => (v.trim() ? checks.phone(v) : undefined), message: checks.minLength(10, 'Enter a short message (at least 10 characters).'),
  });
  const v = form.values;
  return (
    <>
      <PageHero title={['Let’s talk about', 'your space.']} image="lounge-green" text="Call, message or write. Whichever is easiest for you." />
      <section className="bg-ivory section-y">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="text-h2">Contact details</h2>
            <ul className="mt-9">
              <Row icon={<Phone strokeWidth={1.2} className={ico} />} title="Phone">{site.phones.map((p) => <a key={p.href} href={p.href}><span className="link-line">{p.display}</span></a>)}</Row>
              <Row icon={<WhatsAppIcon className={ico} />} title="WhatsApp"><Ext href={site.whatsapp.href}>{site.whatsapp.display}</Ext></Row>
              <Row icon={<Mail strokeWidth={1.2} className={ico} />} title="Email"><a href={`mailto:${site.email}`}><span className="link-line">{site.email}</span></a></Row>
              <Row icon={<InstagramIcon className={ico} />} title="Instagram"><Ext href={site.instagram.href}>{site.instagram.handle}</Ext></Row>
              <Row icon={<MapPin strokeWidth={1.2} className={ico} />} title="Address">{site.address.lines.map((l) => <span key={l}>{l}</span>)}<span>{site.area}</span></Row>
            </ul>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            {done ? (
              <DemoNotice onReset={() => { form.reset(); setDone(false); }} rows={[['Name', v.name], ['Email', v.email], ['Phone', v.phone], ['Message', v.message]]} />
            ) : (
              <Reveal delay={0.1}>
                <h2 className="text-h2">Send an enquiry</h2>
                <form ref={form.formRef} noValidate onSubmit={(e) => { e.preventDefault(); if (form.validate()) setDone(true); }} className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2">
                  <TextField label="Full name" autoComplete="name" className="sm:col-span-2" {...form.field('name')} />
                  <TextField label="Email" type="email" inputMode="email" autoComplete="email" {...form.field('email')} />
                  <TextField label="Phone" optional type="tel" inputMode="tel" autoComplete="tel" {...form.field('phone')} />
                  <TextArea label="Message" className="sm:col-span-2" {...form.field('message')} />
                  <div className="sm:col-span-2">
                    <Button type="submit" arrow className="w-full sm:w-auto">Send Enquiry</Button>
                    <p className="mt-4 text-[0.95rem] text-charcoal/75">Preview version: this form checks your details but does not send them.</p>
                  </div>
                </form>
              </Reveal>
            )}
          </div>
        </div>
      </section>
      <section className="bg-beige" aria-label="Map">
        {site.mapEmbedUrl ? (
          <iframe src={site.mapEmbedUrl} title="Map showing the Techno Glazing Ltd address" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[60vh] w-full border-0" />
        ) : (
          <div className="relative isolate grid min-h-[60vh] place-items-center overflow-hidden">
            <svg aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full text-walnut/30" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 600" fill="none" stroke="currentColor">
              <path strokeWidth="10" d="M-20 430C190 390 300 470 480 380S780 250 1220 300M330-20c30 180 90 250 150 400s60 160 70 240M860-20c-40 130-20 230 10 300s70 210 60 340" />
              <path strokeWidth="3" d="M-20 150C140 170 260 120 370 130M430 250C560 200 700 210 850 180M-20 280C120 260 260 300 410 270M560 340C580 420 640 520 660 620M700 270C720 180 690 80 700-20M880 250C1000 220 1100 160 1220 170M910 420C1010 400 1120 430 1220 410M180 420C190 480 170 540 190 620M120 160C130 220 110 330 130 420M1040 200C1060 280 1040 360 1060 420" />
              <path className="text-forest/25" stroke="currentColor" strokeWidth="26" d="M-20 540C260 500 420 590 640 530S1010 480 1220 540" />
            </svg>
            <Reveal className="pane-r mx-5 bg-ivory p-9 text-center shadow-lift sm:p-12">
              <Logo className="mx-auto h-16 w-auto text-forest" />
              <h2 className="mt-6 text-h3"><LineReveal lines={['Map coming soon']} /></h2>
              <p className="mx-auto mt-2 max-w-[30ch] text-charcoal/75">A Google Map will appear here once the business address is confirmed.</p>
              <ButtonLink to="/quote" className="mt-7">Request a Quote</ButtonLink>
            </Reveal>
          </div>
        )}
      </section>
    </>
  );
}
