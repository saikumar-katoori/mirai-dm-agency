import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import WorkDetailModal from './WorkDetailModal';

/**
 * Simple Editorial Portfolio Grid
 * Clean responsive showcase grid with hover preview and detail modal
 * — zero scroll locking or scroll-triggered pinning.
 */
export default function WorkShowcase({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section
        aria-label="Mirai creative portfolio showcase"
        className="pt-28 sm:pt-32 pb-20"
      >
        <div className="mirai-container">
          <SectionHeading
            as="h1"
            eyebrow="Our Work"
            title="Work that flirts"
            accent="with obsession."
            description="Pretty enough to frame. Smart enough to convert."
            align="split"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-mirai-card-dark p-4 transition-all duration-300 hover:border-mirai-accent/60 hover:-translate-y-1"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 mirai-dummy-box">
                      <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-90 transition-transform duration-500 ease-editorial group-hover:scale-105 group-hover:opacity-100"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mirai-bg/85 via-transparent to-transparent"
                      />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-white/15 bg-mirai-bg/80 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mirai-text">
                          {project.category}
                        </span>
                        {project.isPlaceholder && (
                          <span className="rounded-full border border-mirai-accent/50 bg-mirai-burgundy/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mirai-text">
                            Concept
                          </span>
                        )}
                      </div>
                    </div>
                  </button>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-mirai-text leading-snug">
                      {project.title}
                    </h2>
                    <span className="font-mono text-xs text-mirai-accent shrink-0">
                      {project.index}
                    </span>
                  </div>

                  <p className="mt-1.5 font-mono text-[11px] text-mirai-muted">
                    {project.serviceType}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-mirai-subtle line-clamp-1">
                    {project.caption}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open ${project.title}`}
                    className="shrink-0 text-mirai-muted hover:text-mirai-accent transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WorkDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
