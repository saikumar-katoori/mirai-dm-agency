import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * Asymmetric Editorial Service Discipline Band
 * Compact copy, clean black-burgundy box styling, and zero clutter
 * (no category tabs or focus keyword toggles). All service names remain
 * directly crawlable in semantic HTML.
 */
export default function ServiceCategoryBand({ category, index }) {
  const variant = category.layoutVariant || 'split-wide';
  const isAccentBand = variant === 'accent-band';
  const isOffsetRight = variant === 'offset-right';

  return (
    <section
      id={category.id}
      aria-labelledby={`service-heading-${category.id}`}
      className={`scroll-mt-24 py-12 sm:py-16 border-t border-white/10 ${
        isAccentBand
          ? 'bg-mirai-card-burgundy rounded-2xl px-6 sm:px-10 my-4 border border-mirai-accent/35'
          : ''
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Oversized Number & Concise Heading */}
        <div
          className={`lg:col-span-5 ${
            isOffsetRight ? 'lg:order-2 lg:pl-6' : ''
          }`}
        >
          <span
            className="font-display text-5xl sm:text-6xl font-semibold leading-none tracking-tighter text-mirai-accent/80 select-none block mb-4"
            aria-hidden="true"
          >
            {category.code}
          </span>

          <h2
            id={`service-heading-${category.id}`}
            data-animate="reveal-up"
            className="heading-sub text-mirai-text"
          >
            {category.title}
          </h2>

          <p className="mt-2.5 font-sans text-base sm:text-lg font-medium text-mirai-accent">
            {category.headline}
          </p>

          <p className="mt-3 text-sm sm:text-base text-mirai-muted max-w-md leading-relaxed">
            {category.description}
          </p>

          <div className="mt-6">
            <Link
              to={`/contact?service=${encodeURIComponent(category.title)}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 py-2.5 text-xs sm:text-sm font-semibold text-mirai-text hover:border-mirai-accent hover:bg-mirai-burgundy/35 transition-colors"
            >
              <span>Inquire</span>
              <ArrowUpRight className="w-4 h-4 text-mirai-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Individual Services Grid Boxes */}
        <div
          className={`lg:col-span-7 ${
            isOffsetRight ? 'lg:order-1' : ''
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono-label text-mirai-subtle">
              Capabilities
            </span>
            <span className="font-mono text-[11px] text-mirai-subtle">
              0{index + 1} / 06
            </span>
          </div>

          <ul
            data-animate="stagger-group"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          >
            {category.services.map((serviceName, svcIndex) => {
              const serviceParam = `${category.title} — ${serviceName}`;
              return (
                <li key={serviceName} data-animate-item>
                  <Link
                    to={`/contact?service=${encodeURIComponent(serviceParam)}`}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/12 bg-mirai-card-dark px-5 py-4 transition-all duration-200 hover:border-mirai-accent/60 hover:-translate-y-0.5"
                  >
                    <div>
                      <span className="font-mono text-[10px] text-mirai-subtle block mb-1">
                        {category.code}.{String(svcIndex + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-sans text-sm sm:text-base font-medium text-mirai-text group-hover:text-white">
                        {serviceName}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-mirai-subtle group-hover:text-mirai-accent shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
