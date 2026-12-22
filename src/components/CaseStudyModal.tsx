import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

export function CaseStudyModal({
  project,
  projects,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('');

  useEffect(() => {
    if (project) {
      const initialAccent = project.architecture.nodes.find((n) => n.accent);
      setSelectedNodeId(initialAccent?.id ?? project.architecture.nodes[0]?.id ?? '');
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = projects.findIndex((p) => p.id === project.id);
        const next = projects[(idx + 1) % projects.length];
        if (next) onSelectProject(next.id);
      } else if (e.key === 'ArrowLeft') {
        const idx = projects.findIndex((p) => p.id === project.id);
        const prev = projects[(idx - 1 + projects.length) % projects.length];
        if (prev) onSelectProject(prev.id);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, projects, onClose, onSelectProject]);

  if (!project) return null;

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#263140] bg-[#0D1117]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#1F2833] px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E9BAD]">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.context}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.timeframe}</span>
            </div>
            <h2
              id="case-study-title"
              className="mt-1.5 text-xl font-semibold tracking-tight text-[#F1F5F9] sm:text-2xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2833] text-[#B7C3D4] transition-colors hover:border-[#2D3A4B] hover:bg-[#151B23] hover:text-[#F1F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <p className="max-w-3xl text-[15px] leading-relaxed text-[#CBD5E1]">{project.summary}</p>

          {project.metricsNote && (
            <p className="mt-3 font-mono text-xs tabular-nums text-[#22D3EE]">
              {project.metricsNote}
            </p>
          )}

          {/* Interactive Architecture Diagram */}
          <div className="mt-6">
            <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#F1F5F9]">System Architecture</h3>
              <span className="text-xs text-[#8E9BAD]">
                Select any node to inspect its responsibility
              </span>
            </div>
            <ArchitectureDiagram
              caption={project.architecture.caption}
              viewBoxWidth={project.architecture.viewBoxWidth}
              viewBoxHeight={project.architecture.viewBoxHeight}
              nodes={project.architecture.nodes}
              edges={project.architecture.edges}
              mode="interactive"
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
            />
          </div>

          {/* Highlights */}
          <div className="mt-7 border-t border-[#1F2833] pt-6">
            <h3 className="text-sm font-semibold text-[#F1F5F9]">Engineering Highlights</h3>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-[#B7C3D4]">
              {project.highlights.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack & Repository */}
          <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#1F2833] pt-5 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xs font-medium text-[#8E9BAD]">Technologies Used</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E2E8F0]">
                {project.stack.join(' · ')}
              </p>
            </div>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#22D3EE] px-4 py-2 text-sm font-semibold text-[#090B0E] transition-colors hover:bg-[#67E8F9] whitespace-nowrap"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Footer Prev / Next */}
        <div className="flex items-center justify-between gap-4 border-t border-[#1F2833] bg-[#0A0D12] px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={() => prevProject && onSelectProject(prevProject.id)}
            className="inline-flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-[#B7C3D4] transition-colors hover:bg-[#151B23] hover:text-[#F1F5F9]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate max-w-[160px] sm:max-w-[240px]">
              {prevProject?.title.split(' — ')[0]}
            </span>
          </button>

          <span className="hidden font-mono text-xs tabular-nums text-[#8E9BAD] sm:inline">
            {currentIdx + 1} / {projects.length}
          </span>

          <button
            type="button"
            onClick={() => nextProject && onSelectProject(nextProject.id)}
            className="inline-flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-[#B7C3D4] transition-colors hover:bg-[#151B23] hover:text-[#F1F5F9]"
          >
            <span className="truncate max-w-[160px] sm:max-w-[240px]">
              {nextProject?.title.split(' — ')[0]}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
