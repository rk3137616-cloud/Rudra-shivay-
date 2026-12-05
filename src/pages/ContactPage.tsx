import { FormEvent, useState } from 'react';
import { CheckCircle2, ChevronDown, AlertCircle } from 'lucide-react';
import { AGENCY_OFFICES, FAQS, SERVICES } from '../data/agencyData';

interface ContactPageProps {
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
  onClearServices: () => void;
}

interface FormState {
  fullName: string;
  workEmail: string;
  companyUrl: string;
  monthlyBudget: string;
  goals: string;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  companyUrl?: string;
  goals?: string;
}

const BUDGET_OPTIONS = [
  'Under $15,000 / mo ad spend (Diagnostic Sprint)',
  '$15,000 – $50,000 / mo ad spend',
  '$50,000 – $150,000 / mo ad spend',
  '$150,000+ / mo ad spend (Enterprise Squad)',
];

export function ContactPage({
  selectedServiceIds,
  onToggleService,
  onClearServices,
}: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    workEmail: '',
    companyUrl: '',
    monthlyBudget: BUDGET_OPTIONS[1],
    goals: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<{
    referenceId: string;
    fullName: string;
    workEmail: string;
    companyUrl: string;
    monthlyBudget: string;
    services: string[];
  } | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid work email address.';
    }
    if (!form.companyUrl.trim() || !form.companyUrl.includes('.')) {
      nextErrors.companyUrl = 'Please enter your company domain (e.g. company.com).';
    }
    if (!form.goals.trim() || form.goals.trim().length < 12) {
      nextErrors.goals = 'Briefly describe your primary growth goal (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const selectedTitles = SERVICES.filter((s) =>
      selectedServiceIds.includes(s.id)
    ).map((s) => s.title);

    const refId = `KD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedBrief({
      referenceId: refId,
      fullName: form.fullName.trim(),
      workEmail: form.workEmail.trim(),
      companyUrl: form.companyUrl.trim(),
      monthlyBudget: form.monthlyBudget,
      services:
        selectedTitles.length > 0
          ? selectedTitles
          : ['General Growth Diagnostic'],
    });
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setForm({
      fullName: '',
      workEmail: '',
      companyUrl: '',
      monthlyBudget: BUDGET_OPTIONS[1],
      goals: '',
    });
    setErrors({});
    onClearServices();
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-white border-b border-slate-200 pt-16 pb-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-sm font-medium text-blue-700 mb-3">
            Schedule Discovery
          </p>
          <h1 className="font-display text-[clamp(2.25rem,3.5vw,3.25rem)] font-bold tracking-tight text-slate-900 max-w-3xl leading-[1.1]">
            Tell us about your funnel, targets, and current channel mix
          </h1>
          <p className="mt-5 text-base text-slate-600 max-w-2xl leading-relaxed">
            Every inquiry is reviewed directly by a managing partner. Expect a tailored preliminary audit plan within one business day—never an automated sales sequence.
          </p>
        </div>
      </section>

      {/* Main Split: Inquiry Form + Direct Details */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10">
              {submittedBrief ? (
                <div role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-emerald-700 mb-4">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      Discovery Brief Received
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Thank you, {submittedBrief.fullName}
                  </h2>
                  <p className="mt-3 text-base text-slate-600 leading-relaxed">
                    Your inquiry reference{' '}
                    <span className="font-mono text-slate-900 font-medium">
                      {submittedBrief.referenceId}
                    </span>{' '}
                    has been routed to our partner desk. We will follow up at{' '}
                    <span className="font-medium text-slate-900">
                      {submittedBrief.workEmail}
                    </span>{' '}
                    within one business day.
                  </p>

                  <div className="mt-8 pt-6 border-t border-slate-200 space-y-3 text-sm">
                    <div>
                      <span className="text-slate-500">Company Domain:</span>{' '}
                      <span className="font-medium text-slate-900">
                        {submittedBrief.companyUrl}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Monthly Spend Tier:</span>{' '}
                      <span className="font-medium text-slate-900">
                        {submittedBrief.monthlyBudget}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Scoped Disciplines:</span>
                      <ul className="mt-1.5 space-y-1 text-slate-900 font-medium">
                        {submittedBrief.services.map((svc) => (
                          <li key={svc}>— {svc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors min-h-[40px]"
                  >
                    Submit Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-slate-900">
                      Project Discovery Brief
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      All fields marked with * are required.
                    </p>
                  </div>

                  {/* Scope Checkboxes */}
                  <div>
                    <span className="block text-sm font-medium text-slate-900 mb-2.5">
                      Capabilities of Interest (Optional)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICES.map((service) => {
                        const checked = selectedServiceIds.includes(service.id);
                        return (
                          <label
                            key={service.id}
                            className={`flex items-start gap-2.5 p-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                              checked
                                ? 'border-blue-700 bg-blue-50/40 text-slate-900'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleService(service.id)}
                              className="mt-0.5 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                            />
                            <span className="leading-snug font-medium">
                              {service.index}. {service.title}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="Alex Morgan"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${
                          errors.fullName
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-blue-700'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="workEmail"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="workEmail"
                        type="email"
                        value={form.workEmail}
                        onChange={(e) =>
                          setForm({ ...form, workEmail: e.target.value })
                        }
                        aria-invalid={Boolean(errors.workEmail)}
                        placeholder="alex@company.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${
                          errors.workEmail
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-blue-700'
                        }`}
                      />
                      {errors.workEmail && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.workEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="companyUrl"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Company Website *
                      </label>
                      <input
                        id="companyUrl"
                        type="text"
                        value={form.companyUrl}
                        onChange={(e) =>
                          setForm({ ...form, companyUrl: e.target.value })
                        }
                        aria-invalid={Boolean(errors.companyUrl)}
                        placeholder="https://company.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${
                          errors.companyUrl
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-blue-700'
                        }`}
                      />
                      {errors.companyUrl && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.companyUrl}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="monthlyBudget"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Current Monthly Media Budget
                      </label>
                      <select
                        id="monthlyBudget"
                        value={form.monthlyBudget}
                        onChange={(e) =>
                          setForm({ ...form, monthlyBudget: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="goals"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Quarterly Targets &amp; Current Bottlenecks *
                    </label>
                    <textarea
                      id="goals"
                      rows={4}
                      value={form.goals}
                      onChange={(e) =>
                        setForm({ ...form, goals: e.target.value })
                      }
                      aria-invalid={Boolean(errors.goals)}
                      placeholder="Example: Looking to reduce Google Ads cost per SQL below $900 while building non-branded organic comparison pages ahead of Q3."
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${
                        errors.goals
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-blue-700'
                      }`}
                    />
                    {errors.goals && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.goals}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="px-6 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors min-h-[44px] whitespace-nowrap"
                    >
                      Submit Discovery Brief
                    </button>
                    <span className="text-xs text-slate-500">
                      Response within 1 business day from a senior partner.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Direct Contact & Offices */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-8">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Direct Partner Desk
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Prefer to send an RFP or NDA before scheduling? Reach our partner desk directly.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm">
                <div>
                  <span className="text-slate-500">New Partnerships:</span>{' '}
                  <a
                    href="mailto:hello@kestreldigital.co"
                    className="font-medium text-blue-700 hover:underline"
                  >
                    hello@kestreldigital.co
                  </a>
                </div>
                <div>
                  <span className="text-slate-500">Press &amp; Speaking:</span>{' '}
                  <a
                    href="mailto:editorial@kestreldigital.co"
                    className="font-medium text-blue-700 hover:underline"
                  >
                    editorial@kestreldigital.co
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8">
              <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
                Operating Studios
              </h2>
              <div className="divide-y divide-slate-100">
                {AGENCY_OFFICES.map((office) => (
                  <div key={office.city} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="font-medium text-slate-900 text-sm">
                      {office.city}
                    </div>
                    <div className="text-sm text-slate-600">{office.address}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {office.region}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-8">
            Common Engagement Questions
          </h2>
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-display text-base sm:text-lg font-semibold text-slate-900 hover:text-blue-700 transition-colors min-h-[44px]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed pr-8">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
