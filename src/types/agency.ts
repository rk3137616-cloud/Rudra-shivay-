export type PageRoute =
  | 'home'
  | 'services'
  | 'work'
  | 'about'
  | 'insights'
  | 'contact';

export type ServiceCategory =
  | 'all'
  | 'paid-acquisition'
  | 'search-content'
  | 'lifecycle-crm'
  | 'analytics-cro';

export interface ServiceItem {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  outcomes: string[];
  deliverables: string[];
  timeline: string;
  featuredSpan?: boolean;
}

export interface EngagementTier {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: string;
  quarterlyPrice: string;
  cadence: string;
  highlights: string[];
  ctaLabel: string;
  recommended?: boolean;
}

export interface ChannelMetric {
  channel: string;
  before: string;
  after: string;
  delta: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: 'B2B SaaS' | 'E-Commerce' | 'Fintech' | 'Healthcare';
  title: string;
  headlineMetric: string;
  timeframe: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  strategy: string[];
  channelBreakdown: ChannelMetric[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  office: string;
  experience: string;
  specialty: string;
}

export interface InsightArticle {
  slug: string;
  category: 'Paid Media' | 'SEO Strategy' | 'Attribution' | 'Conversion';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  takeaways: string[];
  body: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
