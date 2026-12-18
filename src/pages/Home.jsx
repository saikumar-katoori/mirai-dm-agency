import SeoHead from '../components/SeoHead';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { getCitySuffix } from '../config/siteConfig';
import HeroSection from '../sections/home/HeroSection';
import HomeServicesStrip from '../sections/home/HomeServicesStrip';
import HomeWorkPreview from '../sections/home/HomeWorkPreview';
import HomeClientsStrip from '../sections/home/HomeClientsStrip';
import HomeContactBanner from '../sections/home/HomeContactBanner';

export default function Home() {
  const scopeRef = useScrollAnimation([]);
  const citySuffix = getCitySuffix();

  return (
    <div ref={scopeRef}>
      <SeoHead
        path="/"
        title={`Mirai | Branding, Digital Marketing & Creative Agency${citySuffix}`}
        description={`Mirai is a creative branding and digital marketing agency${citySuffix} offering SEO, social media marketing, logo design, creative advertising, photography, videography, and website development.`}
        keywords={[
          'branding agency',
          'creative agency',
          'digital marketing agency',
          'brand identity design agency',
          'advertising agency',
          'creative branding studio',
        ]}
        includeOrganizationSchema
      />

      <HeroSection />
      <HomeServicesStrip />
      <HomeWorkPreview />
      <HomeClientsStrip />
      <HomeContactBanner />
    </div>
  );
}
