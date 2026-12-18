import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Box,
  Camera,
  Code2,
  Layers,
  Play,
  TrendingUp,
} from 'lucide-react';
import { initScrollProgressStep } from '../../animations/scrollAnimations';
import SectionHeading from '../../components/SectionHeading';
import { serviceCategories } from '../../config/services';

const CATEGORY_ICONS = {
  'digital-marketing': TrendingUp,
  'social-media-marketing': Layers,
  branding: Box,
  'creative-advertising': Play,
  'photography-videography': Camera,
  'website-design-development': Code2,
};

/**
 * Curated 6-Discipline Strip on Home with Scrollytelling Sync
 * As the visitor scrolls through the section, the active burgundy spotlight
 * shifts across the 6 disciplines in sync with scroll position.
 */
export default function HomeServicesStrip() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const cleanup = initScrollProgressStep(
      sectionRef.current,
      serviceCategories.length,
      (idx) => setActiveIndex(idx)
    );
    return cleanup;
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home-services"
      className="bg-mirai-section-wash mirai-section hairline-top relative"
    >
      <div className="mirai-container">
        <SectionHeading
          eyebrow="Services"
          title="What we do"
          accent="best."
          description="Warning: side effects include obsessive brand loyalty and unfair market attention."
        />

        <div
          data-animate="stagger-group"
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
        >
          {serviceCategories.map((category, idx) => {
            const IconComponent = CATEGORY_ICONS[category.id] || Box;
            const isActive = idx === activeIndex;
            return (
              <Link
                key={category.id}
                to={`/services#${category.id}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                data-animate-item
                className={`group relative flex flex-col justify-between min-h-[164px] rounded-xl border p-5 transition-all duration-300 ease-editorial overflow-hidden hover:-translate-y-1 ${
                  isActive
                    ? 'border-mirai-accent/60 bg-mirai-card-burgundy -translate-y-0.5'
                    : 'border-white/12 bg-mirai-card-dark hover:border-mirai-accent/55'
                }`}
              >
                <div className="flex items-center justify-between">
                  <IconComponent
                    className={`w-5 h-5 transition-colors ${
                      isActive ? 'text-mirai-accent' : 'text-mirai-text/90 group-hover:text-mirai-accent'
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-[11px] transition-colors ${
                      isActive ? 'text-mirai-text' : 'text-mirai-subtle group-hover:text-mirai-muted'
                    }`}
                  >
                    {category.code}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-sans text-base font-medium text-mirai-text leading-snug">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] text-mirai-subtle">
                    {category.services.length} services
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            to="/services"
            className="link-editorial font-mono-label text-mirai-muted hover:text-mirai-text"
          >
            <span>All services</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-mirai-accent" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
