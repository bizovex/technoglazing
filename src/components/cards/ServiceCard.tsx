import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { riseItem, Tilt } from '@/components/animations';
import { Picture } from '@/components/common';
import type { Service } from '@/types';
import { cx } from '@/utils';

export function ServiceCard({ service, className, ratio = 'aspect-[4/5]', sizes, compact }: { service: Service; compact?: boolean; className?: string; ratio?: string; sizes?: string }) {
  return (
    <motion.article variants={riseItem} className={className}>
      <Link to={`/services/${service.slug}`} className="group block">
        <Tilt max={2.5} className="transition-shadow duration-500 group-hover:shadow-lift">
          <div className={cx('overflow-hidden bg-beige', ratio)}>
            <Picture image={service.image} sizes={sizes ?? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'} alt="" className="transition-transform duration-[1200ms] ease-pane group-hover:scale-[1.06]" />
          </div>
        </Tilt>
        <div className="flex items-start justify-between gap-5 pt-4 sm:pt-5">
          <div>
            <h3 className={cx('text-h3', compact && 'max-sm:text-[1.2rem]')}>{service.title}</h3>
            <p className={cx('mt-2 max-w-[38ch] text-charcoal/75', compact && 'max-sm:hidden')}>{service.short}</p>
            <span className="link-line-group mt-2 inline-block font-medium text-forest sm:mt-3">View details</span>
          </div>
          <span aria-hidden="true" className={cx(compact ? 'max-sm:hidden' : '', 'grid size-11 shrink-0 place-items-center overflow-hidden ring-1 ring-charcoal/25 transition-colors duration-500 group-hover:bg-forest group-hover:text-ivory group-hover:ring-forest')}>
            <ArrowUpRight strokeWidth={1.4} className="size-5 transition-transform duration-500 ease-pane group-hover:rotate-45" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
