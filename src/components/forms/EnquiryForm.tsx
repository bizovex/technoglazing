import { useState } from 'react';
import { Button } from '@/components/common';
import { checks } from '@/utils/validation';
import { DemoNotice } from './DemoNotice';
import { TextArea, TextField } from './fields';
import { useForm } from './useForm';

/** Short enquiry form used on the Contact page and in the closing section of other pages. Demo only. */
export function EnquiryForm() {
  const [done, setDone] = useState(false);
  const form = useForm({ name: '', email: '', phone: '', message: '' } as Record<'name' | 'email' | 'phone' | 'message', string>, {
    name: checks.name, email: checks.email, phone: (v) => (v.trim() ? checks.phone(v) : undefined), message: checks.minLength(10, 'Enter a short message (at least 10 characters).'),
  });
  const v = form.values;
  if (done) return <DemoNotice onReset={() => { form.reset(); setDone(false); }} rows={[['Name', v.name], ['Email', v.email], ['Phone', v.phone], ['Message', v.message]]} />;
  return (
    <form ref={form.formRef} noValidate onSubmit={(e) => { e.preventDefault(); if (form.validate()) setDone(true); }} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
      <TextField label="Full name" autoComplete="name" className="sm:col-span-2" {...form.field('name')} />
      <TextField label="Email" type="email" inputMode="email" autoComplete="email" {...form.field('email')} />
      <TextField label="Phone" optional type="tel" inputMode="tel" autoComplete="tel" {...form.field('phone')} />
      <TextArea label="Message" className="sm:col-span-2" {...form.field('message')} />
      <div className="sm:col-span-2">
        <Button type="submit" arrow tone="ink" className="ring-1 ring-inset ring-white/30">Send Enquiry</Button>
        <p className="mt-4 text-[0.95rem] opacity-75">Preview version: this form checks your details but does not send them.</p>
      </div>
    </form>
  );
}
