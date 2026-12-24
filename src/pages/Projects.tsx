import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { EASE } from '@/components/animations';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { PageHero } from '@/components/common';
import { FinalCta } from '@/components/sections/FinalCta';
import { projectCategories, projects } from '@/data/projects';
import { usePageTitle } from '@/hooks';
import { cx } from '@/utils';

/** Heights repeat down the two columns to give an uneven, editorial edge. */
const ratios = ['aspect-[4/3]', 'aspect-[4/5]', 'aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[4/3]'];

export default function Projects() {
  usePageTitle('Our Projects');
  const [params, setParams] = useSearchParams();
  const active = projectCategories.find((c) => c === params.get('category')) ?? 'All Projects';
  const list = active === 'All Projects' ? projects : projects.filter((p) => p.category === active);
  const columns = [list.filter((_, i) => i % 2 === 0), list.filter((_, i) => i % 2 === 1)];

  return (
    <>
      <PageHero title={['Rooms, details', 'and whole houses.']} image="house-timber-dusk" text="These are sample concepts using illustrative photography. Completed Techno Glazing projects will take their place." />
      <section className="bg-ivory section-y">
        <div className="shell">
          <h2 className="sr-only">Project gallery</h2>
          <div className="-mx-[clamp(1.25rem,4.5vw,5rem)] border-b border-charcoal/20">
            <div role="group" aria-label="Filter projects by category" className="no-scrollbar flex gap-7 overflow-x-auto px-[clamp(1.25rem,4.5vw,5rem)] lg:gap-10">
              {projectCategories.map((c) => (
                <button key={c} type="button" aria-pressed={active === c} onClick={() => setParams(c === 'All Projects' ? {} : { category: c }, { replace: true, preventScrollReset: true })} className={cx('relative min-h-14 shrink-0 whitespace-nowrap text-lg transition-colors duration-300', active === c ? 'text-charcoal' : 'text-charcoal/65 hover:text-charcoal')}>
                  {c}
                  {active === c && <motion.span layoutId="filter-line" className="absolute inset-x-0 bottom-0 h-0.5 bg-forest" transition={{ duration: 0.5, ease: EASE }} />}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{list.length} projects shown</p>
          <LayoutGroup>
            <div className="mt-14 grid gap-x-8 md:grid-cols-2 lg:gap-x-12">
              {columns.map((col, c) => (
                <div key={c} className={cx('flex flex-col gap-y-14 lg:gap-y-20', c === 1 && 'mt-14 md:mt-28')}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    {col.map((p) => (
                      <motion.div key={p.slug} layout layoutId={p.slug} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.6, ease: EASE }}>
                        <ProjectCard project={p} ratio={ratios[projects.indexOf(p) % ratios.length]} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </LayoutGroup>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
