import { m } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EASE } from '@/components/animations';
import { InstagramIcon, Logo, WhatsAppIcon } from '@/components/common';
import { footerNav, legalNav } from '@/data/navigation';
import { services } from '@/data/services';
import { site } from '@/data/site';

const Col = ({ title, children, className }: { title: string; children: ReactNode; className?: string }) => (
  <div className={className}>
    <h2 className="mb-4 text-lg text-yellow">{title}</h2>
    <ul className="text-white/80">{children}</ul>
  </div>
);
const Item = ({ to, children }: { to: string; children: ReactNode }) => (
  <li><Link to={to} className="inline-flex min-h-10 items-center transition-[color,translate] duration-300 hover:translate-x-1 hover:text-white"><span className="link-line">{children}</span></Link></li>
);
const social = 'grid size-12 place-items-center ring-1 ring-white/35 transition-colors duration-300 hover:bg-yellow hover:text-ink hover:ring-yellow';

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-ink">
      <div className="shell grid gap-14 pb-12 pt-20 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-4">
          <Logo variant="full" className="h-40 w-auto" />
          <p className="mt-8 max-w-[34ch] text-lead text-white/85">{site.description}</p>
          <div className="mt-7 flex gap-3">
            <a href={site.instagram.href} target="_blank" rel="noreferrer" aria-label="Instagram (opens in a new tab)" className={social}><InstagramIcon className="size-5" /></a>
            <a href={site.whatsapp.href} target="_blank" rel="noreferrer" aria-label="WhatsApp (opens in a new tab)" className={social}><WhatsAppIcon className="size-5" /></a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 md:gap-x-8 lg:col-span-8 lg:pl-10">
          <Col title="Explore">{footerNav.map((n) => <Item key={n.to} to={n.to}>{n.label}</Item>)}</Col>
          <Col title="Services">{services.map((s) => <Item key={s.slug} to={`/services/${s.slug}`}>{s.title}</Item>)}</Col>
          <Col title="Contact" className="col-span-2 md:col-span-1">
            {site.phones.map((p) => <li key={p.href}><a href={p.href} className="inline-flex min-h-10 items-center hover:text-white"><span className="link-line">{p.display}</span></a></li>)}
            <li><a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center break-all hover:text-white"><span className="link-line">{site.email}</span></a></li>
            {site.address.lines.map((l) => <li key={l} className="py-2">{l}</li>)}
            <li className="py-2">{site.area}</li>
          </Col>
        </div>
      </div>
      <p aria-hidden="true" className="shell whitespace-nowrap text-center font-display text-[11.4vw] font-extrabold leading-[0.95] tracking-[-0.045em] min-[1536px]:text-[10.9rem]">
        {['Techno', 'Glazing'].map((w, i) => (
          <span key={w} className="inline-block overflow-hidden align-top">
            <m.span className={i ? 'inline-block text-yellow' : 'inline-block pr-[0.22em]'} initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}>{w}</m.span>
          </span>
        ))}
      </p>
      <div className="shell">
        <div className="flex flex-col gap-x-10 gap-y-4 border-t border-white/20 py-8 text-[0.9rem] text-white/75 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="md:max-w-[52ch]">Photography and 3D visualisations are illustrative and do not show completed company projects.</p>
          <ul className="flex flex-wrap items-center gap-x-7">
            {legalNav.map((n) => <li key={n.to}><Link to={n.to} className="inline-flex min-h-10 items-center hover:text-white"><span className="link-line">{n.label}</span></Link></li>)}
            <li><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="grid size-11 place-items-center ring-1 ring-white/35 hover:bg-yellow hover:text-ink" aria-label="Back to top"><ArrowUp className="size-4.5" /></button></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
