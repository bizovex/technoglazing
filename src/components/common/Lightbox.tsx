import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { EASE } from '@/components/animations';
import { images, imageSrc, imageSrcSet } from '@/data/images';
import { useDialog } from '@/hooks';
import type { GalleryItem } from '@/types';
import { trapFocus } from '@/utils';

interface Props { items: GalleryItem[]; index: number | null; onChange: (i: number | null) => void }

const round = 'grid size-12 place-items-center text-ivory ring-1 ring-ivory/40 transition-colors duration-300 hover:bg-ivory hover:text-charcoal';

export function Lightbox({ items, index, onChange }: Props) {
  const open = index !== null;
  const close = useCallback(() => onChange(null), [onChange]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touch = useRef(0);
  useDialog(open, close);

  const go = useCallback((d: number) => { if (index !== null) onChange((index + d + items.length) % items.length); }, [index, items.length, onChange]);

  useEffect(() => {
    if (open) { opener.current = document.activeElement as HTMLElement; closeRef.current?.focus(); }
    else opener.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, go]);

  const item = index === null ? null : items[index];
  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onKeyDown={trapFocus}
          className="fixed inset-0 z-[90] flex flex-col bg-charcoal/97 text-ivory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}
        >
          <div className="flex items-center justify-between gap-4 p-4 sm:p-6">
            <p className="text-sm tabular-nums text-ivory/80" aria-live="polite">{index! + 1} of {items.length}</p>
            <button ref={closeRef} type="button" onClick={close} className={round} aria-label="Close viewer"><X strokeWidth={1.4} /></button>
          </div>
          <div className="relative min-h-0 flex-1 px-4 sm:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={index} className="grid h-full place-items-center" initial={{ opacity: 0, scale: 0.975 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} onClick={(e) => e.target === e.currentTarget && close()}>
                {item.type === 'image'
                  ? <img src={imageSrc(item.image)} srcSet={imageSrcSet(item.image)} sizes="90vw" alt={images[item.image]?.alt ?? item.caption} className="max-h-full max-w-full object-contain" />
                  : <video src={item.src} poster={imageSrc(item.poster)} controls autoPlay muted loop playsInline className="max-h-full max-w-full" aria-label={item.caption} />}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between gap-6 p-4 sm:p-6">
            <p className="max-w-xl text-ivory/90">{item.caption}</p>
            {items.length > 1 && (
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => go(-1)} className={round} aria-label="Previous"><ChevronLeft strokeWidth={1.4} /></button>
                <button type="button" onClick={() => go(1)} className={round} aria-label="Next"><ChevronRight strokeWidth={1.4} /></button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
