import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import SectionHeading from '../components/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { serviceCategories } from '../config/services';
import { getCitySuffix } from '../config/siteConfig';
import ServiceCategoryBand from '../sections/services/ServiceCategoryBand';

export default function Services() {
  const scopeRef = useScrollAnimation([]);
  const citySuffix = getCitySuffix();

  return (
    <div ref={scopeRef} className="bg-mirai-section-wash pt-28 sm:pt-32 pb-20">
      <SeoHead
        path="/services"
        title={`Services | Branding, SEO, Social Media, Ads, Production & Web${citySuffix}`}
        description={`Full-spectrum creative and digital marketing services${citySuffix}: SEO, Google Ads, social media marketing, branding, logo design, AI advertising, photography, videography, and website development.`}
        keywords={serviceCategories.flatMap((c) => c.seoKeywords)}
      />

      {/* Compact Editorial Intro + Quick Jump */}
      <section className="pb-10">
        <div className="mirai-container">
          <SectionHeading
            as="h1"
            eyebrow="Services"
            title="Six unfair"
            accent="advantages."
            description="Zero fluff. Just sharp creative and digital firepower that makes competitors sweat."
          />

          <nav
            aria-label="Service disciplines quick jump"
            className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
          >
            {serviceCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="group rounded-xl border border-white/12 bg-mirai-card-dark px-4 py-3.5 transition-all hover:border-mirai-accent/60"
              >
                <span className="font-mono text-[11px] text-mirai-accent block">
                  {cat.code}
                </span>
                <span className="mt-1 block text-xs sm:text-sm font-medium text-mirai-text leading-snug">
                  {cat.title}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Asymmetric Service Disciplines */}
      <div className="mirai-container">
        {serviceCategories.map((category, index) => (
          <ServiceCategoryBand
            key={category.id}
            category={category}
            index={index}
          />
        ))}
      </div>

      {/* Bottom Conversion Banner */}
      <section className="mt-10">
        <div className="mirai-container">
          <div className="bg-mirai-banner-glow rounded-2xl border border-mirai-accent/40 p-7 sm:p-11 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-mirai-text">
              Ready to build something sharp?
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-mirai-text px-7 py-3.5 text-sm font-semibold text-mirai-bg hover:bg-mirai-accent hover:text-mirai-text transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
