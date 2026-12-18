import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks, primaryCta } from '../config/navigation';
import { getReferenceSocials, siteConfig } from '../config/siteConfig';
import { SocialIcon } from './SocialIcon';

/**
 * Sticky Navigation Bar
 * Transparent initially, transitions to deep obsidian backdrop on scroll.
 * Preserves active state across all 5 routes and provides accessible mobile drawer.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const socials = getReferenceSocials();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-editorial ${
          scrolled || mobileOpen
            ? 'bg-mirai-bg/90 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mirai-container flex h-[76px] items-center justify-between gap-6">
          {/* Brand Logo (White wordmark for dark header) */}
          <Link
            to="/"
            aria-label="Mirai Creative Agency — Home"
            className="inline-flex items-center hover:opacity-90 transition-opacity"
          >
            <img
              src={siteConfig.brand.logos.white}
              alt="Mirai"
              width={112}
              height={56}
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>

          {/* Desktop Primary Navigation (5 Routes) */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200 ${
                    isActive
                      ? 'text-mirai-text'
                      : 'text-mirai-muted hover:text-mirai-text'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2px] bg-mirai-accent transition-transform duration-300 ease-editorial origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to={primaryCta.path}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.03] px-5 py-2 text-sm font-semibold text-mirai-text transition-all duration-200 hover:border-mirai-accent hover:bg-mirai-burgundy/30"
            >
              <span>{primaryCta.label}</span>
              <ArrowUpRight className="w-4 h-4 text-mirai-accent" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mirai-mobile-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-white/[0.03] text-mirai-text hover:border-mirai-accent transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <div
        id="mirai-mobile-nav"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 lg:hidden bg-mirai-bg/98 backdrop-blur-xl transition-all duration-300 ease-editorial ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="mirai-container flex flex-col justify-between h-full pt-28 pb-10 overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {navLinks.map((item, idx) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `group flex items-baseline justify-between border-b border-white/10 py-4 transition-colors ${
                    isActive ? 'text-mirai-text' : 'text-mirai-muted hover:text-mirai-text'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                      {item.label}
                    </span>
                    <span
                      className={`font-mono-label ${
                        isActive ? 'text-mirai-accent' : 'text-mirai-subtle'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-6">
            <Link
              to={primaryCta.path}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-mirai-text px-6 py-3.5 text-sm font-semibold text-mirai-bg hover:bg-mirai-accent hover:text-mirai-text transition-colors"
            >
              <span>{primaryCta.label}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="font-mono-label text-mirai-subtle">Follow Mirai</span>
              <div className="flex items-center gap-4">
                {socials.map((social) =>
                  social.url ? (
                    <a
                      key={social.key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Mirai on ${social.label}`}
                      className="p-2 text-mirai-muted hover:text-mirai-text transition-colors"
                    >
                      <SocialIcon name={social.key} className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      key={social.key}
                      to="/contact#channels"
                      aria-label={`${social.label} — Connect with Mirai`}
                      className="p-2 text-mirai-muted hover:text-mirai-text transition-colors"
                    >
                      <SocialIcon name={social.key} className="w-4 h-4" />
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
