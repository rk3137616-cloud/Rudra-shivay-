import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/agencyData';
import { CaseStudy, PageRoute } from '../types/agency';
import { ResilientImage } from '../components/ResilientImage';

interface WorkPageProps {
  selectedSlug: string | null;
  onSelectStudy: (slug: string | null) => void;
  onNavigate: (page: PageRoute) => void;
}

const INDUSTRIES: ('All' | CaseStudy['industry'])[] = [
  'All',
  'B2B SaaS',
  'E-Commerce',
  'Fintech',
];

export function WorkPage({
  selectedSlug,
  onSelectStudy,
  onNavigate,
}: WorkPageProps) {
  const [industryFilter, setIndustryFilter] = useState<
    'All' | CaseStudy['industry']
  >('All');

  const activeStudy = selectedSlug
    ? CASE_STUDIES.find((item) => item.slug === selectedSlug) ?? null
    : null;

  if (activeStudy) {
    return (
      <div className="bg-white">
        <div className="max-w-[1000px] mx-auto px-6 py-14">
          <button
            type="button"
            onClick={() => onSelectStudy(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-8 min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to All Case Studies
          </button>

          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 mb-3">
            <span>{activeStudy.client}</span>
            <span aria-hidden="true">·</span>
            <span>{activeStudy.industry}</span>
            <span aria-hidden="true">·</span>
            <span>{activeStudy.timeframe}</span>
          </div>

          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.1]">
            {activeStudy.title}
          </h1>

          <div className="mt-5 font-mono text-xl font-medium text-blue-700 tabular-nums">
            {activeStudy.headlineMetric}
          </div>

          <div className="mt-8 aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <ResilientImage
              src={activeStudy.image}
              alt={activeStudy.imageAlt}
              aspectClassName="aspect-[16/9]"
              className="w-full h-full object-cover"
              fallbackTitle={activeStudy.client}
            />
          </div>

          {/* Summary & Challenge */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-slate-200">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900 mb-3">
                01. Situation &amp; Context
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {activeStudy.summary}
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900 mb-3">
                02. Core Bottleneck
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {activeStudy.challenge}
              </p>
            </div>
          </div>

          {/* Strategy Execution */}
          <div className="py-12 border-b border-slate-200">
            <h2 className="font-display text-xl font-semibold text-slate-900 mb-6">
              03. Execution &amp; Architecture
            </h2>
            <ol className="space-y-4">
              {activeStudy.strategy.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-4 text-base text-slate-700 leading-relaxed"
                >
                  <span className="font-mono text-sm font-medium text-blue-700 mt-1 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Channel Breakdown Table */}
          <div className="py-12 border-b border-slate-200">
            <h2 className="font-display text-xl font-semibold text-slate-900 mb-6">
              04. Verified Channel Performance
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-5">Metric / Channel</th>
                    <th className="py-3.5 px-5">Baseline</th>
                    <th className="py-3.5 px-5">Post-Launch</th>
                    <th className="py-3.5 px-5 text-right">Net Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {activeStudy.channelBreakdown.map((row) => (
                    <tr key={row.channel} className="bg-white">
                      <td className="py-4 px-5 font-medium text-slate-900">
                        {row.channel}
                      </td>
                      <td className="py-4 px-5 font-mono text-slate-500 tabular-nums">
                        {row.before}
                      </td>
                      <td className="py-4 px-5 font-mono text-slate-900 tabular-nums">
                        {row.after}
                      </td>
                      <td className="py-4 px-5 font-mono font-semibold text-blue-700 text-right tabular-nums">
                        {row.delta}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Client Quote */}
          <div className="py-12 border-b border-slate-200">
            <blockquote className="text-xl font-display font-medium text-slate-900 leading-relaxed">
              “{activeStudy.quote.text}”
            </blockquote>
            <div className="mt-4 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">
                {activeStudy.quote.author}
              </span>{' '}
              · {activeStudy.quote.role}
            </div>
          </div>

          {/* CTA */}
          <div className="pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Want similar pipeline discipline for your team?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Request a tailored diagnostic built around your current CRM and ad accounts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Schedule Discovery Call
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const filteredStudies =
    industryFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.industry === industryFilter);

  return (
    <div>
      <section className="bg-white border-b border-slate-200 pt-16 pb-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-sm font-medium text-blue-700 mb-3">
            Case Studies
          </p>
          <h1 className="font-display text-[clamp(2.25rem,3.5vw,3.25rem)] font-bold tracking-tight text-slate-900 max-w-3xl leading-[1.1]">
            Audited growth programs across B2B software, commerce, and fintech
          </h1>
          <p className="mt-5 text-base text-slate-600 max-w-2xl leading-relaxed">
            Every engagement is benchmarked against pre-engagement baselines and reconciled directly with client CRM or finance data.
          </p>

          <div
            role="tablist"
            aria-label="Filter case studies by industry"
            className="mt-10 inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
          >
            {INDUSTRIES.map((industry) => {
              const isSelected = industryFilter === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setIndustryFilter(industry)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          {filteredStudies.map((study) => (
            <article
              key={study.slug}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200">
                <ResilientImage
                  src={study.image}
                  alt={study.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                  fallbackTitle={study.client}
                />
              </div>

              <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{study.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.timeframe}</span>
                  </div>

                  <div className="mt-3 font-mono text-lg font-medium text-blue-700 tabular-nums">
                    {study.headlineMetric}
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 leading-snug">
                    {study.title}
                  </h2>

                  <p className="mt-3 text-base text-slate-600 leading-relaxed">
                    {study.summary}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm text-slate-600">
                    <span className="font-medium text-slate-900">
                      {study.channelBreakdown[0].channel}:
                    </span>{' '}
                    <span className="font-mono tabular-nums">
                      {study.channelBreakdown[0].before} →{' '}
                      {study.channelBreakdown[0].after}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectStudy(study.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                  >
                    Read Full Breakdown
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
