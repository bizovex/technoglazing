import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { EASE } from '@/components/animations';
import { Picture } from '@/components/common';
import { services } from '@/data/services';
import { cx } from '@/utils';

/** Desktop dropdown. Opens on hover, click or keyboard; the photograph follows the highlighted service. */
export function ServicesMenu({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const { pathname } = useLocation();
  const current = pathname.startsWith('/services');

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => onOpenChange(open), [open, onOpenChange]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const hover = (v: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(v), v ? 60 : 180);
  };

  return (
    <div
      ref={root} onPointerEnter={hover(true)} onPointerLeave={hover(false)}
      onBlur={(e) => { if (e.relatedTarget && !root.current?.contains(e.relatedTarget as Node)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); button.current?.focus(); } }}
    >
      <button ref={button} type="button" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen((o) => !o)} className="flex min-h-11 items-center gap-1.5">
        <span className={cx('link-line', (open || current) && '[background-size:100%_1px]')}>Services</span>
        <ChevronDown aria-hidden="true" strokeWidth={1.5} className={cx('size-4 transition-transform duration-400', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu" className="absolute inset-x-0 top-full border-t border-charcoal/12 bg-ivory text-charcoal shadow-lift"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="shell grid grid-cols-12 gap-10 py-10">
              <div className="col-span-8 flex flex-col justify-between gap-8">
                <ul className="grid grid-cols-2 gap-x-10">
                  {services.map((s, i) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group block border-b border-charcoal/15 py-3.5">
                        <span className={cx('block font-display text-[1.35rem] leading-tight transition-transform duration-500 ease-pane group-hover:translate-x-2', active === i && 'text-walnut')}>{s.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="link-line w-fit font-medium">View all services</Link>
              </div>
              <div className="pane-r relative col-span-4 h-80 overflow-hidden bg-beige">
                <AnimatePresence initial={false}>
                  <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55, ease: EASE }}>
                    <Picture image={services[active].image} sizes="400px" alt="" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
