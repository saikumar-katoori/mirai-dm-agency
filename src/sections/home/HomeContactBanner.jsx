import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * Conversion-Focused Burgundy-Obsidian CTA Banner
 * Matches the cheeky "Got a brand crush?" direction from the reference UI.
 */
export default function HomeContactBanner() {
  return (
    <section className="pb-20 sm:pb-24">
      <div className="mirai-container">
        <div
          data-animate="reveal-up"
          className="bg-mirai-banner-glow relative overflow-hidden rounded-2xl border border-mirai-accent/40 px-6 py-12 sm:px-12 sm:py-16"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-7">
              <h2 className="heading-sub text-mirai-text max-w-xl">
                Got a brand{' '}
                <span className="text-mirai-accent">crush?</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 flex flex-col items-start gap-6">
              <p className="prose-body text-mirai-text/85">
                Let&apos;s turn that late-night idea into the brand everyone stalks.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-mirai-text px-7 py-3.5 text-sm font-semibold text-mirai-bg transition-all duration-300 ease-editorial hover:bg-mirai-accent hover:text-mirai-text"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
