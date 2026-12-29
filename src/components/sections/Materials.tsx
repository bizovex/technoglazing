import { PaneReveal, Parallax, Reveal } from '@/components/animations';
import { Picture, SectionHeading } from '@/components/common';
import { cx } from '@/utils';

const materials = [
  { title: 'Timber', text: 'Walnut and oak for joinery, shelving and doors. Warm to touch, and better with age.', image: 'niche-storage', ratio: 'aspect-[3/4]', offset: '' },
  { title: 'Glass', text: 'Openings planned for daylight, views and comfort, with frames aligned to the room.', image: 'corner-glazing', ratio: 'aspect-[4/5]', offset: 'md:mt-24' },
  { title: 'Light', text: 'Concealed strips, pendants and lamps at different heights, so a room works at any hour.', image: 'wardrobe-dark', ratio: 'aspect-square', offset: 'md:mt-10' },
];

export function Materials() {
  return (
    <section className="on-dark bg-navy section-y">
      <div className="shell">
        <SectionHeading eyebrow="Materials" lines={['What your rooms', 'are made of.']} />
        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6 lg:mt-20 lg:gap-10">
          {materials.map((m, i) => (
            <li key={m.title} className={m.offset}>
              <PaneReveal delay={i * 0.12} className={cx(m.ratio)}><Parallax className="h-full w-full" amount={9}><Picture image={m.image} sizes="(min-width:768px) 33vw, 100vw" /></Parallax></PaneReveal>
              <Reveal delay={i * 0.12}>
                <h3 className="mt-5 text-h3">{m.title}</h3>
                <p className="mt-2 max-w-[38ch] text-white/75">{m.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
