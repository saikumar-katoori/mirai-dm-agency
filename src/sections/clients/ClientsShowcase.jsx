import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  clientLogos,
  collaborationSectors,
  placeholderRosterSlots,
} from '../../config/clients';

/**
 * Clean Monochrome Client Logo Grid & Dummy Roster Boxes
 */
export default function ClientsShowcase() {
  const hasClients = clientLogos.length > 0;

  return (
    <section className="py-10 sm:py-14">
      <div className="mirai-container">
        {hasClients ? (
          <div
            data-animate="stagger-group"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {clientLogos.map((client) => {
              const cardContent = (
                <div className="flex flex-col items-center justify-between h-40 rounded-xl border border-white/12 bg-mirai-card-dark p-6 transition-all duration-300 hover:border-mirai-accent/60">
                  <div className="flex-1 flex items-center justify-center w-full">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="max-h-12 w-auto object-contain grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                    />
                  </div>
                  <div className="w-full flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-xs font-medium text-mirai-text">
                      {client.name}
                    </span>
                    {client.sector && (
                      <span className="font-mono text-[10px] text-mirai-subtle">
                        {client.sector}
                      </span>
                    )}
                  </div>
                </div>
              );

              return (
                <div key={client.id} data-animate-item className="group">
                  {client.url ? (
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${client.name} website`}
                    >
                      {cardContent}
                    </a>
                  ) : (
                    cardContent
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-14">
            {/* 12 Monochrome Dummy Logo Boxes */}
            <div
              data-animate="stagger-group"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {Array.from({ length: placeholderRosterSlots }).map((_, idx) => (
                <div
                  key={`slot-${idx + 1}`}
                  data-animate-item
                  className="flex flex-col items-center justify-center h-36 rounded-xl border border-dashed border-white/15 mirai-dummy-box p-5 text-center transition-all duration-300 hover:border-mirai-accent/55 hover:-translate-y-0.5"
                >
                  <span className="font-mono text-xs text-mirai-accent">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-2 font-mono text-[11px] uppercase tracking-widest text-mirai-muted">
                    Client Logo Box
                  </span>
                </div>
              ))}
            </div>

            {/* Compact Sector Boxes */}
            <div className="border-t border-white/10 pt-10">
              <p className="font-mono-label text-mirai-muted mb-6 flex items-center gap-2">
                <span className="text-mirai-accent" aria-hidden="true">
                  /
                </span>
                <span>Industries</span>
              </p>

              <div
                data-animate="stagger-group"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
              >
                {collaborationSectors.map((sector, idx) => (
                  <div
                    key={sector}
                    data-animate-item
                    className="flex items-center justify-between rounded-xl border border-white/12 bg-mirai-card-dark px-5 py-4"
                  >
                    <span className="font-sans text-sm sm:text-base font-medium text-mirai-text">
                      {sector}
                    </span>
                    <span className="font-mono text-xs text-mirai-accent">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Conversion Banner */}
        <div className="mt-14 bg-mirai-banner-glow rounded-2xl border border-mirai-accent/40 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-mirai-text">
            Want your brand here?
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-mirai-text px-7 py-3.5 text-sm font-semibold text-mirai-bg hover:bg-mirai-accent hover:text-mirai-text transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
