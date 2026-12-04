import { InquirySaved } from '../components/InquirySaved';
import { inquiryLimits } from '../data/inquiry';
import { useInquiryDraft } from '../components/useInquiryDraft';
import { SocialIcon } from '../components/SocialIcon';
import { InquiryEmailActions } from '../components/InquiryEmailActions';
import { RouteLink } from '../components/RouteLink';
import { useMemo } from 'react';
import {
  AlertCircle,
  ExternalLink,
  FileBadge,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SiteContent } from '../data/content';
import { ABOUT_OVERVIEW } from '../data/aboutData';
import { BULLETINS_PAGE_DATA } from '../data/resourcesData';
import { ProposalRequest } from './HomePage';

interface ContactPageProps {
  content: SiteContent;
  proposalRequest: ProposalRequest | null;
}

export function ContactPage({
  content,
  proposalRequest,
}: ContactPageProps) {
  const {
    formName, setFormName, formEmail, setFormEmail, formOrg, setFormOrg,
    formService, setFormService, formMessage, setFormMessage,
    fieldErrors, clearFieldError, preparedDraft, handleFormSubmit, prepareEmail, returnToForm,
    saved, saving, submissionError,
    nameInputRef, emailInputRef, orgInputRef, serviceInputRef, messageInputRef,
  } = useInquiryDraft(content.hero.primaryCta, proposalRequest, 120);

  const hasFieldErrors = Object.values(fieldErrors).some(Boolean);

  // Build unique service/inquiry options from existing site content + requested topic
  const serviceOptions = useMemo(() => {
    const base = [
      ...content.services.items.map((srv) => srv.title),
      content.subpages.platform.title,
      content.subpages.bulletins.title,
      content.subpages.training.title,
      content.subpages.digitalSolutions.title,
    ];
    if (formService && !base.includes(formService)) {
      return [formService, ...base];
    }
    return base;
  }, [content, formService]);


  return (
    <div className="bg-[#F3F9F7]">
      {/* Page Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EDF6F4] via-[#F3F9F7] to-white border-b border-[#DBE8E2] py-12 sm:py-16">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
          viewBox="0 0 1440 320"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 220 C 260 155, 560 265, 920 190 C 1160 140, 1320 185, 1500 135"
            fill="none"
            stroke="#0095D9"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />
          <path
            d="M-40 265 C 290 215, 620 295, 970 230 C 1200 188, 1340 220, 1510 180"
            fill="none"
            stroke="#56B317"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#5A7082]"
          >
            <RouteLink
              route="home"
              className="hover:text-[#0095D9] transition-colors focus-ring rounded cursor-pointer"
            >
              Home
            </RouteLink>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0C2340]">Contact Us</span>
          </nav>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#0095D9]">
                {ABOUT_OVERVIEW.eyebrow}
              </p>
              <h1 className="mt-2 text-3xl sm:text-[42px] font-extrabold text-[#0C2340] leading-[1.14] tracking-tight">
                {content.contact.heading}
              </h1>
              <div
                className="w-16 h-1 bg-[#56B317] rounded-full mt-4"
                aria-hidden="true"
              />
              <p data-reveal className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#3B5063] max-w-2xl">
                {content.contact.subheading}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white/95 rounded-2xl border border-[#DBE8E2] p-5 flex items-center gap-4">
                <img
                  src="/assets/chashma-sar-logo.png"
                  alt={content.brand.name}
                  className="h-12 w-auto object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-[#0C2340] tracking-wide">
                    {content.brand.name}
                  </div>
                  <div className="text-[11px] font-semibold text-[#56B317] tracking-wider">
                    {content.brand.subtitle}
                  </div>
                  <p className="mt-1 text-xs text-[#435768] leading-snug">
                    {content.contact.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Directory & Inquiry Form */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Methods & Verified Organization Details */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#DBE8E2] p-6 sm:p-7">
              <h2 className="text-lg font-bold text-[#0C2340]">
                Direct Contact Methods
              </h2>
              <div
                className="w-12 h-1 bg-[#56B317] rounded-full mt-2.5"
                aria-hidden="true"
              />

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#E6F5FC] flex items-center justify-center text-[#0095D9] shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold text-[#5A7082]">
                      {content.contact.emailLabel}
                    </dt>
                    <dd className="mt-0.5 space-y-1">
                      <div>
                        <a
                          href={`mailto:${content.contact.email}`}
                          className="font-semibold text-[#0C2340] hover:text-[#0095D9] transition-colors break-all focus-ring rounded"
                        >
                          {content.contact.email}
                        </a>
                      </div>
                      <div>
                        <a
                          href="mailto:b.rahmani@chashma-sar.com"
                          className="text-xs font-medium text-[#435768] hover:text-[#0095D9] transition-colors break-all focus-ring rounded"
                        >
                          b.rahmani@chashma-sar.com
                        </a>
                      </div>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F0F9E8] flex items-center justify-center text-[#56B317] shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#5A7082]">
                      {content.contact.phoneLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href="tel:+93796645685"
                        dir="ltr"
                        className="font-semibold text-[#0C2340] hover:text-[#0095D9] transition-colors tabular-nums focus-ring rounded inline-block"
                      >
                        {content.contact.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#E6F5FC] flex items-center justify-center text-[#0095D9] shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#5A7082]">
                      {content.contact.addressLabel}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0C2340]">
                      {content.contact.address}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Official Registration & Official Channels Card */}
            <div className="bg-[#094A25] rounded-2xl p-6 sm:p-7 text-white">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#9EE04B]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Registered Consultancy</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E2F0E8]">
                {ABOUT_OVERVIEW.registrationLine}
              </p>

              <dl className="mt-4 pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <FileBadge
                    className="w-4 h-4 text-[#84CC16] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[#C7DFD1]">
                      {content.contact.licenseLabel}
                    </dt>
                    <dd className="font-bold text-white tabular-nums">
                      {content.contact.license}
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <FileText
                    className="w-4 h-4 text-[#84CC16] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[#C7DFD1]">
                      {content.contact.tinLabel}
                    </dt>
                    <dd
                      dir="ltr"
                      className="font-bold text-white tabular-nums inline-block"
                    >
                      {content.contact.tin}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 pt-4 border-t border-white/15">
                <div className="text-xs font-semibold text-[#C7DFD1] mb-2.5">
                  Official Updates &amp; Profiles
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {BULLETINS_PAGE_DATA.subscription.channels.map((channel) => (
                    <a
                      key={channel.label}
                      data-stagger
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors focus-ring"
                    >
                      <SocialIcon platform={channel.label} className="w-3.5 h-3.5 text-[#84CC16]" />
                      <span>{channel.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Technical Proposal & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="relative bg-white rounded-2xl border border-[#DBE8E2] shadow-[0_8px_28px_rgba(12,35,64,0.05)] overflow-hidden p-6 sm:p-9">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 start-0 w-64 h-28 opacity-75"
                viewBox="0 0 260 112"
              >
                <path
                  d="M0 32 Q 70 28 125 75 T 230 112 L 0 112 Z"
                  fill="#E0F3FC"
                />
                <path
                  d="M0 78 Q 95 72 175 112 L 0 112 Z"
                  fill="#9FE248"
                  fillOpacity="0.6"
                />
              </svg>

              <div className="relative z-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0C2340]">
                  {content.contact.formTitle}
                </h2>
                <div
                  className="w-12 h-1 bg-[#56B317] rounded-full mt-2.5"
                  aria-hidden="true"
                />

                {saved ? (
                  <InquirySaved onReset={() => returnToForm(true)} resetLabel={content.contact.resetFormLabel} />
                ) : preparedDraft ? (
                  <div
                    data-motion-enter
                    className="mt-6 rounded-2xl bg-[#F3F9F7] border border-[#CFE0D8] p-6 sm:p-7 space-y-5"
                  >
                    <div className="flex items-start gap-3">
                      <Mail
                        className="w-6 h-6 text-[#56B317] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-lg font-bold text-[#094A25]">
                          {content.contact.draftTitle}
                        </h3>
                        <p id="contact-email-instructions" className="mt-1.5 text-sm leading-relaxed text-[#3B5063]">
                          {content.contact.draftBody}
                        </p>
                      </div>
                    </div>

                    <dl className="rounded-xl bg-white border border-[#DBE8E2] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <dt className="font-semibold text-[#5A7082]">
                          {content.contact.nameLabel}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#0C2340]">
                          {preparedDraft.name}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#5A7082]">
                          {content.contact.emailInputLabel}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#0C2340]">
                          {preparedDraft.email}
                        </dd>
                      </div>
                      {preparedDraft.organization && (
                        <div>
                          <dt className="font-semibold text-[#5A7082]">
                            Organization
                          </dt>
                          <dd className="mt-0.5 font-semibold text-[#0C2340]">
                            {preparedDraft.organization}
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt className="font-semibold text-[#5A7082]">
                          {content.contact.serviceSelectLabel}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#0C2340]">
                          {preparedDraft.service}
                        </dd>
                      </div>
                      <div className="sm:col-span-2 pt-2 border-t border-[#E8F1ED]">
                        <dt className="font-semibold text-[#5A7082]">
                          {content.contact.messageLabel}
                        </dt>
                        <dd className="mt-1 text-[#2A3F54] whitespace-pre-wrap leading-relaxed">
                          {preparedDraft.message}
                        </dd>
                      </div>
                    </dl>

                    <InquiryEmailActions
                      recipient={content.contact.email}
                      draft={preparedDraft}
                      instructionsId="contact-email-instructions"
                      resetLabel={content.contact.resetFormLabel}
                      onEdit={() => returnToForm(false)}
                      onReset={() => returnToForm(true)}
                    />
                  </div>
                ) : (
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    className="mt-6"
                    aria-busy={saving}
                  >
                    <fieldset disabled={saving} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                          >
                            {content.contact.nameLabel}{' '}
                            <span className="text-[#0095D9]" aria-hidden="true">
                              *
                            </span>
                          </label>
                          <input
                            ref={nameInputRef}
                            id="contact-name"
                            maxLength={inquiryLimits.name}
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={formName}
                            onChange={(e) => {
                              setFormName(e.target.value);
                              clearFieldError('name');
                            }}
                            aria-invalid={Boolean(fieldErrors.name)}
                            aria-describedby={
                              fieldErrors.name ? 'contact-name-error' : undefined
                            }
                            className={`w-full px-3.5 py-2.5 rounded-lg border bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring ${
                              fieldErrors.name
                                ? 'border-[#B91C1C]'
                                : 'border-[#D4E2DC]'
                            }`}
                            required
                          />
                          {fieldErrors.name && (
                            <p
                              id="contact-name-error"
                              className="mt-1 text-xs font-medium text-[#B91C1C]"
                            >
                              {fieldErrors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                          >
                            {content.contact.emailInputLabel}{' '}
                            <span className="text-[#0095D9]" aria-hidden="true">
                              *
                            </span>
                          </label>
                          <input
                            ref={emailInputRef}
                            id="contact-email"
                            maxLength={inquiryLimits.email}
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formEmail}
                            onChange={(e) => {
                              setFormEmail(e.target.value);
                              clearFieldError('email');
                            }}
                            aria-invalid={Boolean(fieldErrors.email)}
                            aria-describedby={
                              fieldErrors.email
                                ? 'contact-email-error'
                                : undefined
                            }
                            className={`w-full px-3.5 py-2.5 rounded-lg border bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring ${
                              fieldErrors.email
                                ? 'border-[#B91C1C]'
                                : 'border-[#D4E2DC]'
                            }`}
                            required
                          />
                          {fieldErrors.email && (
                            <p
                              id="contact-email-error"
                              className="mt-1 text-xs font-medium text-[#B91C1C]"
                            >
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-org"
                            className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                          >
                            {content.contact.orgLabel}
                          </label>
                          <input
                            ref={orgInputRef}
                            id="contact-org"
                            maxLength={inquiryLimits.organization}
                            name="organization"
                            type="text"
                            autoComplete="organization"
                            value={formOrg}
                            onChange={(e) => {
                              setFormOrg(e.target.value);
                              clearFieldError('organization');
                            }}
                            aria-invalid={Boolean(fieldErrors.organization)}
                            aria-describedby={fieldErrors.organization ? 'contact-org-error' : undefined}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4E2DC] bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring"
                          />
                          {fieldErrors.organization && (
                            <p id="contact-org-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                              {fieldErrors.organization}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-service"
                            className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                          >
                            {content.contact.serviceSelectLabel}
                          </label>
                          <select
                            ref={serviceInputRef}
                            id="contact-service"
                            name="service"
                            value={formService}
                            onChange={(e) => {
                              setFormService(e.target.value);
                              clearFieldError('service');
                            }}
                            aria-invalid={Boolean(fieldErrors.service)}
                            aria-describedby={fieldErrors.service ? 'contact-service-error' : undefined}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4E2DC] bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring"
                          >
                            <option value="">{content.hero.primaryCta}</option>
                            {serviceOptions.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          {fieldErrors.service && (
                            <p id="contact-service-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                              {fieldErrors.service}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-[#2A3F54] mb-1.5"
                        >
                          {content.contact.messageLabel}{' '}
                          <span className="text-[#0095D9]" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <textarea
                          ref={messageInputRef}
                          id="contact-message"
                          maxLength={inquiryLimits.message}
                          name="message"
                          rows={5}
                          value={formMessage}
                          onChange={(e) => {
                            setFormMessage(e.target.value);
                            clearFieldError('message');
                          }}
                          aria-invalid={Boolean(fieldErrors.message)}
                          aria-describedby={
                            fieldErrors.message
                              ? 'contact-message-error'
                              : undefined
                          }
                          className={`w-full px-3.5 py-2.5 rounded-lg border bg-[#FBFDFC] text-sm text-[#0C2340] focus-ring ${
                            fieldErrors.message
                              ? 'border-[#B91C1C]'
                              : 'border-[#D4E2DC]'
                          }`}
                          required
                        />
                        {fieldErrors.message && (
                          <p
                            id="contact-message-error"
                            className="mt-1 text-xs font-medium text-[#B91C1C]"
                          >
                            {fieldErrors.message}
                          </p>
                        )}
                      </div>

                      {hasFieldErrors && (
                        <div
                          role="alert"
                          className="flex items-start gap-2 rounded-lg bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
                        >
                          <AlertCircle
                            className="w-4 h-4 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{content.contact.validationError}</span>
                        </div>
                      )}
                      {submissionError && (
                        <p role="alert" className="text-xs font-medium text-[#B91C1C]">{submissionError}</p>
                      )}

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#56B317] hover:bg-[#489912] text-white text-sm font-semibold transition-colors focus-ring cursor-pointer disabled:opacity-60"
                          >
                            <Mail className="w-4 h-4" aria-hidden="true" />
                            <span>{saving ? 'Saving…' : 'Send Inquiry'}</span>
                          </button>
                          <button type="button" onClick={prepareEmail} className="rounded-lg border border-[#DBE8E2] bg-white px-4 py-2.5 text-xs font-semibold text-[#0C2340] hover:bg-[#F3F9F7] focus-ring cursor-pointer disabled:opacity-60">
                            {content.contact.submitLabel}
                          </button>
                        </div>

                        <span className="text-xs text-[#5A7082]">
                          Direct inquiries:{' '}
                          <a
                            href={`mailto:${content.contact.email}`}
                            className="font-semibold text-[#0095D9] hover:text-[#0C2340] transition-colors"
                          >
                            {content.contact.email}
                          </a>
                        </span>
                      </div>
                    </fieldset>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
