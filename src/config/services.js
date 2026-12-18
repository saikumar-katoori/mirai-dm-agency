/**
 * Mirai Services Catalogue
 * ---------------------------------------------------------------------------
 * Strictly preserves all 6 categories and every individual service offering
 * without omission, renaming, or unnecessary consolidation.
 */
export const serviceCategories = [
  {
    id: 'digital-marketing',
    code: '01',
    letter: 'A',
    title: 'Digital Marketing',
    headline: 'Attention engineered to convert.',
    description:
      'Search visibility, paid acquisition, and retention systems built to bring qualified buyers directly to your brand.',
    seoKeywords: [
      'SEO services',
      'SEO agency',
      'Google Ads agency',
      'Lead generation services',
      'Content marketing services',
      'Email marketing services',
    ],
    layoutVariant: 'split-wide',
    services: [
      'Search Engine Optimization (SEO)',
      'Google Ads',
      'Lead Generation',
      'Content Marketing',
      'Email Marketing',
    ],
  },
  {
    id: 'social-media-marketing',
    code: '02',
    letter: 'B',
    title: 'Social Media Marketing',
    headline: 'Feeds people actually stop for.',
    description:
      'Cultural fluency, sharp creative direction, and paid social precision across Instagram and Meta ecosystems.',
    seoKeywords: [
      'Social media marketing agency',
      'Social media management',
      'Instagram marketing',
      'Social media creatives',
      'Reels and post designing',
      'Meta Ads agency',
    ],
    layoutVariant: 'offset-right',
    services: [
      'Social Media Management',
      'Social Media Creatives',
      'Instagram Reels and Posts',
      'Meta Advertising',
      'Social Media Campaigns',
    ],
  },
  {
    id: 'branding',
    code: '03',
    letter: 'C',
    title: 'Branding',
    headline: 'Identities with spine and silhouette.',
    description:
      'From foundational brand identity and logo systems to tactile print collateral, packaging, and outdoor presence.',
    seoKeywords: [
      'Logo design agency',
      'Business card design',
      'Brand identity design',
      'Product design',
      'Brochure design',
      'Presentation design',
      'Hoarding design',
      'Brand content writing',
    ],
    layoutVariant: 'editorial-tall',
    services: [
      'Logo Design',
      'Brand Identity Design',
      'Business Cards',
      'Content Writing',
      'Product Designing',
      'Brochures and Presentations',
      'Hoardings and Outdoor Branding',
    ],
  },
  {
    id: 'creative-advertising',
    code: '04',
    letter: 'D',
    title: 'Creative Advertising',
    headline: 'Ideas too sharp to scroll past.',
    description:
      'Concept-driven ad campaigns and next-generation AI-based visual advertising crafted for speed and cultural cut-through.',
    seoKeywords: [
      'Creative advertising agency',
      'AI advertising agency',
      'AI-based advertisements',
      'Digital advertising creatives',
    ],
    layoutVariant: 'accent-band',
    services: [
      'Creative Advertisements',
      'AI-Based Advertisements',
      'Concept-Based Advertising Campaigns',
      'Digital Ad Creatives',
    ],
  },
  {
    id: 'photography-videography',
    code: '05',
    letter: 'E',
    title: 'Photography & Videography',
    headline: 'Frame by frame brand gravity.',
    description:
      'Commercial stills, tactile product shoots, brand films, and social-first video production directed in-house.',
    seoKeywords: [
      'Commercial photography',
      'Product photography',
      'Brand photography',
      'Professional videography',
      'Corporate videography',
      'Promotional video production',
    ],
    layoutVariant: 'split-media',
    services: [
      'Commercial Photography',
      'Product Photography',
      'Brand Photography',
      'Promotional Videos',
      'Corporate Videography',
      'Social Media Video Production',
    ],
  },
  {
    id: 'website-design-development',
    code: '06',
    letter: 'F',
    title: 'Website Design & Development',
    headline: 'Digital flagships built to perform.',
    description:
      'Custom web design, fast front-end engineering, reliable hosting, and ongoing site management under one roof.',
    seoKeywords: [
      'Website designing agency',
      'Website development company',
      'Website hosting services',
      'Website maintenance services',
    ],
    layoutVariant: 'compact-grid',
    services: [
      'Website Designing',
      'Website Development',
      'Website Hosting',
      'Website Management',
    ],
  },
];

export const allServiceOptions = serviceCategories.flatMap((category) => [
  category.title,
  ...category.services.map((service) => `${category.title} — ${service}`),
]);
