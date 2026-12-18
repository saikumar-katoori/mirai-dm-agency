import SeoHead from '../components/SeoHead';
import SectionHeading from '../components/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { getCitySuffix } from '../config/siteConfig';
import ClientsShowcase from '../sections/clients/ClientsShowcase';

export default function Clients() {
  const scopeRef = useScrollAnimation([]);
  const citySuffix = getCitySuffix();

  return (
    <div ref={scopeRef} className="bg-mirai-section-wash pt-28 sm:pt-32 pb-16">
      <SeoHead
        path="/clients"
        title={`Clients & Collaborations | Mirai Creative Agency${citySuffix}`}
        description="Mirai partners with founders, consumer brands, hospitality venues, and technology companies on brand identity, creative advertising, and digital growth."
        keywords={[
          'Mirai clients',
          'branding agency partners',
          'creative agency collaborations',
          'digital marketing agency clients',
        ]}
      />

      <section className="pb-2">
        <div className="mirai-container">
          <SectionHeading
            as="h1"
            eyebrow="Clients"
            title="Good taste knows"
            accent="good taste."
            description="Verified partners and open roster slots for brands brave enough to stand out."
          />
        </div>
      </section>

      <ClientsShowcase />
    </div>
  );
}
