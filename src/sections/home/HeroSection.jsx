import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { initHeroEntrance } from '../../animations/scrollAnimations';
import {
  getCitySuffix,
  getReferenceSocials,
  siteConfig,
} from '../../config/siteConfig';
import { SocialIcon } from '../../components/SocialIcon';

/**
 * Section 01 — Home / Hero
 * Features left vertical social rail (reference UI), choreographed GSAP entrance,
 * scrubbed scrollytelling depth on scroll, and black-burgundy glow.
 */
export default function HeroSection() {
  const heroRef = useRef(null);
  const socials = getReferenceSocials();
  const citySuffix = getCitySuffix();

  useEffect(() => {
    const cleanup = initHeroEntrance(heroRef.current);
    return cleanup;
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="bg-mirai-hero-glow relative min-h-[calc(100svh-1rem)] flex flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28 lg:pt-32"
    >
      {/* Left Vertical Social Rail (matches reference UI) */}
      <aside
        aria-label="Mirai social profiles"
        className="hidden lg:flex flex-col items-center gap-5 absolute left-5 xl:left-8 top-1/2 -translate-y-1/2 z-20"
      >
        <span className="h-14 w-px bg-white/20" aria-hidden="true" />
        <div className="flex flex-col items-center gap-4">
          {socials.map((social) =>
            social.url ? (
              <a
                key={social.key}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Mirai on ${social.label}`}
                className="text-mirai-muted hover:text-mirai-accent transition-colors"
              >
                <SocialIcon name={social.key} className="w-4 h-4" />
              </a>
            ) : (
              <Link
                key={social.key}
                to="/contact#channels"
                aria-label={`${social.label} — Connect with Mirai`}
                className="text-mirai-muted hover:text-mirai-accent transition-colors"
              >
                <SocialIcon name={social.key} className="w-4 h-4" />
              </Link>
            )
          )}
        </div>
        <span className="h-14 w-px bg-white/20" aria-hidden="true" />
      </aside>

      {/* Main Hero Grid */}
      <div className="mirai-container relative z-10 my-auto lg:pl-16 xl:pl-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left Copy Column */}
        <div data-hero-text-col className="lg:col-span-7 flex flex-col items-start">
          <p
            data-hero-eyebrow
            className="font-mono-label text-mirai-muted mb-5 flex items-center gap-2.5"
          >
            <span className="text-mirai-accent font-medium" aria-hidden="true">
              /
            </span>
            <span>Digital Marketing &amp; Branding Agency{citySuffix}</span>
          </p>

          <h1 id="hero-heading" className="heading-hero text-mirai-text max-w-[14ch]">
            <span className="reveal-line-wrap">
              <span data-hero-line className="reveal-line">
                Make noise.
              </span>
            </span>
            <span className="reveal-line-wrap">
              <span data-hero-line className="reveal-line">
                Make meaning.
              </span>
            </span>
            <span className="reveal-line-wrap">
              <span data-hero-line className="reveal-line">
                Make it Mirai<span className="text-mirai-accent">.</span>
              </span>
            </span>
          </h1>

          <p
            data-hero-copy
            className="mt-6 prose-lead text-mirai-text/90 font-normal max-w-lg"
          >
            {siteConfig.brand.heroSubheadline}
          </p>

          <p
            data-hero-copy
            className="mt-1.5 text-sm sm:text-base font-medium text-mirai-accent"
          >
            {siteConfig.brand.heroSeoStatement}
          </p>

          {/* Prominent CTAs */}
          <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2.5 rounded-full bg-mirai-text px-7 py-3.5 text-sm font-semibold text-mirai-bg transition-all duration-300 ease-editorial hover:bg-mirai-accent hover:text-mirai-text hover:-translate-y-0.5"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-mirai-text transition-all duration-300 ease-editorial hover:border-mirai-accent hover:bg-mirai-burgundy/35 hover:-translate-y-0.5"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4 text-mirai-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Editorial Artwork Column */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          <div
            data-hero-visual
            className="hero-float-subtle relative w-full max-w-[440px] lg:max-w-[500px] aspect-[4/5] rounded-2xl overflow-hidden border border-mirai-accent/25 bg-mirai-surface shadow-mirai-hero"
          >
            <img
              src="/assets/images/hero-editorial.jpg"
              alt="Monochrome classical sculpture illuminated by a burgundy prism band representing Mirai creative direction"
              className="h-full w-full object-cover object-center"
              fetchPriority="high"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mirai-bg via-transparent to-mirai-bg/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-mirai-bg/60 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Centered Scroll Indicator */}
      <div
        data-hero-scroll
        className="mirai-container relative z-10 mt-10 flex justify-center"
      >
        <a
          href="#home-services"
          aria-label="Scroll to Mirai services overview"
          className="inline-flex flex-col items-center gap-1.5 font-mono-label text-[11px] text-mirai-subtle hover:text-mirai-text transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 text-mirai-accent" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
