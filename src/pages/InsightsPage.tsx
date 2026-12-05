import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INSIGHTS } from '../data/agencyData';
import { InsightArticle, PageRoute } from '../types/agency';
import { ResilientImage } from '../components/ResilientImage';

interface InsightsPageProps {
  selectedSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  onNavigate: (page: PageRoute) => void;
}

const CATEGORIES: ('All' | InsightArticle['category'])[] = [
  'All',
  'Attribution',
  'SEO Strategy',
  'Paid Media',
  'Conversion',
];

export function InsightsPage({
  selectedSlug,
  onSelectArticle,
  onNavigate,
}: InsightsPageProps) {
  const [categoryFilter, setCategoryFilter] = useState<
    'All' | InsightArticle['category']
  >('All');

  const activeArticle = selectedSlug
    ? INSIGHTS.find((a) => a.slug === selectedSlug) ?? null
    : null;

  if (activeArticle) {
    return (
      <article className="bg-white py-14">
        <div className="max-w-[780px] mx-auto px-6">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-8 min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to All Insights
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-4">
            <span>{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.date}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
          </div>

          <h1 className="font-display text-[clamp(2rem,3.5vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.12]">
            {activeArticle.title}
          </h1>

          <div className="mt-5 text-sm text-slate-600 pb-8 border-b border-slate-200">
            By{' '}
            <span className="font-semibold text-slate-900">
              {activeArticle.author}
            </span>{' '}
            · {activeArticle.authorRole}
          </div>

          {activeArticle.image && (
            <div className="mt-8 aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt || activeArticle.title}
                aspectClassName="aspect-[16/9]"
                className="w-full h-full object-cover"
                fallbackTitle={activeArticle.title}
              />
            </div>
          )}

          <div className="mt-10 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="font-display text-base font-semibold text-slate-900 mb-3">
              Key Operational Takeaways
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              {activeArticle.takeaways.map((point) => (
                <li key={point}>— {point}</li>
              ))}
            </ul>
          </div>

          <div className="mt-10 space-y-6 text-base sm:text-lg text-slate-700 leading-[1.7] max-w-[70ch]">
            {activeArticle.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Implementing this across your acquisition stack?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Schedule a 30-minute architecture review with our strategy partners.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Book Architecture Review
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  const featuredArticle = INSIGHTS.find((a) => a.featured) || INSIGHTS[0];
  const filteredArticles =
    categoryFilter === 'All'
      ? INSIGHTS
      : INSIGHTS.filter((a) => a.category === categoryFilter);

  return (
    <div>
      <section className="bg-white border-b border-slate-200 pt-16 pb-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-sm font-medium text-blue-700 mb-3">
            Insights &amp; Field Playbooks
          </p>
          <h1 className="font-display text-[clamp(2.25rem,3.5vw,3.25rem)] font-bold tracking-tight text-slate-900 max-w-3xl leading-[1.1]">
            Practical notes on paid media, organic architecture, and attribution
          </h1>
          <p className="mt-5 text-base text-slate-600 max-w-2xl leading-relaxed">
            Technical guides and empirical benchmarks published directly by the strategists and engineers running client accounts.
          </p>

          <div
            role="tablist"
            aria-label="Filter insights by topic"
            className="mt-10 inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
          >
            {CATEGORIES.map((category) => {
              const isSelected = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCategoryFilter(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          {/* Featured Playbook Card when viewing All */}
          {categoryFilter === 'All' && featuredArticle && (
            <article className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200">
                <ResilientImage
                  src={featuredArticle.image || ''}
                  alt={featuredArticle.imageAlt || featuredArticle.title}
                  aspectClassName="aspect-[16/9]"
                  className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
                  fallbackTitle={featuredArticle.title}
                />
              </div>
              <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-3">
                    <span className="text-blue-700">Featured Playbook</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 leading-snug">
                    {featuredArticle.title}
                  </h2>
                  <p className="mt-3 text-base text-slate-600 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-500">
                    {featuredArticle.author} · {featuredArticle.authorRole}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(featuredArticle.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
                  >
                    Read Playbook
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-3">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-slate-900 leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">{article.author}</span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.slug)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
                  >
                    Read
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
