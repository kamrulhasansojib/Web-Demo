import { useState, useEffect, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Building2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/business';

interface ContactProps {
  selectedService: string;
  onClearSelectedService: () => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact({
  selectedService,
  onClearSelectedService,
}: ContactProps) {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: selectedService || SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDemo, setSubmittedDemo] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setSubmittedDemo(false);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailValue = formData.email.trim();
    if (!emailValue) {
      nextErrors.email = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message =
        'Please share a brief description of the work you would like to discuss.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedDemo(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: SERVICES[0].title,
      message: '',
    });
    setErrors({});
    setSubmittedDemo(false);
    onClearSelectedService();
  };

  return (
    <section
      id="contact"
      className="bg-[#FAF9F6] py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Direct business contact details */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#202A35]/65 mb-3">
              Direct Contact Information
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202A35] text-balance">
              Need Help Looking After Your Property?
            </h2>

            <p className="mt-4 text-base text-[#202A35]/75 leading-relaxed">
              Reach out directly to confirm service details, discuss property
              requirements, or check availability with the business.
            </p>

            <div className="mt-8 bg-white rounded-xl border border-[#202A35]/10 divide-y divide-[#202A35]/10">
              <div className="p-5 flex items-start gap-4">
                <Building2
                  className="w-5 h-5 text-[#E98B42] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#202A35]/55">
                    Business
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#202A35]">
                    {BUSINESS_INFO.name}
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[#E98B42] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#202A35]/55">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#202A35]">
                    Prescot, England, UK
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[#E98B42] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#202A35]/55">Phone</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-0.5 inline-block text-sm sm:text-base font-semibold text-[#202A35] hover:text-[#D67A33] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <Mail
                  className="w-5 h-5 text-[#E98B42] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#202A35]/55">Email</p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="mt-0.5 inline-block text-sm sm:text-base font-semibold text-[#202A35] hover:text-[#D67A33] transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#202A35] bg-[#E98B42] hover:bg-[#D67A33] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A35]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF9F6] bg-[#202A35] hover:bg-[#2C3947] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B42]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send an Email</span>
              </a>
            </div>
          </div>

          {/* Demonstration-only enquiry form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-[#202A35]/10 p-6 sm:p-10">
              <div className="pb-6 border-b border-[#202A35]/10">
                <h3 className="font-display text-2xl font-semibold text-[#202A35] tracking-tight">
                  Enquiry Form Interface
                </h3>
                <p className="mt-2 text-sm text-[#202A35]/70">
                  Demonstration preview only. No entered details are saved,
                  stored, or transmitted. To contact Precision Property Care,
                  please use the phone or email buttons alongside this form.
                </p>
              </div>

              {submittedDemo ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 bg-[#FAF9F6] rounded-xl border border-[#202A35]/15 p-6 sm:p-8 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#202A35] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-xl font-semibold text-[#202A35]">
                        Demonstration Preview Completed
                      </h4>
                      <p className="mt-2 text-sm text-[#202A35]/75 leading-relaxed">
                        This form is an interface demonstration only. No message
                        has been sent and none of the details you entered have
                        been stored.
                      </p>
                      <p className="mt-3 text-sm text-[#202A35]/80">
                        To make a real enquiry regarding{' '}
                        <span className="font-semibold">{formData.service}</span>
                        , please contact Precision Property Care directly via{' '}
                        <a
                          href={BUSINESS_INFO.phoneHref}
                          className="underline font-semibold hover:text-[#D67A33]"
                        >
                          {BUSINESS_INFO.phone}
                        </a>{' '}
                        or{' '}
                        <a
                          href={BUSINESS_INFO.emailHref}
                          className="underline font-semibold hover:text-[#D67A33]"
                        >
                          {BUSINESS_INFO.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#202A35] bg-white hover:bg-[#EFF1F3] border border-[#202A35]/20 rounded-lg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Reset Demonstration Form</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-medium text-[#202A35] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="off"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-4 py-3 text-sm text-[#202A35] bg-[#FAF9F6] border border-[#202A35]/15 rounded-lg placeholder:text-[#202A35]/40 focus:outline-none focus:border-[#202A35] focus:ring-2 focus:ring-[#E98B42]/40"
                      />
                      {errors.name && (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-sm font-medium text-[#202A35] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="off"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="you@example.co.uk"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-4 py-3 text-sm text-[#202A35] bg-[#FAF9F6] border border-[#202A35]/15 rounded-lg placeholder:text-[#202A35]/40 focus:outline-none focus:border-[#202A35] focus:ring-2 focus:ring-[#E98B42]/40"
                      />
                      {errors.email && (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-medium text-[#202A35] mb-2"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="off"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="+44"
                        className="w-full px-4 py-3 text-sm text-[#202A35] bg-[#FAF9F6] border border-[#202A35]/15 rounded-lg placeholder:text-[#202A35]/40 focus:outline-none focus:border-[#202A35] focus:ring-2 focus:ring-[#E98B42]/40 tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-sm font-medium text-[#202A35] mb-2"
                      >
                        Service Area
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        value={formData.service}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            service: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 text-sm text-[#202A35] bg-[#FAF9F6] border border-[#202A35]/15 rounded-lg focus:outline-none focus:border-[#202A35] focus:ring-2 focus:ring-[#E98B42]/40"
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
                      htmlFor="enquiry-message"
                      className="block text-sm font-medium text-[#202A35] mb-2"
                    >
                      Property Support Details
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Briefly describe the tasks or property maintenance support you would like to enquire about..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full px-4 py-3 text-sm text-[#202A35] bg-[#FAF9F6] border border-[#202A35]/15 rounded-lg placeholder:text-[#202A35]/40 focus:outline-none focus:border-[#202A35] focus:ring-2 focus:ring-[#E98B42]/40 resize-y"
                    />
                    {errors.message && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#202A35] bg-[#E98B42] hover:bg-[#D67A33] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A35]"
                    >
                      Preview Enquiry Submission
                    </button>
                    <p className="text-xs text-[#202A35]/60">
                      Demonstration only — no data is stored or sent.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
