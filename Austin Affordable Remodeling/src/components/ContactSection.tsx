import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Info, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteContent';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  details: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  details?: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [formState, setFormState] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    service: preselectedService || SERVICES[0].title,
    details: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [demoPreviewData, setDemoPreviewData] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formState.fullName.trim()) {
      nextErrors.fullName = 'Please enter a name for the demonstration preview.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formState.email.trim() || !emailPattern.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address format.';
    }
    if (formState.phone.trim()) {
      const digitsOnly = formState.phone.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        nextErrors.phone = 'Please enter at least 7 digits for a phone number.';
      }
    }
    if (!formState.details.trim()) {
      nextErrors.details = 'Please add a short project note to preview the form.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    // Demonstration only: do NOT submit, transmit, or persist customer information.
    setDemoPreviewData({ ...formState });
  };

  const handleResetDemo = () => {
    setDemoPreviewData(null);
    setErrors({});
    setFormState({
      fullName: '',
      email: '',
      phone: '',
      service: SERVICES[0].title,
      details: '',
    });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Public Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#8E6E35] mb-3">
              Contact &amp; Inquiries
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1D1B] tracking-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Talk About Your Next Home Project
            </h2>
            <p className="text-sm sm:text-base text-[#5B5750] leading-relaxed mb-8">
              Reach out directly using the publicly listed phone number or email address
              below, or preview the interactive estimate request interface.
            </p>

            {/* Public Contact Details */}
            <div className="border-t border-[#DFD6C8] divide-y divide-[#EAE2D6] mb-8">
              <div className="py-4 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#8E6E35] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#5B5750] mb-0.5">Phone</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-base font-semibold text-[#1E1D1B] hover:text-[#8E6E35] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#8E6E35] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#5B5750] mb-0.5">Email</p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-base font-semibold text-[#1E1D1B] hover:text-[#8E6E35] transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#8E6E35] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#5B5750] mb-0.5">Location</p>
                  <p className="text-base font-medium text-[#1E1D1B]">
                    {BUSINESS_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1E1D1B] hover:bg-[#8E6E35] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#1E1D1B] bg-[#F2ECE3] hover:bg-[#EAE2D6] border border-[#DFD6C8] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Demonstration-Only Estimate Request UI */}
          <div className="lg:col-span-7 bg-white border border-[#DFD6C8] rounded-sm p-6 sm:p-9">
            <div className="flex items-start gap-3 p-4 mb-6 bg-[#F2ECE3] border border-[#DFD6C8] rounded-sm">
              <Info className="w-5 h-5 text-[#8E6E35] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-[#2D2B28] leading-relaxed">
                <span className="font-semibold text-[#1E1D1B]">
                  Demonstration Form Only:
                </span>{' '}
                This estimate request interface does not submit, transmit, or store
                customer information until connected and approved by Austin Affordable
                Remodeling. Use the Call Now or Send Email buttons for direct contact.
              </div>
            </div>

            {demoPreviewData ? (
              <div className="py-6">
                <div className="flex items-center gap-3 text-[#1E1D1B] mb-3">
                  <CheckCircle2 className="w-6 h-6 text-[#8E6E35] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold">
                    Demo Preview Generated (Not Submitted)
                  </h3>
                </div>
                <p className="text-sm text-[#5B5750] mb-6 leading-relaxed">
                  No data was sent or saved. Below is a visual preview of how an estimate
                  request summary would appear once this form is wired to a business inbox.
                </p>

                <dl className="bg-[#FAF8F4] border border-[#DFD6C8] rounded-sm p-5 space-y-3 text-sm mb-6">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B5750]">Name</dt>
                    <dd className="font-medium text-[#1E1D1B]">{demoPreviewData.fullName}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B5750]">Email</dt>
                    <dd className="font-medium text-[#1E1D1B]">{demoPreviewData.email}</dd>
                  </div>
                  {demoPreviewData.phone && (
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#5B5750]">Phone</dt>
                      <dd className="font-medium text-[#1E1D1B] tabular-nums">
                        {demoPreviewData.phone}
                      </dd>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#5B5750]">Service Area</dt>
                    <dd className="font-medium text-[#1E1D1B]">{demoPreviewData.service}</dd>
                  </div>
                  <div className="pt-2 border-t border-[#EAE2D6]">
                    <dt className="text-[#5B5750] mb-1">Project Notes</dt>
                    <dd className="text-[#1E1D1B] leading-relaxed">{demoPreviewData.details}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="px-5 py-2.5 text-sm font-semibold text-[#1E1D1B] bg-[#F2ECE3] hover:bg-[#EAE2D6] border border-[#DFD6C8] rounded-sm transition-colors cursor-pointer min-h-[44px]"
                  >
                    Reset Demo Form
                  </button>
                  <a
                    href={`${BUSINESS_INFO.emailHref}?subject=${encodeURIComponent(
                      `Estimate Inquiry: ${demoPreviewData.service}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1E1D1B] hover:bg-[#8E6E35] rounded-sm transition-colors min-h-[44px]"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email Client Instead</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="demo-full-name"
                      className="block text-xs font-semibold text-[#1E1D1B] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="demo-full-name"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-3 text-sm text-[#1E1D1B] bg-[#FAF8F4] border border-[#DFD6C8] rounded-sm focus:border-[#8E6E35] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block text-xs font-semibold text-[#1E1D1B] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 text-sm text-[#1E1D1B] bg-[#FAF8F4] border border-[#DFD6C8] rounded-sm focus:border-[#8E6E35] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="block text-xs font-semibold text-[#1E1D1B] mb-2"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="(512) 555-0100"
                      className="w-full px-4 py-3 text-sm text-[#1E1D1B] bg-[#FAF8F4] border border-[#DFD6C8] rounded-sm focus:border-[#8E6E35] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-service"
                      className="block text-xs font-semibold text-[#1E1D1B] mb-2"
                    >
                      Service Category
                    </label>
                    <select
                      id="demo-service"
                      value={formState.service}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="w-full px-4 py-3 text-sm text-[#1E1D1B] bg-[#FAF8F4] border border-[#DFD6C8] rounded-sm focus:border-[#8E6E35] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-details"
                    className="block text-xs font-semibold text-[#1E1D1B] mb-2"
                  >
                    Project Overview
                  </label>
                  <textarea
                    id="demo-details"
                    rows={4}
                    value={formState.details}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, details: e.target.value }))
                    }
                    placeholder="Describe the room or exterior area you are considering updating..."
                    className="w-full px-4 py-3 text-sm text-[#1E1D1B] bg-[#FAF8F4] border border-[#DFD6C8] rounded-sm focus:border-[#8E6E35] focus:outline-none resize-y"
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.details}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3.5 text-sm font-semibold text-white bg-[#1E1D1B] hover:bg-[#8E6E35] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                  >
                    Preview Demo Request
                  </button>
                  <span className="text-xs text-[#5B5750]">
                    Demo UI only · No information is saved or sent
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
