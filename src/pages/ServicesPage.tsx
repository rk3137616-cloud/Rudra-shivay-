import { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { ENGAGEMENT_TIERS, SERVICES } from '../data/agencyData';
import { PageRoute, ServiceCategory } from '../types/agency';

interface ServicesPageProps {
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
  onNavigate: (page: PageRoute) => void;
}

const CATEGORY_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'paid-acquisition', label: 'Paid Acquisition' },
  { id: 'search-content', label: 'Search & Content' },
  { id: 'lifecycle-crm', label: 'Lifecycle & CRM' },
  { id: 'analytics-cro', label: 'Analytics & CRO' },
];

export function ServicesPage({
  selectedServiceIds,
  onToggleService,
  onNavigate,
}: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>(
    'quarterly'
  );

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <div>
      {/* Header */}
      <section className="bg-white border-b border-slate-200 pt-16 pb-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-sm font-medium text-blue-700 mb-3">
            Services &amp; Engagement Models
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-display text-[clamp(2.25rem,3.5vw,3.25rem)] font-bold tracking-tight text-slate-900 max-w-3xl leading-[1.1]">
              Full-funnel digital marketing disciplines built for measurable payback
            </h1>
            {selectedServiceIds.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                Continue with {selectedServiceIds.length} Selected
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="mt-5 text-base text-slate-600 max-w-2xl leading-relaxed">
            Select individual capabilities to attach to your discovery brief, or partner with a dedicated cross-functional pod on a monthly or quarterly retainer.
          </p>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter marketing services"
            className="mt-10 inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Catalog */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredServices.map((service) => {
            const isAdded = selectedServiceIds.includes(service.id);
            return (
              <div
                key={service.id}
                className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.timeline}</span>
                    </div>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                    {service.index}. {service.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xs font-semibold text-slate-500 mb-2.5">
                        Target Outcomes
                      </h3>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {service.outcomes.map((outcome) => (
                          <li key={outcome} className="leading-snug">
                            — {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-slate-500 mb-2.5">
                        Core Deliverables
                      </h3>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {service.deliverables.map((item) => (
                          <li key={item} className="leading-snug">
                            — {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors min-h-[40px] whitespace-nowrap ${
                      isAdded
                        ? 'bg-slate-900 text-white hover:bg-slate-800'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Added to Inquiry Brief
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        Add to Inquiry Brief
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
                  >
                    Request Scope
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparent Engagement Tiers */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-2">
                Engagement Structure
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Transparent retainers without hidden media markups
              </h2>
            </div>

            {/* Billing Cycle Switch inside section */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('quarterly')}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  billingCycle === 'quarterly'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Quarterly Commit (-12%)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENGAGEMENT_TIERS.map((tier) => {
              const price =
                billingCycle === 'monthly'
                  ? tier.monthlyPrice
                  : tier.quarterlyPrice;

              return (
                <div
                  key={tier.id}
                  className={`rounded-xl p-8 flex flex-col justify-between border ${
                    tier.recommended
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-900 border-slate-200'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-medium mb-3 ${
                        tier.recommended ? 'text-blue-300' : 'text-slate-500'
                      }`}
                    >
                      {tier.recommended ? 'Most Common Partnership' : 'Fixed Scope'}
                    </div>
                    <h3 className="font-display text-xl font-semibold">
                      {tier.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        tier.recommended ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {tier.audience}
                    </p>

                    <div className="mt-6 pt-6 border-t border-current/10">
                      <div className="font-mono text-3xl font-medium tabular-nums">
                        {price}
                      </div>
                      <div
                        className={`mt-1 text-xs ${
                          tier.recommended ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {tier.cadence}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              tier.recommended
                                ? 'text-blue-400'
                                : 'text-blue-700'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              tier.recommended
                                ? 'text-slate-200'
                                : 'text-slate-700'
                            }
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className={`mt-8 w-full py-3 px-4 text-sm font-semibold rounded-lg transition-colors min-h-[44px] ${
                      tier.recommended
                        ? 'bg-white text-slate-900 hover:bg-slate-100'
                        : 'bg-blue-700 text-white hover:bg-blue-800'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
