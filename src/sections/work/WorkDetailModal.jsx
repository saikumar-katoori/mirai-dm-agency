import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';

/**
 * Accessible Detail Modal for Conceptual Showcase Slots & Client Projects
 */
export default function WorkDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-mirai-surface p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-label text-mirai-accent">{project.index}</span>
            <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-mirai-muted">
              {project.category}
            </span>
            {project.isPlaceholder && (
              <span className="rounded-full border border-mirai-accent/45 bg-mirai-burgundy/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-mirai-text">
                Conceptual Placeholder Slot
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-mirai-muted hover:border-mirai-accent hover:text-mirai-text transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-mirai-bg aspect-[16/10]">
          <img
            src={project.image}
            alt={project.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-6">
          <h2 id="work-modal-title" className="heading-sub text-mirai-text">
            {project.title}
          </h2>
          <p className="mt-2 font-mono text-xs text-mirai-accent">
            {project.serviceType}
          </p>
          <p className="mt-4 prose-body">{project.caption}</p>

          {project.isPlaceholder && (
            <p className="mt-4 rounded-lg border border-white/10 bg-mirai-bg/70 px-4 py-3 text-xs text-mirai-subtle leading-relaxed">
              Concept placeholder slot · Editable in{' '}
              <code className="text-mirai-muted">src/config/projects.js</code>.
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary text-xs sm:text-sm"
            >
              Back to Portfolio
            </button>
            <Link
              to={`/contact?service=${encodeURIComponent(project.category)}`}
              className="btn-primary text-xs sm:text-sm"
            >
              <span>Discuss a Similar Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
