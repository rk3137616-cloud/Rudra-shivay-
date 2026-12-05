import {
  CaseStudy,
  EngagementTier,
  FaqItem,
  InsightArticle,
  ServiceItem,
  TeamMember,
} from '../types/agency';

export const HERO_METRICS = [
  {
    value: '$142M+',
    label: 'Attributed client pipeline generated over 24 months',
  },
  {
    value: '3.8x',
    label: 'Median blended return on paid ad spend across retainers',
  },
  {
    value: '-31%',
    label: 'Average reduction in customer acquisition cost within 90 days',
  },
  {
    value: '94%',
    label: 'Annual client retention rate across multi-channel engagements',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'paid-search-social',
    index: '01',
    category: 'paid-acquisition',
    categoryLabel: 'Paid Acquisition',
    title: 'Paid Search & Paid Social Architecture',
    summary:
      'Full-funnel media buying across Google, LinkedIn, and Meta engineered around net contribution margin and qualified pipeline rather than surface click volume.',
    outcomes: [
      'Lower blended CAC through negative-keyword pruning and intent segmentation',
      'Weekly creative iteration loops tied directly to closed-won CRM revenue',
    ],
    deliverables: [
      'Account restructure & campaign taxonomy',
      'Creative briefing & static/motion production',
      'Weekly bid, budget, and marginal ROAS pacing',
    ],
    timeline: 'Launch within 14 days',
    featuredSpan: true,
  },
  {
    id: 'technical-seo',
    index: '02',
    category: 'search-content',
    categoryLabel: 'Search & Content',
    title: 'Technical SEO & Programmatic Demand',
    summary:
      'Site architecture, schema implementation, and high-intent commercial landing pages designed to capture bottom-of-funnel organic search demand.',
    outcomes: [
      'Resolve crawl bottlenecks and Core Web Vitals regressions',
      'Build compounding organic demo and checkout traffic',
    ],
    deliverables: [
      'Full technical crawl & indexation audit',
      'Commercial topic cluster & comparison pages',
      'Digital PR & authoritative editorial placement',
    ],
    timeline: '60–90 day compounding curve',
  },
  {
    id: 'cro-experimentation',
    index: '03',
    category: 'analytics-cro',
    categoryLabel: 'Analytics & CRO',
    title: 'Conversion Rate Optimization & Testing',
    summary:
      'Hypothesis-driven landing page design, checkout friction removal, and multivariate A/B testing that turns existing traffic into measurable revenue.',
    outcomes: [
      'Increase demo request and checkout completion rates without raising media spend',
      'Eliminate mobile form drop-off and slow page-load abandonment',
    ],
    deliverables: [
      'Heatmap & session-recording diagnostic',
      'Dedicated high-intent paid landing pages',
      'Monthly statistical A/B test velocity',
    ],
    timeline: 'First test live in 21 days',
  },
  {
    id: 'lifecycle-crm',
    index: '04',
    category: 'lifecycle-crm',
    categoryLabel: 'Lifecycle & CRM',
    title: 'Lifecycle Email, SMS & HubSpot Automation',
    summary:
      'Automated onboarding, lead-nurture, and win-back sequences synchronized directly with CRM lifecycle stages and product usage signals.',
    outcomes: [
      'Recover stalled pipeline and boost repeat customer order frequency',
      'Align sales outreach triggers with real buyer intent events',
    ],
    deliverables: [
      'CRM & ESP flow architecture (HubSpot / Klaviyo)',
      'Behavioral trigger segmentation & deliverability audit',
      'Retention cohort reporting & revenue attribution',
    ],
    timeline: '30-day deployment',
    featuredSpan: true,
  },
  {
    id: 'attribution-analytics',
    index: '05',
    category: 'analytics-cro',
    categoryLabel: 'Analytics & CRO',
    title: 'Server-Side Tracking & Revenue Attribution',
    summary:
      'First-party event pipelines, server-side conversion APIs, and executive dashboards that reconcile ad platform claims with actual finance ledger data.',
    outcomes: [
      'Restore 18–25% of signal loss caused by browser privacy restrictions',
      'Give leadership one source of truth for payback period and LTV:CAC',
    ],
    deliverables: [
      'GA4 & server-side Tag Manager deployment',
      'Offline conversion import from Salesforce / HubSpot',
      'Automated Looker Studio executive scorecard',
    ],
    timeline: '21-day implementation',
  },
  {
    id: 'b2b-content-engine',
    index: '06',
    category: 'search-content',
    categoryLabel: 'Search & Content',
    title: 'Editorial Authority & ABM Collateral',
    summary:
      'Research-backed whitepapers, buyer comparison matrices, and LinkedIn executive distribution engineered for long enterprise sales cycles.',
    outcomes: [
      'Shorten sales cycles by equipping champions with internal business cases',
      'Capture target enterprise accounts through coordinated ABM sequences',
    ],
    deliverables: [
      'Subject-matter expert interviews & drafting',
      'Interactive ROI calculators & benchmark reports',
      'Sales enablement one-pagers & case study assets',
    ],
    timeline: 'Ongoing monthly cadence',
  },
];

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    id: 'diagnostic-sprint',
    name: 'Growth Diagnostic Sprint',
    audience: 'Teams needing an actionable 90-day roadmap before scaling spend.',
    monthlyPrice: '$4,800',
    quarterlyPrice: '$4,200',
    cadence: 'Fixed 3-week engagement',
    highlights: [
      'Full paid media, SEO, and landing page conversion audit',
      'Server-side tracking & CRM attribution gap analysis',
      'Prioritized 90-day experiment backlog with projected ROI',
      'Executive readout workshop with founding partners',
    ],
    ctaLabel: 'Book Diagnostic Sprint',
  },
  {
    id: 'scale-retainer',
    name: 'Full-Funnel Growth Partner',
    audience: 'B2B SaaS and consumer brands spending $15k–$150k/mo on acquisition.',
    monthlyPrice: '$8,500',
    quarterlyPrice: '$7,400',
    cadence: 'Per month · Dedicated 3-person pod',
    highlights: [
      'Multi-channel paid acquisition (Google, LinkedIn, Meta)',
      'Technical SEO & 4 commercial landing pages per quarter',
      'Bi-weekly creative refreshes and A/B conversion tests',
      'Real-time pipeline & contribution margin reporting',
    ],
    ctaLabel: 'Select Growth Retainer',
    recommended: true,
  },
  {
    id: 'enterprise-embedded',
    name: 'Enterprise Embedded Squad',
    audience: 'Multi-region organizations requiring bespoke attribution and ABM.',
    monthlyPrice: '$14,500',
    quarterlyPrice: '$12,900',
    cadence: 'Per month · Senior pod + fractional VP Growth',
    highlights: [
      'Dedicated paid, SEO, lifecycle, and analytics specialists',
      'Custom warehouse attribution & media mix modeling',
      'Multi-market localization across North America & EMEA',
      'Weekly executive steering & board deck preparation',
    ],
    ctaLabel: 'Request Custom Scope',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'northstar-cloud',
    client: 'Northstar Cloud',
    industry: 'B2B SaaS',
    title: 'Rebuilding enterprise demand generation to double qualified demo pipeline',
    headlineMetric: '+142% Qualified Pipeline in 6 Months',
    timeframe: '6-month engagement · Q1–Q2',
    image: '/src/assets/images/case_study_saas_1796489951646.jpg',
    imageAlt: 'Laptop and printed quarterly analytics reports on a studio desk',
    summary:
      'Northstar Cloud was overspending on broad non-brand search terms that generated student signups instead of enterprise security buyers. We rebuilt their paid taxonomy, launched technical comparison hubs, and wired offline Salesforce conversions back into Google Ads.',
    challenge:
      'Blended cost per qualified opportunity had climbed to $1,840 while organic non-branded visibility stalled outside page one for high-intent compliance keywords.',
    strategy: [
      'Audited 18 months of Salesforce closed-won deals to isolate the 40 highest-converting search intents and job titles.',
      'Rebuilt Google Ads and LinkedIn ABM campaigns around security-buyer pain points with dedicated comparison landing pages.',
      'Deployed offline conversion imports (GCLID -> Salesforce Stage 2) so bidding algorithms optimized for qualified opportunities rather than raw form fills.',
    ],
    channelBreakdown: [
      {
        channel: 'Paid Search (Google)',
        before: '$1,840 Cost / SQL',
        after: '$890 Cost / SQL',
        delta: '-51.6%',
      },
      {
        channel: 'Organic Commercial Pages',
        before: '14 Demo Requests / mo',
        after: '49 Demo Requests / mo',
        delta: '+250.0%',
      },
      {
        channel: 'Landing Page Conversion',
        before: '1.9% Visitor-to-Demo',
        after: '4.4% Visitor-to-Demo',
        delta: '+131.6%',
      },
      {
        channel: 'Sales Pipeline Attributed',
        before: '$1.1M / Quarter',
        after: '$2.7M / Quarter',
        delta: '+142.0%',
      },
    ],
    quote: {
      text: 'Before Kestrel, our ad reports looked healthy while sales complained about lead quality. Within one quarter of wiring Salesforce stages into our bidding and launching dedicated comparison pages, SQL volume more than doubled on the exact same media budget.',
      author: 'Hannah Lindholm',
      role: 'VP of Revenue Operations, Northstar Cloud',
    },
  },
  {
    slug: 'verve-botanicals',
    client: 'Verve Home Goods',
    industry: 'E-Commerce',
    title: 'Scaling direct-to-consumer contribution margin through creative testing and lifecycle flows',
    headlineMetric: '4.3x Blended MER & +38% Repeat Revenue',
    timeframe: '8-month engagement · Ongoing',
    image: '/src/assets/images/case_study_commerce_1796489950785.jpg',
    imageAlt: 'Minimalist consumer product packaging boxes on cool limestone surface',
    summary:
      'Facing rising Meta CPMs and stagnant repeat purchase rates, Verve Home Goods partnered with Kestrel Digital to overhaul paid creative testing, streamline mobile checkout, and rebuild automated post-purchase retention flows.',
    challenge:
      'Customer acquisition cost exceeded first-order contribution margin, forcing heavy discounting that eroded brand equity and squeezed cash flow.',
    strategy: [
      'Instituted a weekly creative sprint testing hook variations, founder demos, and side-by-side durability proofs.',
      'Simplified the mobile cart drawer with free-shipping progress cues and one-click bundle upsells.',
      'Segmented Klaviyo post-purchase replenishment sequences by SKU category and 60-day repurchase window.',
    ],
    channelBreakdown: [
      {
        channel: 'Marketing Efficiency Ratio (MER)',
        before: '2.6x Blended',
        after: '4.3x Blended',
        delta: '+65.4%',
      },
      {
        channel: 'Mobile Checkout Conversion',
        before: '2.1% Session CVR',
        after: '3.4% Session CVR',
        delta: '+61.9%',
      },
      {
        channel: '60-Day Repeat Purchase Rate',
        before: '19.5% Cohort Repeat',
        after: '27.0% Cohort Repeat',
        delta: '+38.5%',
      },
      {
        channel: 'Email & SMS Revenue Share',
        before: '16% of Total Rev',
        after: '34% of Total Rev',
        delta: '+18 pts',
      },
    ],
    quote: {
      text: 'Kestrel stopped us from chasing vanity ROAS screenshots and focused our team on contribution margin after COGS and shipping. Our retention channel now pays for acquisition before month two.',
      author: 'Marcus Vance',
      role: 'Co-Founder & COO, Verve Home Goods',
    },
  },
  {
    slug: 'meridian-treasury',
    client: 'Meridian Treasury',
    industry: 'Fintech',
    title: 'Capturing high-intent CFO search demand and cutting paid payback period in half',
    headlineMetric: '$4.1M Enterprise Pipeline at 5.2-Month Payback',
    timeframe: '5-month engagement · Series B Launch',
    image: '/src/assets/images/case_study_fintech_1796489952178.jpg',
    imageAlt: 'Modern architectural glass and steel financial tower reflecting sky',
    summary:
      'Following a Series B raise, Meridian Treasury needed to enter the mid-market corporate treasury category against entrenched legacy incumbents. We paired authoritative programmatic SEO guides with precision LinkedIn account targeting.',
    challenge:
      'Paid LinkedIn CPCs in corporate finance exceeded $18, making unsegmented awareness campaigns prohibitively expensive.',
    strategy: [
      'Built an interactive treasury yield & FX exposure benchmark tool that served as both an organic link magnet and a gated ABM asset.',
      'Targeted finance leaders strictly within 1,200 pre-qualified accounts showing active hiring or ERP migration signals.',
      'Overhauled technical documentation and comparison tables to capture non-branded commercial keywords.',
    ],
    channelBreakdown: [
      {
        channel: 'Qualified Enterprise Demos',
        before: '11 / Month',
        after: '38 / Month',
        delta: '+245.5%',
      },
      {
        channel: 'CAC Payback Period',
        before: '11.4 Months',
        after: '5.2 Months',
        delta: '-54.4%',
      },
      {
        channel: 'LinkedIn ABM Engagement',
        before: '0.38% CTR',
        after: '1.12% CTR',
        delta: '+194.7%',
      },
      {
        channel: 'Page-1 Commercial Keywords',
        before: '12 Terms',
        after: '94 Terms',
        delta: '+683.3%',
      },
    ],
    quote: {
      text: 'Their finance-literate copywriters and rigorous attribution model gave our board complete confidence to double down on digital demand heading into fiscal year planning.',
      author: 'Claire Bennett',
      role: 'Chief Marketing Officer, Meridian Treasury',
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Managing Partner, Growth Strategy',
    office: 'New York',
    experience: '12 years across B2B SaaS and enterprise demand architecture',
    specialty: 'Revenue modeling, CRM attribution, and executive growth planning',
  },
  {
    id: 'david-aldridge',
    name: 'David Aldridge',
    role: 'Partner, Paid Media & Creative Systems',
    office: 'London',
    experience: '10 years managing $80M+ in cross-border performance budgets',
    specialty: 'Marginal ROAS bidding, creative testing frameworks, and multi-market scale',
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    role: 'Head of Technical SEO & Content',
    office: 'Toronto',
    experience: '9 years leading organic growth for fintech and commerce platforms',
    specialty: 'Programmatic site architecture, Core Web Vitals, and editorial authority',
  },
  {
    id: 'jonas-keller',
    name: 'Jonas Keller',
    role: 'Director of Analytics & Experimentation',
    office: 'New York',
    experience: '8 years in conversion engineering and server-side measurement',
    specialty: 'Server-side Tag Manager, statistical A/B testing, and Looker pipelines',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'offline-conversion-bidding-guide',
    category: 'Attribution',
    date: 'November 2026',
    readTime: '7 min read',
    title: 'Why optimizing Google Ads for form fills breaks B2B pipeline—and how offline conversion imports fix it',
    excerpt:
      'Automated bidding algorithms treat a student newsletter signup and a Fortune 500 demo request as identical unless you feed downstream CRM stages back into the ad platform.',
    author: 'Elena Rostova',
    authorRole: 'Managing Partner',
    featured: true,
    image: '/src/assets/images/insights_editorial_cover_1796489954382.jpg',
    imageAlt: 'Overhead editorial view of bound strategy journals and gridded notebooks on pale slate stone',
    takeaways: [
      'Assign weighted conversion values to SQL, Stage 2 Opportunity, and Closed-Won milestones rather than raw MQL counts.',
      'Capture GCLID, WBRAID, and GBRAID parameters in hidden CRM fields with first-party server persistence.',
      'Allow a 14-day calibration window before tightening target CPA thresholds after switching bidding signals.',
    ],
    body: [
      'Most B2B paid search accounts appear healthy inside the ad platform while revenue teams struggle with declining close rates. The root cause is rarely keyword selection—it is signal misalignment. When Smart Bidding optimizes for top-of-funnel form submissions, the algorithm naturally gravitates toward the cheapest clicks that complete a form, which disproportionately belong to researchers, competitors, and non-ICP companies.',
      'By passing verified CRM milestone events back to Google Ads and Meta Conversion API within 48 hours of qualification, media buyers shift the optimization target from raw lead volume to expected pipeline value. In practice, we assign a 1x weight to verified ICP demos, 4x to Stage 2 opportunities, and 10x to closed-won contracts.',
      'Across 18 B2B SaaS audits conducted over the past year, implementing closed-loop offline conversion imports reduced wasted non-ICP spend by an average of 29% within two billing cycles—without reducing total sales-qualified pipeline.',
    ],
  },
  {
    slug: 'programmatic-comparison-pages',
    category: 'SEO Strategy',
    date: 'October 2026',
    readTime: '6 min read',
    title: 'Structuring high-converting alternative and comparison pages without generic thin templates',
    excerpt:
      'Bottom-of-funnel comparison queries convert at 4x the rate of educational blog posts, provided the page delivers honest technical parity tables and real migration proof.',
    author: 'Priya Nair',
    authorRole: 'Head of Technical SEO',
    takeaways: [
      'Lead with an objective specification matrix rather than biased marketing copy.',
      'Include documented switching timelines, API compatibility notes, and customer migration quotes.',
      'Cross-link directly to pricing calculators and live product sandbox demos.',
    ],
    body: [
      'Buyers searching "[Competitor] alternatives" or "[Tool A] vs [Tool B]" are already past category education. They are evaluating switching costs, integration coverage, and total cost of ownership. Yet most agency-built comparison pages fail because they reuse generic checklists that undermine buyer trust.',
      'An effective comparison architecture pairs verified product specifications with transparent edge-case honesty—acknowledging where a legacy competitor may fit better while clearly demonstrating where your platform reduces operational friction.',
      'When structured with clean Schema.org markup, crisp HTML comparison tables, and direct customer migration metrics, these pages consistently deliver our clients’ lowest organic customer acquisition cost.',
    ],
  },
  {
    slug: 'marginal-roas-budget-pacing',
    category: 'Paid Media',
    date: 'October 2026',
    readTime: '5 min read',
    title: 'Moving from blended ROAS to marginal return curves when scaling ad spend past $50k/month',
    excerpt:
      'Average return on ad spend hides diminishing returns on the last dollar spent. Here is the weekly marginal efficiency table our media buyers use to allocate budgets.',
    author: 'David Aldridge',
    authorRole: 'Partner, Paid Media',
    takeaways: [
      'Separate brand search from non-brand prospecting before calculating true incremental return.',
      'Track marginal cost per incremental acquisition across every $10k spend step.',
      'Reallocate plateaued search spend into mid-funnel creative and conversion rate testing.',
    ],
    body: [
      'When a brand doubles monthly ad spend and sees blended ROAS slip from 4.0x to 3.4x, leadership often assumes efficiency declined uniformly. In reality, the base spend may still be performing at 4.5x while the incremental $50,000 is clearing at 1.9x—below contribution margin breakeven.',
      'Separating baseline branded demand from incremental prospecting allows finance and marketing leaders to evaluate every additional budget tranche on its own marginal contribution.',
      'Once a search channel hits diminishing marginal returns, the highest-leverage move is rarely forcing more bids; instead, invest in landing page conversion lifts and creative velocity that expand the addressable ceiling.',
    ],
  },
  {
    slug: 'mobile-form-friction-benchmarks',
    category: 'Conversion',
    date: 'September 2026',
    readTime: '4 min read',
    title: 'Five measurable fixes that lifted mobile demo completion rates across 24 agency landing pages',
    excerpt:
      'Removing secondary navigation exits, consolidating multi-column fields, and replacing vague "Submit" labels produced consistent conversion gains.',
    author: 'Jonas Keller',
    authorRole: 'Director of Analytics',
    takeaways: [
      'Cut paid landing page forms to 4 essential fields and enrich firmographics asynchronously.',
      'Place social proof and response-time commitments within 120px of the primary submit button.',
      'Ensure tap targets meet 44px height and avoid sticky banners covering mobile form inputs.',
    ],
    body: [
      'Paid social clicks skew heavily toward mobile devices, yet most B2B and high-ticket service landing pages are still reviewed exclusively on 27-inch studio monitors. Over our last 24 landing page redesigns, mobile visitors accounted for 61% of paid clicks but only 28% of conversions prior to optimization.',
      'Three structural adjustments accounted for over 75% of the uplift: collapsing side-by-side form fields into a single vertical rhythm, stripping header exit links on paid landing routes, and stating an explicit SLA directly beneath the primary action button (for example, "Response within 1 business day from a senior strategist").',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How quickly can Kestrel Digital launch campaigns after kickoff?',
    answer:
      'Our Diagnostic Sprint begins within 5 business days of agreement, and full-funnel retainer pods launch restructured paid campaigns and server-side tracking inside the first 14 to 21 days.',
  },
  {
    id: 'faq-2',
    question: 'Do we keep ownership of our ad accounts, creative assets, and analytics data?',
    answer:
      'Yes. Every Google Ads, Meta, LinkedIn, Tag Manager, and Looker Studio workspace remains 100% owned under your company billing and admin credentials from day one.',
  },
  {
    id: 'faq-3',
    question: 'What minimum monthly ad spend makes sense for a full-funnel retainer?',
    answer:
      'Full-Funnel Growth Partner retainers typically perform best when monthly paid media investment is at least $15,000, ensuring sufficient conversion volume for statistical A/B testing and bidding calibration. Teams below that threshold often start with our 3-week Growth Diagnostic Sprint.',
  },
  {
    id: 'faq-4',
    question: 'How do you measure success if we have a 60-to-90-day enterprise sales cycle?',
    answer:
      'We connect directly to your CRM (HubSpot or Salesforce) to track leading pipeline indicators—sales-qualified demos, Stage 2 pipeline creation, and cost per qualified opportunity—rather than reporting vanity impressions or unvetted MQLs.',
  },
];

export const AGENCY_OFFICES = [
  {
    city: 'New York',
    address: '228 Park Ave S, Suite 840',
    region: 'North America HQ · EST',
  },
  {
    city: 'London',
    address: '45 Clerkenwell Rd, Studio 4',
    region: 'EMEA Operations · GMT',
  },
  {
    city: 'Toronto',
    address: '180 John St, Floor 6',
    region: 'Technical SEO & Analytics · EST',
  },
];
