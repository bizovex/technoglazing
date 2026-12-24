import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, Logo, WhatsAppIcon } from '@/components/common';
import { footerNav, legalNav } from '@/data/navigation';
import { services } from '@/data/services';
import { site } from '@/data/site';

const Col = ({ title, children, className }: { title: string; children: ReactNode; className?: string }) => (
  <div className={className}>
    <h2 className="mb-4 font-display text-xl">{title}</h2>
    <ul className="text-ivory/80">{children}</ul>
  </div>
);
const Item = ({ to, children }: { to: string; children: ReactNode }) => (
  <li><Link to={to} className="inline-flex min-h-10 items-center transition-colors hover:text-ivory"><span className="link-line">{children}</span></Link></li>
);

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="shell grid gap-14 pb-12 pt-20 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-4">
          <Logo variant="full" className="h-44 w-auto" />
          <p className="mt-8 max-w-[34ch] text-lead text-ivory/85">{site.description}</p>
          <div className="mt-7 flex gap-3">
            <a href={site.instagram.href} target="_blank" rel="noreferrer" aria-label="Instagram (opens in a new tab)" className="grid size-12 place-items-center ring-1 ring-ivory/35 transition-colors duration-300 hover:bg-ivory hover:text-charcoal"><InstagramIcon className="size-5" /></a>
            <a href={site.whatsapp.href} target="_blank" rel="noreferrer" aria-label="WhatsApp (opens in a new tab)" className="grid size-12 place-items-center ring-1 ring-ivory/35 transition-colors duration-300 hover:bg-ivory hover:text-charcoal"><WhatsAppIcon className="size-5" /></a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 md:gap-x-8 lg:col-span-8 lg:pl-10">
          <Col title="Explore">{footerNav.map((n) => <Item key={n.to} to={n.to}>{n.label}</Item>)}</Col>
          <Col title="Services">{services.map((s) => <Item key={s.slug} to={`/services/${s.slug}`}>{s.title}</Item>)}</Col>
          <Col title="Contact" className="col-span-2 md:col-span-1">
            {site.phones.map((p) => <li key={p.href}><a href={p.href} className="inline-flex min-h-10 items-center hover:text-ivory"><span className="link-line">{p.display}</span></a></li>)}
            <li><a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center break-all hover:text-ivory"><span className="link-line">{site.email}</span></a></li>
            {site.address.lines.map((l) => <li key={l} className="py-2">{l}</li>)}
            <li className="py-2">{site.area}</li>
          </Col>
        </div>
      </div>
      <div className="shell">
        <div className="flex flex-col gap-x-10 gap-y-4 border-t border-ivory/20 py-8 text-[0.9rem] text-ivory/75 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="md:max-w-[46ch]">Photography is illustrative and does not show completed company projects.</p>
          <ul className="flex flex-wrap gap-x-7">
            {legalNav.map((n) => <li key={n.to}><Link to={n.to} className="inline-flex min-h-10 items-center hover:text-ivory"><span className="link-line">{n.label}</span></Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
