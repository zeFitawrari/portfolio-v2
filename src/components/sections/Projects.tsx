import { lazy, Suspense, useMemo } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Layers, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GitHubIcon } from '@/components/ui/BrandIcons';
import { projects, type ProjectItem } from '@/data/projects';
import {
  type ProjectFilter,
  useProjectFilter,
  useSelectedProjectId,
  useSetProjectFilter,
  useSetSelectedProjectId,
} from '@/store/useUIStore';

const ProjectModal = lazy(() =>
  import('@/components/sections/ProjectModal').then((mod) => ({
    default: mod.ProjectModal,
  }))
);

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
];

function ProjectCover({ project }: { project: ProjectItem }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
        <img
          src={project.image.src}
          width={project.image.width}
          height={project.image.height}
          loading="lazy"
          decoding="async"
          alt={project.image.alt}
          className="card-media-zoom block h-full w-full object-cover object-top transition-transform duration-500"
        />
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundImage: `linear-gradient(135deg, ${project.gradient[0]} 0%, ${project.gradient[1]} 100%)`,
      }}
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-[var(--color-border)] p-5 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black/25 backdrop-blur-xs">
          {project.category === 'mobile' ? (
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Code2 className="h-5 w-5" aria-hidden="true" />
          )}
        </span>
        {project.period && (
          <span className="rounded-full bg-black/30 px-3 py-1 text-xs font-medium">
            {project.period}
          </span>
        )}
      </div>
      <div className="relative">
        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
          {project.category === 'mobile' ? 'Mobile App' : 'Source Repository'}
        </span>
        <span className="mt-1 block font-display text-xl font-bold leading-snug">
          {project.title}
        </span>
      </div>
    </div>
  );
}

export function Projects() {
  const filter = useProjectFilter();
  const setFilter = useSetProjectFilter();
  const selectedId = useSelectedProjectId();
  const setSelectedId = useSetSelectedProjectId();

  const publishedProjects = useMemo(
    () => projects.filter((project) => project.published),
    []
  );

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return publishedProjects;
    return publishedProjects.filter((project) => project.category === filter);
  }, [filter, publishedProjects]);

  const counts = useMemo(
    () => ({
      all: publishedProjects.length,
      web: publishedProjects.filter((p) => p.category === 'web').length,
      mobile: publishedProjects.filter((p) => p.category === 'mobile').length,
    }),
    [publishedProjects]
  );

  const selectedProject = useMemo(
    () => publishedProjects.find((p) => p.id === selectedId) ?? null,
    [publishedProjects, selectedId]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--color-border)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <Reveal>
            <div className="max-w-2xl">
              <SectionHeading
                id="projects-heading"
                eyebrow="Projects"
                title="Selected web and mobile work"
                subtitle="Live demos, open repositories, and mobile builds. Select any card for details."
              />
            </div>
          </Reveal>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5"
          >
            {FILTERS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-[color,background-color] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)] ${
                    isSelected
                      ? 'bg-[var(--color-accent-btn)] text-[var(--color-on-accent)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-xs">({counts[tab.id]})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article key={`${filter}-${project.id}`} className="project-card-enter flex">
              <Card
                interactive
                className="flex h-full w-full flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  aria-label={project.image ? `Open details for ${project.title}` : undefined}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent-text)]"
                >
                  <ProjectCover project={project} />
                  {!project.image && <span className="sr-only"> — Open project details</span>}
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={project.category === 'web' ? 'accent' : 'subtle'}
                      >
                        {project.category === 'web' ? 'Web' : 'Mobile'}
                      </Badge>
                      {project.period && (
                        <span className="text-xs text-[var(--color-text-muted)]">
                          {project.period}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[var(--color-text)]">
                      <button
                        type="button"
                        onClick={() => setSelectedId(project.id)}
                        className="inline-flex min-h-11 w-full items-center text-left hover:text-[var(--color-accent-text)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {project.summary}
                    </p>

                    <ul
                      aria-label={`${project.title} technologies`}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {project.tech.map((tag) => (
                        <li key={tag}>
                          <Badge variant="neutral">{tag}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedId(project.id)}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                    >
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      Details
                    </button>

                    <div className="flex items-center gap-1.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo of ${project.title}`}
                          className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] px-3.5 text-sm font-medium text-[var(--color-accent-text)] hover:bg-[var(--color-accent-btn)] hover:text-[var(--color-on-accent)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                        >
                          Live
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code for ${project.title} on GitHub`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3.5 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          Code
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedId(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
