import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { navLinks } from '../config/navigation';
import { getReferenceSocials, siteConfig } from '../config/siteConfig';
import { SocialIcon } from './SocialIcon';

/**
 * Editorial Minimal Footer
 * Places the 4 reference UI social icons cleanly on the right,
 * keeping NAP details strictly configured in siteConfig.js.
 */
export default function Footer() {
  const socials = getReferenceSocials();
  const currentYear = new Date().getFullYear();

  const locationText = [
    siteConfig.location.city,
    siteConfig.location.state,
    siteConfig.location.country,
  ]
    .filter((part) => typeof part === 'string' && part.trim().length > 0)
    .join(', ');

  const hasEmail = Boolean(siteConfig.contact.email?.trim());
  const hasPhone = Boolean(siteConfig.contact.phoneDisplay?.trim());

  return (
    <footer className="border-t border-white/10 bg-mirai-bg text-mirai-muted">
      <div className="mirai-container py-10 sm:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: White Wordmark + Statement */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link
              to="/"
              aria-label="Mirai Home"
              className="inline-flex items-center shrink-0 hover:opacity-90 transition-opacity"
            >
              <img
                src={siteConfig.brand.logos.white}
                alt="Mirai"
                width={104}
                height={52}
                loading="lazy"
                className="h-7 w-auto object-contain"
              />
            </Link>

            <div className="sm:border-l sm:border-white/15 sm:pl-6 max-w-md">
              <p className="text-xs sm:text-sm text-mirai-muted leading-relaxed">
                {siteConfig.brand.footerStatement}
              </p>
              <p className="mt-1 font-mono text-[11px] text-mirai-subtle">
                © {currentYear} {siteConfig.brand.legalName}. All rights reserved.
              </p>
            </div>
          </div>

          {/* Right: Configured NAP & Reference UI Social Icons */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm">
            {locationText && (
              <span className="inline-flex items-center gap-2 text-mirai-muted">
                <MapPin className="w-3.5 h-3.5 text-mirai-accent shrink-0" aria-hidden="true" />
                <span>{locationText}</span>
              </span>
            )}

            {hasEmail && (
              <a
                href={`mailto:${siteConfig.contact.email.trim()}`}
                className="inline-flex items-center gap-2 text-mirai-muted hover:text-mirai-text transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-mirai-accent shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.email.trim()}</span>
              </a>
            )}

            {hasPhone && (
              <a
                href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-mirai-muted hover:text-mirai-text transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-mirai-accent shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay.trim()}</span>
              </a>
            )}

            <div className="flex items-center gap-3.5" aria-label="Social Media">
              {socials.map((social) =>
                social.url ? (
                  <a
                    key={social.key}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Mirai on ${social.label}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-mirai-muted hover:border-mirai-accent hover:text-mirai-text transition-colors"
                  >
                    <SocialIcon name={social.key} className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    key={social.key}
                    to="/contact#channels"
                    aria-label={`${social.label} — Connect with Mirai`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-mirai-muted hover:border-mirai-accent hover:text-mirai-text transition-colors"
                  >
                    <SocialIcon name={social.key} className="w-3.5 h-3.5" />
                  </Link>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom Route Bar */}
        <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs font-medium text-mirai-subtle hover:text-mirai-text transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 font-mono-label text-mirai-muted hover:text-mirai-accent transition-colors"
          >
            <span>Got a brand crush?</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
