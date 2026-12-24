import { ArrowUpRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Picture, SampleTag } from '@/components/common';
import type { Project } from '@/types';
import { cx } from '@/utils';

export function ProjectCard({ project, ratio = 'aspect-[4/3]', shape, light, sizes }: { project: Project; ratio?: string; shape?: string; light?: boolean; sizes?: string }) {
  return (
    <Link to={`/projects/${project.slug}`} className="group block">
      <div className={cx('relative overflow-hidden bg-charcoal/20', ratio, shape)}>
        <Picture image={project.image} sizes={sizes ?? '(min-width: 1024px) 50vw, 100vw'} className="transition-transform duration-[1400ms] ease-pane group-hover:scale-[1.05]" />
        <div className="absolute left-4 top-4 flex gap-2">
          {project.isSample && <SampleTag />}
          {project.video && <SampleTag><span className="flex items-center gap-1.5"><Play className="size-3 fill-current" aria-hidden="true" />Video</span></SampleTag>}
        </div>
      </div>
      <div className="flex items-start justify-between gap-6 pt-5">
        <div>
          <h3 className="text-h3">{project.title}</h3>
          <p className={cx('mt-1.5', light ? 'text-ivory/80' : 'text-charcoal/75')}>{project.category}</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 pt-1.5 font-medium">
          <span className="link-line-group">View Project</span>
          <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-4.5 transition-transform duration-500 ease-pane group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
