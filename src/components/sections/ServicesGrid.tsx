import { Stagger } from '@/components/animations';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { services } from '@/data/services';
import { cx } from '@/utils';

/** Editorial rhythm: 7/5, then thirds, then 5/7 style spans. Falls back to equal thirds for extra services. */
const layout = [
  { span: 'lg:col-span-7', ratio: 'aspect-[4/3] lg:aspect-auto lg:h-[36rem]', sizes: '(min-width:1024px) 58vw, 100vw' },
  { span: 'lg:col-span-5', ratio: 'aspect-[4/3] lg:aspect-auto lg:h-[36rem]', sizes: '(min-width:1024px) 42vw, 100vw' },
];

export function ServicesGrid() {
  return (
    <Stagger className="grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
      {services.map((s, i) => {
        // On phones the first and last services lead; the rest sit in compact pairs.
        const wide = i === 0 || (i === services.length - 1 && i % 2 === 1);
        return <ServiceCard key={s.slug} service={s} compact={!wide} className={cx(wide && 'max-sm:col-span-2', layout[i]?.span ?? 'lg:col-span-4')} ratio={cx(!wide && 'max-sm:aspect-[4/5]!', layout[i]?.ratio ?? 'aspect-[4/3] sm:aspect-[4/5]')} sizes={layout[i]?.sizes} />;
      })}
    </Stagger>
  );
}
