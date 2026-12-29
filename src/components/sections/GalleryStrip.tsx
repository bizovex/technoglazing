import { Play } from 'lucide-react';
import { useState } from 'react';
import { Parallax, Reveal } from '@/components/animations';
import { Picture, SectionHeading } from '@/components/common';
import { Lightbox } from '@/components/common/Lightbox';
import { gallery } from '@/data/content';
import { cx } from '@/utils';

const ratios = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[3/4]'];

/** Masonry gallery with a full-screen viewer. Items come from data/content.ts. */
export function GalleryStrip() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <section className="on-dark bg-ink section-y">
      <div className="shell">
        <SectionHeading eyebrow="Gallery" lines={['A closer look.']} text="Illustrative images and 3D visualisations. Select one to view it full screen." />
        <ul className="mt-14 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {gallery.map((g, i) => (
            <li key={g.caption} className="mb-3 break-inside-avoid sm:mb-5">
              <Reveal delay={(i % 3) * 0.1}>
                <button type="button" onClick={() => setIndex(i)} data-cursor={g.type === 'video' ? 'Play' : 'Open'} className={cx('group relative block w-full overflow-hidden bg-charcoal', ratios[i % ratios.length])} aria-label={`Open ${g.type}: ${g.caption}`}>
                  <Parallax className="h-full w-full" amount={6}><Picture image={g.type === 'image' ? g.image : g.poster} sizes="(min-width: 1024px) 33vw, 50vw" className="transition-transform duration-[1300ms] ease-pane group-hover:scale-110" /></Parallax>
                  {g.type === 'video' && <span className="absolute inset-0 grid place-items-center"><span className="grid size-16 place-items-center rounded-full bg-yellow text-ink"><Play className="size-6 translate-x-0.5 fill-current" /></span></span>}
                  <span className="absolute inset-x-0 bottom-0 translate-y-full bg-yellow p-3 text-left text-sm font-semibold text-ink transition-transform duration-500 ease-pane group-hover:translate-y-0 group-focus-visible:translate-y-0 max-sm:hidden">{g.caption}</span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox items={gallery} index={index} onChange={setIndex} />
    </section>
  );
}
