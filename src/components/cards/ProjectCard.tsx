import { ArrowUpRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Picture, SampleTag } from '@/components/common';
import type { Project } from '@/types';
import { cx } from '@/utils';

export function ProjectCard({ project, ratio = 'aspect-[4/3]', sizes }: { project: Project; ratio?: string; sizes?: string }) {
  return (
    <Link to={`/projects/${project.slug}`} className="group block" data-cursor="View">
      <div className={cx('relative overflow-hidden bg-ink', ratio)}>
        <Picture image={project.image} sizes={sizes ?? '(min-width: 1024px) 50vw, 100vw'} className="transition-[scale,opacity] duration-[1400ms] ease-pane group-hover:scale-[1.08] group-hover:opacity-80" />
        <div className="absolute left-4 top-4 flex gap-2">
          {project.isSample && <SampleTag />}
          {project.video && <SampleTag><span className="flex items-center gap-1.5"><Play className="size-3 fill-current" aria-hidden="true" />Video</span></SampleTag>}
        </div>
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-yellow transition-transform duration-700 ease-pane group-hover:scale-x-100" />
      </div>
      <div className="flex items-start justify-between gap-6 pt-5">
        <div>
          <h3 className="text-h3">{project.title}</h3>
          <p className="mt-1.5 opacity-70">{project.category}</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 pt-1.5 font-semibold">
          <span className="link-line-group">View Project</span>
          <ArrowUpRight aria-hidden="true" strokeWidth={2} className="size-4.5 text-yellow transition-transform duration-500 ease-pane group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
