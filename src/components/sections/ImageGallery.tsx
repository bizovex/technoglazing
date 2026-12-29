import { Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { PaneReveal } from '@/components/animations';
import { Picture } from '@/components/common';
import { Lightbox } from '@/components/common/Lightbox';
import { images } from '@/data/images';
import type { GalleryItem } from '@/types';
import { cx } from '@/utils';

/** Editorial image grid with lightbox, used on service and project pages. */
export function ImageGallery({ keys }: { keys: string[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const items: GalleryItem[] = keys.map((k) => ({ type: 'image', image: k, caption: images[k]?.alt ?? '' }));
  const spans = keys.length === 4 ? ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'] : ['md:col-span-12', 'md:col-span-6', 'md:col-span-6'];
  const heights = keys.length === 4 ? ['', '', '', ''] : ['md:h-[clamp(24rem,46vw,46rem)]', '', ''];
  return (
    <>
      <ul className="grid gap-3 sm:gap-5 md:grid-cols-12">
        {keys.map((k, i) => (
          <li key={k} className={cx(spans[i] ?? 'md:col-span-6')}>
            <PaneReveal className={cx('aspect-[4/3] md:aspect-auto', heights[i] || 'md:h-[clamp(20rem,34vw,34rem)]')}>
              <button type="button" data-cursor="Open" onClick={() => setIndex(i)} className="group relative block h-full w-full overflow-hidden" aria-label={`Open image: ${images[k]?.alt}`}>
                <Picture image={k} sizes="(min-width:768px) 58vw, 100vw" className="transition-transform duration-[1300ms] ease-pane group-hover:scale-105" />
                <span aria-hidden="true" className="absolute bottom-4 right-4 grid size-11 translate-y-2 place-items-center bg-yellow text-ink opacity-0 transition-all duration-500 ease-pane group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 strokeWidth={1.4} className="size-4.5" /></span>
              </button>
            </PaneReveal>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={index} onChange={setIndex} />
    </>
  );
}
