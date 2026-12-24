import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { PortfolioImage } from './PortfolioImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectLightbox({
  project,
  projects,
  onClose,
  onSelect,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const currentIndex = projects.findIndex((p) => p.id === project.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && projects.length > 1) {
        const next = projects[(currentIndex + 1) % projects.length];
        onSelect(next);
      } else if (e.key === 'ArrowLeft' && projects.length > 1) {
        const prev = projects[(currentIndex - 1 + projects.length) % projects.length];
        onSelect(prev);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projects, onClose, onSelect]);

  if (!project) return null;

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject =
    projects.length > 1 ? projects[(currentIndex - 1 + projects.length) % projects.length] : null;
  const nextProject =
    projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D11]/75 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] dark:bg-[#12151C] text-[#0F1115] dark:text-[#F1F3F6] border border-[#E2E5EB] dark:border-[#232833] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#FFFFFF]/95 dark:bg-[#12151C]/95 backdrop-blur-sm border-b border-[#E2E5EB] dark:border-[#232833]">
          <div className="flex items-center gap-2 text-xs text-[#5B6472] dark:text-[#9AA3B2] min-w-0 truncate">
            <span className="font-mono-tabular">
              {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#3D4552] dark:text-[#C4CBD6] hover:bg-[#F2F4F7] dark:hover:bg-[#1E232D] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-10 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <h2
              id="case-study-title"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-balance text-[#0F1115] dark:text-[#F1F3F6]"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#B4BCC9]">
              {project.summary}
            </p>
          </div>

          <PortfolioImage
            src={project.imageUrl}
            alt={project.imageAlt}
            title={project.title}
            loading="eager"
            containerClassName="w-full aspect-[16/9] rounded-xl border border-[#E2E5EB] dark:border-[#232833]"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-[#E2E5EB] dark:border-[#232833]">
            <div>
              <div className="text-xs text-[#646E7D] dark:text-[#8E98A8] mb-1">Client</div>
              <div className="text-sm font-medium text-[#0F1115] dark:text-[#F1F3F6]">
                {project.client}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#646E7D] dark:text-[#8E98A8] mb-1">Role</div>
              <div className="text-sm font-medium text-[#0F1115] dark:text-[#F1F3F6]">
                {project.role}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#646E7D] dark:text-[#8E98A8] mb-1">Timeline</div>
              <div className="text-sm font-medium font-mono-tabular text-[#0F1115] dark:text-[#F1F3F6]">
                {project.timeline}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#646E7D] dark:text-[#8E98A8] mb-1">Year</div>
              <div className="text-sm font-medium font-mono-tabular text-[#0F1115] dark:text-[#F1F3F6]">
                {project.year}
              </div>
            </div>
          </div>

          {project.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-5 rounded-xl bg-[#F7F8FA] dark:bg-[#171B23]"
                >
                  <div className="font-display text-2xl font-semibold tracking-tight font-mono-tabular text-[#0F1115] dark:text-[#F1F3F6]">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[#5B6472] dark:text-[#9AA3B2] mt-1">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            <div className="space-y-2">
              <h3 className="font-display text-base font-semibold text-[#0F1115] dark:text-[#F1F3F6]">
                Challenge
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#B4BCC9]">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-base font-semibold text-[#0F1115] dark:text-[#F1F3F6]">
                Approach
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#B4BCC9]">
                {project.approach}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-base font-semibold text-[#0F1115] dark:text-[#F1F3F6]">
                Outcome
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#B4BCC9]">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[#E2E5EB] dark:border-[#232833]">
            <div className="text-sm text-[#5B6472] dark:text-[#9AA3B2]">
              <span className="font-medium text-[#0F1115] dark:text-[#F1F3F6]">Deliverables: </span>
              {project.deliverables.join(' · ')}
            </div>
            <div className="flex items-center gap-4 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                >
                  Visit Project
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1115] dark:text-[#F1F3F6] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                >
                  Source
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {(prevProject || nextProject) && (
            <div className="flex items-center justify-between gap-4 pt-6 border-t border-[#E2E5EB] dark:border-[#232833]">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onSelect(prevProject)}
                  className="group inline-flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#5B6472] group-hover:-translate-x-0.5 transition-transform" />
                  <div>
                    <div className="text-xs text-[#646E7D] dark:text-[#8E98A8]">Previous</div>
                    <div className="text-sm font-medium text-[#0F1115] dark:text-[#F1F3F6] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                      {prevProject.title}
                    </div>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelect(nextProject)}
                  className="group inline-flex items-center gap-3 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                >
                  <div>
                    <div className="text-xs text-[#646E7D] dark:text-[#8E98A8]">Next Project</div>
                    <div className="text-sm font-medium text-[#0F1115] dark:text-[#F1F3F6] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                      {nextProject.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#5B6472] group-hover:translate-x-0.5 transition-transform" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
