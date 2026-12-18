import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { clientLogos } from '../../config/clients';

/**
 * Clients Trust Strip on Home
 * Renders monochrome verified client logos when populated, or 6 clean
 * dummy logo boxes ready for population.
 */
export default function HomeClientsStrip() {
  const hasLogos = clientLogos.length > 0;
  const dummySlots = [1, 2, 3, 4, 5, 6];

  return (
    <section className="bg-mirai-section-wash mirai-section hairline-top">
      <div className="mirai-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:max-w-xs shrink-0">
            <p className="font-mono-label text-mirai-muted mb-3 flex items-center gap-2.5">
              <span className="text-mirai-accent font-medium" aria-hidden="true">
                /
              </span>
              <span>Clients</span>
            </p>
            <h2 className="heading-sub text-mirai-text">
              Brands <span className="text-mirai-accent">that trust us.</span>
            </h2>
          </div>

          <div className="lg:border-l lg:border-white/15 lg:pl-10 flex-1">
            {hasLogos ? (
              <div
                data-animate="stagger-group"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center"
              >
                {clientLogos.slice(0, 6).map((client) => (
                  <div
                    key={client.id}
                    data-animate-item
                    className="flex items-center justify-center h-20 rounded-xl border border-white/10 bg-mirai-card-dark px-4 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 hover:border-mirai-accent/50 transition-all duration-300"
                  >
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="max-h-9 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div
                data-animate="stagger-group"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5"
              >
                {dummySlots.map((slot) => (
                  <div
                    key={slot}
                    data-animate-item
                    className="flex items-center justify-center h-20 rounded-xl border border-dashed border-white/15 mirai-dummy-box px-3 transition-colors hover:border-mirai-accent/55"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-widest text-mirai-subtle">
                      Brand 0{slot}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <Link
                to="/clients"
                className="link-editorial font-mono-label text-mirai-muted hover:text-mirai-text"
              >
                <span>View client roster</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-mirai-accent" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
