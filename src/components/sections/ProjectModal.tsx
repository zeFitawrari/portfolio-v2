import { useRef } from 'react';
import { ArrowUpRight, Info, X } from 'lucide-react';
import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'motion/react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { GitHubIcon } from '@/components/ui/BrandIcons';
import type { ProjectItem } from '@/data/projects';
import { useFocusTrap } from '@/hooks/useFocusTrap';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useFocusTrap(modalRef, true, onClose);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            aria-hidden="true"
          />

          <m.div
            ref={modalRef}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 px-6 py-4 backdrop-blur-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <Badge variant={project.category === 'web' ? 'accent' : 'subtle'}>
                  {project.category === 'web' ? 'Web Project' : 'Mobile Project'}
                </Badge>
                {project.period && (
                  <span className="text-xs text-[var(--color-text-muted)]">
                    {project.period}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {project.image ? (
                <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                  <img
                    src={project.image.src}
                    width={project.image.width}
                    height={project.image.height}
                    alt={project.image.alt}
                    className="block h-auto w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${project.gradient[0]} 0%, ${project.gradient[1]} 100%)`,
                  }}
                  className="rounded-2xl p-8 text-white"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                    {project.category === 'mobile' ? 'Mobile Application' : 'Code Repository'}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold">{project.title}</p>
                </div>
              )}

              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-[var(--color-text)]"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--color-text-muted)]">
                  {project.details}
                </p>
              </div>

              {project.statusNote && (
                <div className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 text-sm text-[var(--color-text-muted)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
                  <p>{project.statusNote}</p>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2.5">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <Badge key={tag} variant="neutral" className="px-3.5 py-1.5 text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {(project.liveUrl || project.repoUrl) && (
                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--color-border)] pt-5">
                  {project.liveUrl && (
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                    >
                      Open Live Demo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}

                  {project.repoUrl && (
                    <Button
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      View on GitHub
                    </Button>
                  )}
                </div>
              )}
            </div>
          </m.div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
