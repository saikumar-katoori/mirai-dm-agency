/**
 * Post-build Static Route SEO Generator for Mirai SPA
 * ---------------------------------------------------------------------------
 * Generates route-specific HTML entry points in `dist/` for:
 *   /         -> dist/index.html
 *   /work     -> dist/work/index.html
 *   /services -> dist/services/index.html
 *   /clients  -> dist/clients/index.html
 *   /contact  -> dist/contact/index.html
 *
 * Ensures every route returns proper 200 HTML with tailored <title>,
 * <meta name="description">, canonical URL, Open Graph tags, and crawlable
 * semantic <noscript> content when deployed to Vercel, Netlify, or static hosts.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCitySuffix, siteConfig } from '../src/config/siteConfig.js';
import { serviceCategories } from '../src/config/services.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Error: dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');
const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');
const citySuffix = getCitySuffix();
const ogImageUrl = `${baseUrl}${siteConfig.ogImage}`;

const routes = [
  {
    path: '/',
    file: 'index.html',
    title: `Mirai | Branding, Digital Marketing & Creative Agency${citySuffix}`,
    description: `Mirai is a creative branding and digital marketing agency${citySuffix} offering SEO, social media marketing, logo design, creative advertising, photography, videography, and website development.`,
    noscriptHtml: `
      <main>
        <h1>${escapeHtml(siteConfig.brand.heroHeadline)}</h1>
        <p>${escapeHtml(siteConfig.brand.heroSubheadline)}</p>
        <p>${escapeHtml(siteConfig.brand.heroSeoStatement)}</p>
      </main>
    `,
  },
  {
    path: '/work',
    file: 'work/index.html',
    title: `Our Work | Mirai Creative, Branding & Advertising Portfolio${citySuffix}`,
    description:
      "Explore Mirai's creative direction across branding, logo design, social media creatives, creative advertising, AI-based ads, commercial photography, videography, and custom websites.",
    noscriptHtml: `
      <main>
        <h1>Work that speaks.</h1>
        <p>Editorial portfolio across branding, logo design, social media, advertising, AI ads, photography, videography, and websites.</p>
      </main>
    `,
  },
  {
    path: '/services',
    file: 'services/index.html',
    title: `Services | Branding, SEO, Social Media, Ads, Production & Web${citySuffix}`,
    description: `Full-spectrum creative and digital marketing services${citySuffix}: SEO, Google Ads, social media marketing, branding, logo design, AI advertising, photography, videography, and website development.`,
    noscriptHtml: `
      <main>
        <h1>Mirai Services</h1>
        ${serviceCategories
          .map(
            (cat) => `
          <section>
            <h2>${escapeHtml(cat.title)}</h2>
            <p>${escapeHtml(cat.description)}</p>
            <ul>${cat.services.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
          </section>`
          )
          .join('')}
      </main>
    `,
  },
  {
    path: '/clients',
    file: 'clients/index.html',
    title: `Clients & Collaborations | Mirai Creative Agency${citySuffix}`,
    description:
      'Mirai partners with founders, consumer brands, hospitality venues, and technology companies on brand identity, creative advertising, and digital growth.',
    noscriptHtml: `
      <main>
        <h1>Brands that trust us.</h1>
        <p>Verified client roster managed centrally via src/config/clients.js.</p>
      </main>
    `,
  },
  {
    path: '/contact',
    file: 'contact/index.html',
    title: `Contact Us | Start a Project With Mirai${citySuffix}`,
    description: `Got an idea? Contact Mirai${citySuffix} for branding, SEO, social media marketing, creative advertising, commercial photography, videography, and custom website development.`,
    noscriptHtml: `
      <main>
        <h1>Got an Idea? Let's Make It Impossible to Ignore.</h1>
        <p>Reach out to Mirai for branding, digital marketing, creative production, and web development.</p>
      </main>
    `,
  },
];

for (const route of routes) {
  const canonicalUrl = `${baseUrl}${route.path === '/' ? '/' : route.path}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeAttr(route.description)}" />`
  );

  const seoInjection = [
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(siteConfig.brand.legalName)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`,
  ].join('\n    ');

  html = html.replace('</head>', `    ${seoInjection}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"></div>\n    <noscript>${route.noscriptHtml.trim()}</noscript>`
  );

  const outputPath = path.join(distDir, route.file);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, 'utf8');
  console.log(`Prerendered SEO route: ${route.path} -> dist/${route.file}`);
}

// Keep dist/sitemap.xml & dist/robots.txt synced with siteConfig.siteUrl
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${escapeXml(`${baseUrl}${route.path === '/' ? '/' : route.path}`)}</loc>
    <changefreq>${route.path === '/' || route.path === '/work' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route.path === '/' ? '1.0' : route.path === '/clients' || route.path === '/contact' ? '0.8' : '0.9'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`,
  'utf8'
);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

function escapeXml(str) {
  return escapeAttr(str).replace(/'/g, '&apos;');
}
