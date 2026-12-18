import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import { portfolioProjects } from '../../config/projects';

/**
 * Simple Editorial Portfolio Preview Rail on Home
 * Clean horizontal card strip controlled by prev/next buttons or touch swipe.
 */
export default function HomeWorkPreview() {
  const trackRef = useRef(null);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.65);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section className="mirai-section hairline-top">
      <div className="mirai-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Our Work"
            title="Work that"
            accent="speaks."
            description="Pretty enough to frame. Smart enough to convert."
            align="left"
          />

          <div className="flex items-center gap-3 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Previous portfolio preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-mirai-card-dark text-mirai-muted hover:border-mirai-accent hover:text-mirai-text transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Next portfolio preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-mirai-card-dark text-mirai-muted hover:border-mirai-accent hover:text-mirai-text transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Simple Horizontal Rail */}
        <div
          ref={trackRef}
          className="mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin"
        >
          {portfolioProjects.map((project) => (
            <article
              key={project.id}
              className="group snap-start shrink-0 w-[80vw] sm:w-[320px] lg:w-[340px]"
            >
              <Link to="/work" className="block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/12 mirai-dummy-box transition-all duration-300 group-hover:border-mirai-accent/60 group-hover:-translate-y-1">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 ease-editorial group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mirai-bg/90 via-mirai-bg/20 to-transparent"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-mirai-bg/80 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mirai-text">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-mirai-accent">
                      {project.index}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                    <h3 className="font-sans text-sm sm:text-base font-medium text-mirai-text leading-snug">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 text-mirai-subtle group-hover:text-mirai-accent shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            to="/work"
            className="link-editorial font-mono-label text-mirai-muted hover:text-mirai-text"
          >
            <span>Explore full portfolio</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-mirai-accent" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
