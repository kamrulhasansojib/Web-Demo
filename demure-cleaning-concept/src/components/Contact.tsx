import { useState, type FormEvent } from 'react';
import { CheckCircle2, Info, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { Reveal } from './Reveal';

interface DemoFormData {
  name: string;
  email: string;
  phone: string;
  spaceType: string;
  message: string;
}

const INITIAL_FORM: DemoFormData = {
  name: '',
  email: '',
  phone: '',
  spaceType: 'Commercial Office',
  message: '',
};

export function Contact() {
  const [formData, setFormData] = useState<DemoFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormData, string>>>({});
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof DemoFormData, string>> = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name or company contact.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter a valid email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please provide a properly formatted email address.';
    }
    if (formData.phone.trim() && !/^[+\d\s().-]{7,20}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number or leave blank.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please add a brief note (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    // Demonstration UI only: no data is stored or transmitted.
    setPreviewSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setPreviewSubmitted(false);
  };

  const mailtoPreviewHref = `mailto:demurecleaningservicesfl@gmail.com?subject=${encodeURIComponent(
    `Commercial Cleaning Inquiry — ${formData.spaceType}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\nSpace Type: ${formData.spaceType}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F4F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#13A89E] mb-3">
              Direct Contact · South Florida, USA
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43] text-balance mb-5">
              Let&apos;s Talk About Your Cleaning Needs
            </h2>
            <p className="text-base text-[#334E68] leading-relaxed mb-8">
              Reach Demure Cleaning Services directly by phone or email to discuss your commercial
              workspace, confirm service availability, or request additional information.
            </p>

            {/* Primary Call / Email buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <a
                href="tel:+19548343380"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#13A89E] hover:bg-[#0E8A81] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A43]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href="mailto:demurecleaningservicesfl@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#102A43] bg-white hover:bg-[#E8EEF2] border border-[#E8EEF2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E]"
              >
                <Mail className="w-4 h-4 text-[#13A89E]" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>

            {/* Structured contact details */}
            <div className="bg-white rounded-2xl border border-[#E8EEF2] divide-y divide-[#E8EEF2]">
              <div className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#F4F8FA] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#13A89E]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#334E68]">Email</p>
                  <a
                    href="mailto:demurecleaningservicesfl@gmail.com"
                    className="font-display text-sm sm:text-base font-semibold text-[#102A43] hover:text-[#13A89E] transition-colors break-all"
                  >
                    demurecleaningservicesfl@gmail.com
                  </a>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#F4F8FA] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#13A89E]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#334E68]">Phone</p>
                  <a
                    href="tel:+19548343380"
                    className="font-display text-sm sm:text-base font-semibold text-[#102A43] hover:text-[#13A89E] transition-colors tabular-nums"
                  >
                    +1 954-834-3380
                  </a>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#F4F8FA] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#13A89E]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#334E68]">Service Area</p>
                  <p className="font-display text-sm sm:text-base font-semibold text-[#102A43]">
                    South Florida, USA
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Demo Enquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#E8EEF2] p-7 sm:p-9 shadow-sm">
              <div className="pb-6 mb-6 border-b border-[#E8EEF2]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#13A89E] mb-1">
                      Demonstration Form · Preview Only
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#102A43]">
                      Request Information
                    </h3>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-[#F4F8FA] border border-[#E8EEF2] flex items-start gap-3">
                  <Info className="w-5 h-5 text-[#102A43] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-[#334E68] leading-relaxed">
                    <span className="font-semibold text-[#102A43]">Demo Form Notice:</span> This
                    enquiry interface is for design demonstration only. Submitted entries are not
                    stored, logged, or transmitted until connected and authorized by Demure Cleaning
                    Services.
                  </p>
                </div>
              </div>

              {previewSubmitted ? (
                <div className="py-4 space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-6 h-6 text-[#13A89E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#102A43]">
                        Demo Preview Prepared (Not Sent)
                      </h4>
                      <p className="text-sm text-[#334E68] mt-1 leading-relaxed">
                        No data was stored or transmitted. To send your inquiry directly to the
                        business right now, use the pre-filled email button below or call{' '}
                        <span className="font-semibold text-[#102A43] tabular-nums">
                          +1 954-834-3380
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-[#F4F8FA] border border-[#E8EEF2] text-sm space-y-2 text-[#334E68]">
                    <p>
                      <span className="font-semibold text-[#102A43]">Contact:</span> {formData.name}
                    </p>
                    <p>
                      <span className="font-semibold text-[#102A43]">Email:</span> {formData.email}
                    </p>
                    {formData.phone && (
                      <p>
                        <span className="font-semibold text-[#102A43]">Phone:</span>{' '}
                        <span className="tabular-nums">{formData.phone}</span>
                      </p>
                    )}
                    <p>
                      <span className="font-semibold text-[#102A43]">Space Type:</span>{' '}
                      {formData.spaceType}
                    </p>
                    <p>
                      <span className="font-semibold text-[#102A43]">Notes:</span>{' '}
                      {formData.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoPreviewHref}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#13A89E] hover:bg-[#0E8A81] rounded-lg transition-colors duration-150 whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#102A43] bg-[#F4F8FA] hover:bg-[#E8EEF2] border border-[#E8EEF2] rounded-lg transition-colors duration-150 whitespace-nowrap"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Reset Demo Form</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-[#102A43] mb-1.5"
                      >
                        Full Name or Company *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g., Jordan Alvarez / Harbor Suites"
                        className="w-full px-4 py-3 text-sm text-[#102A43] bg-[#F4F8FA] border border-[#E8EEF2] rounded-lg focus:outline-none focus:border-[#13A89E] focus:bg-white transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-sm font-semibold text-[#102A43] mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 text-sm text-[#102A43] bg-[#F4F8FA] border border-[#E8EEF2] rounded-lg focus:outline-none focus:border-[#13A89E] focus:bg-white transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-semibold text-[#102A43] mb-1.5"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+1 (954) 000-0000"
                        className="w-full px-4 py-3 text-sm text-[#102A43] bg-[#F4F8FA] border border-[#E8EEF2] rounded-lg focus:outline-none focus:border-[#13A89E] focus:bg-white transition-colors tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-space"
                        className="block text-sm font-semibold text-[#102A43] mb-1.5"
                      >
                        Workspace Category
                      </label>
                      <select
                        id="enquiry-space"
                        value={formData.spaceType}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, spaceType: e.target.value }))
                        }
                        className="w-full px-4 py-3 text-sm text-[#102A43] bg-[#F4F8FA] border border-[#E8EEF2] rounded-lg focus:outline-none focus:border-[#13A89E] focus:bg-white transition-colors"
                      >
                        <option value="Commercial Office">Commercial Cleaning (General)</option>
                        <option value="Office Interior (Suggested Category)">
                          Office Cleaning (Confirm Availability)
                        </option>
                        <option value="Commercial Facility (Suggested Category)">
                          Facility Cleaning (Confirm Availability)
                        </option>
                        <option value="Floor Care (Suggested Category)">
                          Floor Care (Confirm Availability)
                        </option>
                        <option value="Restroom Care (Suggested Category)">
                          Restroom Cleaning (Confirm Availability)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-semibold text-[#102A43] mb-1.5"
                    >
                      Project or Workspace Notes *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share your commercial workspace details or questions..."
                      className="w-full px-4 py-3 text-sm text-[#102A43] bg-[#F4F8FA] border border-[#E8EEF2] rounded-lg focus:outline-none focus:border-[#13A89E] focus:bg-white transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#1B3A57] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E]"
                    >
                      Preview Demo Submission
                    </button>
                    <p className="text-xs text-[#334E68]">
                      Demonstration only · No visitor data is saved or sent.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
