import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import { EASE } from '@/components/animations';
import type { Faq } from '@/types';
import { cx } from '@/utils';

export function Faqs({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="border-b border-charcoal/20">
      {items.map((f, i) => (
        <div key={f.question} className="border-t border-charcoal/20">
          <h3>
            <button type="button" id={`${id}q${i}`} aria-expanded={open === i} aria-controls={`${id}a${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-h3">
              {f.question}
              <Plus aria-hidden="true" strokeWidth={1.2} className={cx('size-6 shrink-0 text-walnut transition-transform duration-500 ease-pane', open === i && 'rotate-45')} />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`} className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                <p className="max-w-[60ch] pb-7 text-lead text-charcoal/75">{f.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
