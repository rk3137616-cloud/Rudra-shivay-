import { ArrowRight } from 'lucide-react';
import { AGENCY_OFFICES, TEAM_MEMBERS } from '../data/agencyData';
import { PageRoute } from '../types/agency';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const OPERATING_PRINCIPLES = [
  {
    index: '01',
    title: 'Pipeline and contribution margin over platform vanity',
    description:
      'Ad platforms grade their own homework. We evaluate every campaign against CRM opportunity progression, payback period, and post-COGS contribution margin.',
  },
  {
    index: '02',
    title: 'Senior operators on every account, never junior handoffs',
    description:
      'Every client pod is led directly by a managing strategist, senior media engineer, and technical SEO lead who execute the work inside your ad accounts.',
  },
  {
    index: '03',
    title: 'Full client ownership of data, creative, and infrastructure',
    description:
      'Every campaign taxonomy, Looker dashboard, server-side Tag Manager container, and creative file lives inside your workspace under your direct billing.',
  },
  {
    index: '04',
    title: 'Weekly experiment velocity with documented learnings',
    description:
      'Growth compounds when hypotheses are tested systematically. We ship creative, bid, and landing-page experiments weekly with transparent win/loss logs.',
  },
];

const ONBOARDING_CADENCE = [
  {
    phase: 'Days 1–21',
    title: 'Audit, Tracking Repair & Taxonomy Reset',
    points: [
      'Server-side GTM & CRM offline conversion import deployment',
      'Historical creative & search-term waste audit',
      '90-day prioritized growth roadmap sign-off',
    ],
  },
  {
    phase: 'Days 22–60',
    title: 'Campaign Relaunch & Landing Page Sprints',
    points: [
      'Launch restructured paid search, social, and ABM cohorts',
      'Ship first two dedicated high-intent conversion landing pages',
      'Publish technical SEO fixes and commercial comparison pages',
    ],
  },
  {
    phase: 'Days 61–90',
    title: 'Marginal Efficiency Scaling & Lifecycle Sync',
    points: [
      'Reallocate budgets along weekly marginal ROAS curves',
      'Integrate HubSpot / Klaviyo nurture and win-back sequences',
      'Quarterly executive business review and next-quarter forecast',
    ],
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Hero Split */}
      <section className="bg-white border-b border-slate-200 pt-16 pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-700 mb-3">
                About Kestrel Digital
              </p>
              <h1 className="font-display text-[clamp(2.25rem,3.5vw,3.25rem)] font-bold tracking-tight text-slate-900 leading-[1.1]">
                Built by revenue operators tired of opaque agency retainers
              </h1>
              <p className="mt-5 text-base text-slate-600 leading-relaxed">
                Founded in 2021 across New York, London, and Toronto, Kestrel Digital pairs institutional media buying with technical SEO and first-party analytics engineering. We cap active partnerships at 28 clients so senior leadership stays close to execution.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-slate-200">
                <div>
                  <div className="font-mono text-2xl font-medium text-slate-900 tabular-nums">
                    28
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Active Client Cap
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-medium text-slate-900 tabular-nums">
                    4.2 yrs
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Average Tenure
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-medium text-slate-900 tabular-nums">
                    3 Hubs
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    NA &amp; EMEA Coverage
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/team_leadership_portrait_1796489952735.jpg"
                  alt="Senior marketing directors reviewing printed campaign layouts at a bright studio table"
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                  fallbackTitle="Kestrel Digital Leadership Studio"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-slate-500 mb-2">
              Operating Philosophy
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              How we structure accountability from week one
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OPERATING_PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="bg-white border border-slate-200 rounded-xl p-8"
              >
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  {item.index}. {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 90-Day Cadence */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-slate-500 mb-2">
              90-Day Onboarding Cadence
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Predictable milestones across your first quarter
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ONBOARDING_CADENCE.map((block) => (
              <div
                key={block.phase}
                className="border border-slate-200 rounded-xl p-8 bg-slate-50/50"
              >
                <div className="font-mono text-xs font-medium text-blue-700 mb-2">
                  {block.phase}
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  {block.title}
                </h3>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                  {block.points.map((pt) => (
                    <li key={pt} className="leading-snug">
                      — {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Roster */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-2">
                Managing Partners &amp; Practice Leads
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Senior practitioners leading every client pod
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Meet with Our Partners
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-slate-200 rounded-xl p-7"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                  <span>{member.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{member.office}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {member.experience}
                </p>
                <p className="mt-3 pt-3 border-t border-slate-100 text-sm text-slate-700">
                  <span className="font-medium text-slate-900">Focus:</span>{' '}
                  {member.specialty}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Hubs */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-8">
            Regional Studio Hubs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AGENCY_OFFICES.map((office) => (
              <div
                key={office.city}
                className="border border-slate-200 rounded-xl p-6"
              >
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {office.city}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{office.address}</p>
                <p className="mt-2 text-xs text-slate-500">{office.region}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
