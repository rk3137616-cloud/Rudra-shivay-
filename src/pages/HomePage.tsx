import { ArrowRight } from 'lucide-react';
import {
  CASE_STUDIES,
  HERO_METRICS,
  INSIGHTS,
  SERVICES,
} from '../data/agencyData';
import { PageRoute } from '../types/agency';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, slug?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 4);
  const featuredStudies = CASE_STUDIES;
  const featuredTestimonial = CASE_STUDIES[0].quote;
  const latestInsights = INSIGHTS.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Proposition */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 pt-14 pb-12 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-700 mb-4">
                Performance Marketing · Technical SEO · Conversion Engineering
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold tracking-tight text-slate-900 leading-[1.08]">
                Revenue-backed acquisition systems for modern growth teams
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                We build paid media architectures, commercial search engines, and server-side attribution pipelines that convert marketing spend into verified sales pipeline.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Schedule Discovery Call
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-slate-800 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  Explore Case Studies
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/hero_agency_studio_1796489950718.jpg"
                  alt="Modern digital marketing agency conference studio with tall glass windows and oak table"
                  aspectClassName="aspect-[16/9]"
                  className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
                  fallbackTitle="Kestrel Digital Strategy Studio"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Agency Performance Strip below Hero Split */}
          <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HERO_METRICS.map((metric) => (
              <div key={metric.value}>
                <div className="font-mono text-2xl sm:text-3xl font-medium text-slate-900 tabular-nums">
                  {metric.value}
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Core Capabilities Bento Grid */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-2">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Four connected disciplines, one revenue model
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              View All Services &amp; Pricing
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className={`bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between ${
                  service.featuredSpan ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-4">
                    <span>{service.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.timeline}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                    {service.index}. {service.title}
                  </h3>
                  <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-sm text-slate-700">
                    {service.outcomes[0]}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                  >
                    Inspect Scope
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Proof of Impact / Case Studies */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-2">
                Verified Client Outcomes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Measured pipeline lift across B2B and consumer brands
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              All Case Studies
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredStudies.map((study) => (
              <article
                key={study.slug}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-200">
                    <ResilientImage
                      src={study.image}
                      alt={study.imageAlt}
                      aspectClassName="aspect-[4/3]"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      fallbackTitle={study.client}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span>{study.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.industry}</span>
                    </div>
                    <div className="mt-3 font-mono text-base font-medium text-blue-700 tabular-nums">
                      {study.headlineMetric}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 leading-snug">
                      {study.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {study.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('work', study.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors"
                  >
                    Read Full Breakdown
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Adjacent Executive Testimonial */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[960px] mx-auto px-6">
          <blockquote className="text-xl sm:text-2xl font-display font-medium text-slate-900 leading-relaxed">
            “{featuredTestimonial.text}”
          </blockquote>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span className="font-semibold text-slate-900">
              {featuredTestimonial.author}
            </span>
            <span aria-hidden="true">·</span>
            <span>{featuredTestimonial.role}</span>
          </div>
        </div>
      </section>

      {/* 5. Recent Playbooks & Insights Preview */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-2">
                Agency Research &amp; Playbooks
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Latest notes from our growth engineering desk
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('insights')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Browse All Insights
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {latestInsights.map((article) => (
              <div
                key={article.slug}
                className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {article.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('insights', article.slug)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-blue-700 whitespace-nowrap shrink-0 self-start md:self-center"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Conversion Band */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Ready to audit your acquisition funnel and attribution accuracy?
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Share your current monthly spend, CRM stack, and quarterly pipeline goals. Our partners will respond within one business day with an initial diagnostic plan.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[44px]"
            >
              Schedule Discovery Call
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
