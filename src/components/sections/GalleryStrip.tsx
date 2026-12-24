import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import { Reveal } from '@/components/animations';
import { Lightbox, Picture, SectionHeading } from '@/components/common';
import { gallery } from '@/data/content';
import { cx } from '@/utils';

const widths = ['w-[78vw] sm:w-[46rem]', 'w-[78vw] sm:w-[34rem]', 'w-[62vw] sm:w-[24rem]'];
const arrow = 'grid size-13 place-items-center ring-1 ring-charcoal/40 transition-colors duration-300 hover:bg-forest hover:text-ivory';

export function GalleryStrip() {
  const [index, setIndex] = useState<number | null>(null);
  const track = useRef<HTMLUListElement>(null);
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.7, behavior: 'smooth' });
  return (
    <section className="overflow-hidden bg-beige section-y">
      <div className="shell">
        <SectionHeading
          lines={['A closer look.']} text="Select any image or video to view it full screen."
          action={<div className="flex gap-2.5"><button type="button" onClick={() => scroll(-1)} className={arrow} aria-label="Scroll gallery back"><ArrowLeft strokeWidth={1.4} /></button><button type="button" onClick={() => scroll(1)} className={arrow} aria-label="Scroll gallery forward"><ArrowRight strokeWidth={1.4} /></button></div>}
        />
      </div>
      <Reveal className="mt-14">
        <ul ref={track} className="no-scrollbar flex snap-x snap-proximity gap-3 overflow-x-auto scroll-px-[clamp(1.25rem,4.5vw,5rem)] px-[clamp(1.25rem,4.5vw,5rem)] sm:gap-5">
          {gallery.map((g, i) => (
            <li key={g.caption} className={cx('shrink-0 snap-start', widths[i % 3])}>
              <button type="button" onClick={() => setIndex(i)} className="group relative block h-[58vw] w-full overflow-hidden sm:h-[30rem]" aria-label={`Open ${g.type}: ${g.caption}`}>
                <Picture image={g.type === 'image' ? g.image : g.poster} sizes="(min-width: 640px) 46rem, 80vw" className="transition-transform duration-[1300ms] ease-pane group-hover:scale-105" />
                {g.type === 'video' && <span className="absolute inset-0 grid place-items-center"><span className="grid size-18 place-items-center bg-ivory text-charcoal transition-transform duration-500 ease-pane group-hover:scale-110"><Play className="size-6 translate-x-0.5 fill-current" strokeWidth={1} /></span></span>}
              </button>
              <p className="mt-3 text-charcoal/75">{g.caption}</p>
            </li>
          ))}
        </ul>
      </Reveal>
      <Lightbox items={gallery} index={index} onChange={setIndex} />
    </section>
  );
}
