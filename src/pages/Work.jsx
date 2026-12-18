import SeoHead from '../components/SeoHead';
import { portfolioProjects } from '../config/projects';
import { getCitySuffix } from '../config/siteConfig';
import WorkShowcase from '../sections/work/WorkShowcase';

export default function Work() {
  const citySuffix = getCitySuffix();

  return (
    <div className="bg-mirai-section-wash">
      <SeoHead
        path="/work"
        title={`Our Work | Mirai Creative, Branding & Advertising Portfolio${citySuffix}`}
        description="Explore Mirai's creative direction across branding, logo design, social media creatives, creative advertising, AI-based ads, commercial photography, videography, and custom websites."
        keywords={[
          'creative agency portfolio',
          'branding portfolio',
          'logo design showcase',
          'AI-based advertisements',
          'commercial photography',
          'website design portfolio',
        ]}
      />

      <WorkShowcase projects={portfolioProjects} />
    </div>
  );
}
