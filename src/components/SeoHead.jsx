import { Helmet } from 'react-helmet-async';
import { getCitySuffix, getConfiguredSocials, siteConfig } from '../config/siteConfig';

/**
 * Per-Route SEO Head & Schema.org Structured Data
 * Uses only factual organization & configured local SEO fields (zero fabricated ratings).
 */
export default function SeoHead({
  title,
  description,
  path = '/',
  keywords = [],
  includeOrganizationSchema = false,
}) {
  const citySuffix = getCitySuffix();
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${path === '/' ? '/' : path}`;
  const ogImageUrl = `${baseUrl}${siteConfig.ogImage}`;
  const fullTitle = title || `${siteConfig.brand.name} | Branding, Digital Marketing & Creative Agency${citySuffix}`;

  const configuredSocials = getConfiguredSocials().map((item) => item.url);

  const schemaData = includeOrganizationSchema
    ? buildOrganizationSchema({ baseUrl, ogImageUrl, configuredSocials })
    : null;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:site_name" content={siteConfig.brand.legalName} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />

      {/* Twitter / X Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />

      {schemaData && (
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      )}
    </Helmet>
  );
}

function buildOrganizationSchema({ baseUrl, ogImageUrl, configuredSocials }) {
  const { city, state, country, address, serviceAreas } = siteConfig.location;
  const { email, phoneDisplay } = siteConfig.contact;

  const hasLocation = Boolean(city?.trim() || address?.trim());

  const schema = {
    '@context': 'https://schema.org',
    '@type': hasLocation ? 'ProfessionalService' : 'Organization',
    name: siteConfig.brand.legalName,
    alternateName: siteConfig.brand.name,
    url: baseUrl,
    logo: `${baseUrl}${siteConfig.brand.logos.icon}`,
    image: ogImageUrl,
    description: siteConfig.brand.heroSeoStatement,
  };

  if (configuredSocials.length > 0) {
    schema.sameAs = configuredSocials;
  }

  if (email?.trim()) {
    schema.email = email.trim();
  }

  if (phoneDisplay?.trim()) {
    schema.telephone = phoneDisplay.trim();
  }

  if (hasLocation) {
    schema.address = {
      '@type': 'PostalAddress',
      ...(address?.trim() ? { streetAddress: address.trim() } : {}),
      ...(city?.trim() ? { addressLocality: city.trim() } : {}),
      ...(state?.trim() ? { addressRegion: state.trim() } : {}),
      ...(country?.trim() ? { addressCountry: country.trim() } : {}),
    };
  }

  if (Array.isArray(serviceAreas) && serviceAreas.length > 0) {
    schema.areaServed = serviceAreas;
  }

  return schema;
}
