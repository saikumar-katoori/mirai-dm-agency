import SeoHead from '../components/SeoHead';
import SectionHeading from '../components/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { getCitySuffix } from '../config/siteConfig';
import ContactFormSection from '../sections/contact/ContactFormSection';

export default function Contact() {
  const scopeRef = useScrollAnimation([]);
  const citySuffix = getCitySuffix();

  return (
    <div ref={scopeRef} className="bg-mirai-section-wash pt-28 sm:pt-32 pb-16">
      <SeoHead
        path="/contact"
        title={`Contact Us | Start a Project With Mirai${citySuffix}`}
        description={`Got an idea? Contact Mirai${citySuffix} for branding, SEO, social media marketing, creative advertising, commercial photography, videography, and custom website development.`}
        keywords={[
          'contact branding agency',
          'hire creative agency',
          'digital marketing consultation',
          'website development inquiry',
        ]}
      />

      <section className="pb-2">
        <div className="mirai-container">
          <SectionHeading
            as="h1"
            eyebrow="Contact Us"
            title="Got a brand crush?"
            accent="Slide into our brief."
            description="Drop the details below—your message lands straight in our WhatsApp."
          />
        </div>
      </section>

      <ContactFormSection />
    </div>
  );
}
