import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LineReveal, Reveal } from '@/components/animations';
import { Button, Picture } from '@/components/common';
import { DemoNotice } from '@/components/forms/DemoNotice';
import { ChoiceField, SelectField, TextArea, TextField } from '@/components/forms/fields';
import { ImageUpload, type Upload } from '@/components/forms/ImageUpload';
import { useForm } from '@/components/forms/useForm';
import { getService, services } from '@/data/services';
import { site } from '@/data/site';
import { usePageTitle } from '@/hooks';
import { checks, formatPostcode } from '@/utils/validation';

export default function Quote() {
  usePageTitle('Request a Quote');
  const [params] = useSearchParams();
  const [done, setDone] = useState(false);
  const [files, setFiles] = useState<Upload[]>([]);
  const form = useForm(
    { name: '', email: '', phone: '', postcode: '', service: getService(params.get('service') ?? '')?.slug ?? '', description: '', contact: 'Phone' } as Record<'name' | 'email' | 'phone' | 'postcode' | 'service' | 'description' | 'contact', string>,
    { name: checks.name, email: checks.email, phone: checks.phone, postcode: checks.postcode, service: checks.required('Choose the service you need.'), description: checks.minLength(20, 'Tell us a little more about the project (at least 20 characters).') },
  );
  const v = form.values;
  const serviceName = v.service === 'not-sure' ? 'Not sure yet' : getService(v.service)?.title ?? '';

  return (
    <section className="bg-ivory pb-[clamp(5rem,10vw,10rem)] pt-32 lg:pt-44">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h1 className="text-h1"><LineReveal lines={['Tell us about', 'your project.']} delay={0.2} /></h1>
            <Reveal delay={0.4}>
              <p className="mt-6 max-w-[42ch] text-lead text-charcoal/80">Share what you can. Rough ideas and approximate sizes are fine. Quotations are free.</p>
              <p className="mt-6">Prefer to talk? <a className="link-line font-medium" href={site.phones[0].href}>{site.phones[0].display}</a></p>
              <div className="pane-l mt-10 hidden h-[42vh] overflow-hidden lg:block"><Picture image="gable-exterior" sizes="40vw" eager /></div>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          {done ? (
            <DemoNotice
              onReset={() => { form.reset(); setFiles([]); setDone(false); }}
              rows={[['Name', v.name], ['Email', v.email], ['Phone', v.phone], ['Postcode', formatPostcode(v.postcode)], ['Service', serviceName], ['Contact by', v.contact], ['Images', files.length ? `${files.length} selected` : ''], ['Project', v.description]]}
            />
          ) : (
            <Reveal delay={0.3}>
              <form ref={form.formRef} noValidate onSubmit={(e) => { e.preventDefault(); if (form.validate()) setDone(true); }} className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
                <TextField label="Full name" autoComplete="name" className="sm:col-span-2" {...form.field('name')} />
                <TextField label="Email" type="email" inputMode="email" autoComplete="email" {...form.field('email')} />
                <TextField label="UK phone number" type="tel" inputMode="tel" autoComplete="tel" {...form.field('phone')} />
                <TextField label="UK postcode" autoComplete="postal-code" autoCapitalize="characters" {...form.field('postcode')} />
                <SelectField label="Service required" {...form.field('service')}>
                  <option value="">Select a service</option>
                  {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
                  <option value="not-sure">Not sure yet</option>
                </SelectField>
                <TextArea label="Project description" hint="What would you like to change, and roughly how big is the space?" className="sm:col-span-2" {...form.field('description')} />
                <div className="sm:col-span-2"><ChoiceField label="Preferred contact method" name="contact" options={['Phone', 'Email', 'WhatsApp']} value={v.contact} onChange={(x) => form.set('contact', x)} /></div>
                <div className="sm:col-span-2"><ImageUpload value={files} onChange={setFiles} /></div>
                <div className="sm:col-span-2">
                  <Button type="submit" arrow className="w-full sm:w-auto">Request a Free Quote</Button>
                  <p className="mt-4 text-[0.95rem] text-charcoal/75">Preview version: this form checks your details but does not send them.</p>
                </div>
              </form>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
