import { ArrowUpRight, Maximize2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (projectId: string) => void;
  featured?: boolean;
}

export function ProjectCard({ project, onInspect, featured = false }: ProjectCardProps) {
  return (
    <article
      className={`group flex h-full flex-col rounded-xl border border-[#1F2833] bg-[#10141A] p-5 transition-[border-color,background-color] duration-150 hover:border-[#2D3A4B] hover:bg-[#121820] sm:p-6 ${
        featured ? 'lg:col-span-1' : ''
      }`}
    >
      {/* Unboxed Metadata Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E9BAD]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#22D3EE]">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.context}</span>
        </div>
        <span className="font-mono tabular-nums">{project.timeframe}</span>
      </div>

      {/* Title & Subtitle */}
      <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#F1F5F9] sm:text-xl">
        <button
          type="button"
          onClick={() => onInspect(project.id)}
          className="text-left transition-colors group-hover:text-[#22D3EE]"
        >
          {project.title}
        </button>
      </h3>

      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#B7C3D4]">{project.summary}</p>

      {/* Compact Architecture Schematic Preview */}
      <div
        className="mt-5 cursor-pointer"
        onClick={() => onInspect(project.id)}
        aria-hidden="true"
      >
        <ArchitectureDiagram
          caption={project.architecture.caption}
          viewBoxWidth={project.architecture.viewBoxWidth}
          viewBoxHeight={project.architecture.viewBoxHeight}
          nodes={project.architecture.nodes}
          edges={project.architecture.edges}
          mode="compact"
        />
      </div>

      {/* Bottom Stack & Actions pushed neatly to bottom */}
      <div className="mt-auto pt-5">
        <p className="text-xs leading-relaxed text-[#8E9BAD]">
          {project.stack.slice(0, 6).join(' · ')}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F2833] pt-4">
          <button
            type="button"
            onClick={() => onInspect(project.id)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F1F5F9] whitespace-nowrap transition-colors hover:text-[#22D3EE]"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#22D3EE]" />
            <span>Inspect Architecture</span>
          </button>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#B7C3D4] whitespace-nowrap transition-colors hover:text-[#F1F5F9]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-xs text-[#8E9BAD]">{project.sourceLabel}</span>
          )}
        </div>
      </div>
    </article>
  );
}
