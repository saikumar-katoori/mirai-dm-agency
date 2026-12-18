import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Info, Mail, Phone } from 'lucide-react';
import { allServiceOptions } from '../../config/services';
import {
  buildWhatsAppEnquiryUrl,
  getReferenceSocials,
  siteConfig,
} from '../../config/siteConfig';
import { SocialIcon } from '../../components/SocialIcon';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  description: '',
};

const BRIEF_STEPS = [
  {
    code: '01',
    title: 'Drop the brief',
    detail: 'Tell us what you are building and how loud you want to be.',
  },
  {
    code: '02',
    title: 'We find the hook',
    detail: 'Sharp positioning, creative direction, and zero recycled templates.',
  },
  {
    code: '03',
    title: 'Make them stare',
    detail: 'Brand, ads, content, and web built to get noticed and chosen.',
  },
];

/**
 * Conversion-Focused Contact Section
 * Balanced two-column editorial layout: process steps + socials on the left,
 * validated WhatsApp-redirected enquiry form on the right.
 */
export default function ContactFormSection() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    ...INITIAL_FORM,
    service: preselectedService,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', whatsappLink: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const socials = getReferenceSocials();
  const emailAddress = siteConfig.contact.email?.trim() || '';
  const phoneDisplay = siteConfig.contact.phoneDisplay?.trim() || '';
  const formEndpoint = siteConfig.contact.formEndpoint?.trim() || '';

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Tell us who we are talking to (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Drop a real email so we can reply properly.';
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = 'Enter a valid phone number (7–15 digits).';
    }

    if (!formData.service.trim()) {
      nextErrors.service = 'Pick the discipline you want us to crush.';
    }

    if (!formData.description.trim() || formData.description.trim().length < 15) {
      nextErrors.description =
        'Give us at least 15 characters on what you are building.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setStatus({ type: 'idle', message: '', whatsappLink: '' });

    const whatsappRedirectUrl = buildWhatsAppEnquiryUrl(formData);

    if (formEndpoint) {
      try {
        await fetch(formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            service: formData.service,
            description: formData.description.trim(),
            source: 'Mirai Website Contact Form',
          }),
        });
      } catch {
        // Proceed with WhatsApp redirect even if optional webhook fails
      }
    }

    if (whatsappRedirectUrl) {
      const opened = window.open(whatsappRedirectUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.assign(whatsappRedirectUrl);
      }

      setStatus({
        type: 'success',
        message: 'Opening WhatsApp with your project brief ready to send.',
        whatsappLink: whatsappRedirectUrl,
      });
      setFormData(INITIAL_FORM);
    } else {
      setStatus({
        type: 'error',
        message: 'WhatsApp number is missing in siteConfig.js.',
        whatsappLink: '',
      });
    }

    setSubmitting(false);
  };

  const serviceOptions =
    preselectedService && !allServiceOptions.includes(preselectedService)
      ? [preselectedService, ...allServiceOptions]
      : allServiceOptions;

  return (
    <section id="channels" className="py-10 sm:py-14">
      <div className="mirai-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Studio Brief Flow + Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-2xl border border-mirai-accent/35 bg-mirai-card-burgundy p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8">
              <div>
                <p className="font-mono-label text-mirai-muted mb-3 flex items-center gap-2">
                  <span className="text-mirai-accent" aria-hidden="true">
                    /
                  </span>
                  <span>How We Roll</span>
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-mirai-text leading-tight">
                  Good brands don&apos;t whisper.{' '}
                  <span className="text-mirai-accent">Neither should your brief.</span>
                </h2>
              </div>

              <ol className="divide-y divide-white/10 border-y border-white/10">
                {BRIEF_STEPS.map((step) => (
                  <li key={step.code} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-xs text-mirai-accent pt-1 shrink-0">
                      {step.code}
                    </span>
                    <div>
                      <h3 className="font-sans text-sm sm:text-base font-medium text-mirai-text">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-mirai-muted leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Configured Contact & Social Icons */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  {emailAddress && (
                    <a
                      href={`mailto:${emailAddress}`}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm text-mirai-text hover:text-mirai-accent transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-mirai-accent" aria-hidden="true" />
                      <span>{emailAddress}</span>
                    </a>
                  )}
                  {phoneDisplay && (
                    <a
                      href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm text-mirai-text hover:text-mirai-accent transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-mirai-accent" aria-hidden="true" />
                      <span>{phoneDisplay}</span>
                    </a>
                  )}
                  {!emailAddress && !phoneDisplay && (
                    <span className="font-mono text-[11px] uppercase tracking-wider text-mirai-subtle">
                      Follow Mirai
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5" aria-label="Social Media">
                  {socials.map((social) =>
                    social.url ? (
                      <a
                        key={social.key}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Mirai on ${social.label}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-mirai-bg/50 text-mirai-muted hover:border-mirai-accent hover:text-mirai-text transition-colors"
                      >
                        <SocialIcon name={social.key} className="w-4 h-4" />
                      </a>
                    ) : (
                      <Link
                        key={social.key}
                        to="/contact#channels"
                        aria-label={`${social.label} — Connect with Mirai`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-mirai-bg/50 text-mirai-muted hover:border-mirai-accent hover:text-mirai-text transition-colors"
                      >
                        <SocialIcon name={social.key} className="w-4 h-4" />
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: WhatsApp-Redirected Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full rounded-2xl border border-white/12 bg-mirai-card-dark p-6 sm:p-10 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-mirai-muted mb-2"
                    >
                      Name <span className="text-mirai-accent">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange('name')}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className="w-full rounded-lg border border-white/15 bg-mirai-bg px-4 py-3 text-sm text-mirai-text placeholder:text-mirai-subtle focus:border-mirai-accent focus:outline-none"
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs text-mirai-accent">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-mirai-muted mb-2"
                    >
                      Email Address <span className="text-mirai-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange('email')}
                      placeholder="you@brand.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className="w-full rounded-lg border border-white/15 bg-mirai-bg px-4 py-3 text-sm text-mirai-text placeholder:text-mirai-subtle focus:border-mirai-accent focus:outline-none"
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-mirai-accent">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-xs uppercase tracking-wider text-mirai-muted mb-2"
                    >
                      Phone Number <span className="text-mirai-accent">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className="w-full rounded-lg border border-white/15 bg-mirai-bg px-4 py-3 text-sm text-mirai-text placeholder:text-mirai-subtle focus:border-mirai-accent focus:outline-none"
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs text-mirai-accent">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Service Interested In */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block font-mono text-xs uppercase tracking-wider text-mirai-muted mb-2"
                    >
                      Service Interested In <span className="text-mirai-accent">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange('service')}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className="w-full rounded-lg border border-white/15 bg-mirai-bg px-4 py-3 text-sm text-mirai-text focus:border-mirai-accent focus:outline-none"
                    >
                      <option value="">Select a discipline</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="error-service" className="mt-1.5 text-xs text-mirai-accent">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label
                    htmlFor="contact-description"
                    className="block font-mono text-xs uppercase tracking-wider text-mirai-muted mb-2"
                  >
                    Project Description <span className="text-mirai-accent">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={5}
                    required
                    value={formData.description}
                    onChange={handleChange('description')}
                    placeholder="Tell us what needs a glow-up, your timeline, and how bold you want to go..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'error-description' : undefined}
                    className="w-full rounded-lg border border-white/15 bg-mirai-bg px-4 py-3 text-sm text-mirai-text placeholder:text-mirai-subtle focus:border-mirai-accent focus:outline-none resize-y"
                  />
                  {errors.description && (
                    <p id="error-description" className="mt-1.5 text-xs text-mirai-accent">
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Status Feedback */}
                {status.type !== 'idle' && (
                  <div
                    role="status"
                    className={`rounded-xl border p-4 text-xs sm:text-sm leading-relaxed flex items-start gap-3 ${
                      status.type === 'success'
                        ? 'border-white/25 bg-mirai-burgundy/30 text-mirai-text'
                        : 'border-mirai-accent/50 bg-mirai-bg/90 text-mirai-muted'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-mirai-accent shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Info className="w-5 h-5 text-mirai-accent shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="space-y-2">
                      <p>{status.message}</p>
                      {status.whatsappLink && (
                        <a
                          href={status.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-mirai-text hover:text-mirai-accent"
                        >
                          <span>Open WhatsApp Chat</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="font-mono text-[11px] text-mirai-subtle">
                  * Sends straight to WhatsApp with your brief.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 rounded-full bg-mirai-text px-7 py-3.5 text-sm font-semibold text-mirai-bg transition-all duration-300 ease-editorial hover:bg-mirai-accent hover:text-mirai-text disabled:opacity-50"
                >
                  <span>{submitting ? 'Opening WhatsApp...' : 'Send via WhatsApp'}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
