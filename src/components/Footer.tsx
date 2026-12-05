import { AGENCY_OFFICES } from '../data/agencyData';
import { PageRoute } from '../types/agency';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const FOOTER_PAGES: { page: PageRoute; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'services', label: 'Services' },
  { page: 'work', label: 'Case Studies' },
  { page: 'about', label: 'About Agency' },
  { page: 'insights', label: 'Insights' },
  { page: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800/80">
          {/* Agency Summary */}
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-xl font-bold tracking-tight text-white inline-block"
            >
              Kestrel Digital
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Independent performance marketing, technical SEO, and conversion engineering studio partnering with B2B SaaS and direct-to-consumer teams.
            </p>
            <div className="mt-6 text-sm text-slate-300">
              <a
                href="mailto:hello@kestreldigital.co"
                className="hover:text-white underline underline-offset-4 decoration-slate-600 transition-colors"
              >
                hello@kestreldigital.co
              </a>
            </div>
          </div>

          {/* Pages Mirror */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wide mb-4">
              Pages
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_PAGES.map((item) => (
                <li key={item.page}>
                  <a
                    href={`#/${item.page === 'home' ? '' : item.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.page);
                    }}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wide mb-4">
              Operating Hubs
            </h2>
            <ul className="space-y-4">
              {AGENCY_OFFICES.map((office) => (
                <li key={office.city} className="text-sm">
                  <div className="font-medium text-white">{office.city}</div>
                  <div className="text-slate-400">
                    {office.address} · {office.region}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Kestrel Digital Partners LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-white transition-colors"
            >
              Request Agency Deck
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="hover:text-white transition-colors"
            >
              Engagement Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
