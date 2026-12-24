import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { EASE } from '@/components/animations';
import { ButtonLink } from '@/components/common';
import { primaryNav } from '@/data/navigation';
import { services } from '@/data/services';
import { site } from '@/data/site';
import { cx } from '@/utils';

const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

export function MobileMenu({ open }: { open: boolean }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <AnimatePresence onExitComplete={() => setExpanded(false)}>
      {open && (
        <motion.div
          id="mobile-menu" className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-forest text-ivory lg:hidden"
          initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease: EASE }}
        >
          <motion.nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between gap-10 pb-8 pt-28" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.18 } } }}>
            <ul>
              <motion.li variants={item} className="border-b border-ivory/20">
                <NavLink to="/" end className="block py-3.5 font-display text-[1.9rem] leading-tight">Home</NavLink>
              </motion.li>
              <motion.li variants={item} className="border-b border-ivory/20">
                <button type="button" aria-expanded={expanded} aria-controls="mobile-services" onClick={() => setExpanded((e) => !e)} className="flex w-full items-center justify-between py-3.5 text-left font-display text-[1.9rem] leading-tight">
                  Services <ChevronDown aria-hidden="true" strokeWidth={1.2} className={cx('size-7 transition-transform duration-400', expanded && 'rotate-180')} />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.ul id="mobile-services" className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                      {[{ slug: '', title: 'All services' }, ...services].map((s) => (
                        <li key={s.slug}><Link to={`/services/${s.slug}`} className="flex min-h-11 items-center text-lg text-ivory/90">{s.title}</Link></li>
                      ))}
                      <li className="h-4" />
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.li>
              {primaryNav.map((n) => (
                <motion.li key={n.to} variants={item} className="border-b border-ivory/20">
                  <NavLink to={n.to} className="block py-3.5 font-display text-[1.9rem] leading-tight">{n.label}</NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.div variants={item} className="grid gap-5">
              <ButtonLink to="/quote" tone="light">Request a Quote</ButtonLink>
              <a href={site.phones[0].href} className="flex min-h-11 items-center justify-center text-ivory/90">{site.phones[0].display}</a>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
