import Link from "next/link";
import { BUSINESS, SERVICES, LOCATIONS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" aria-label="Muscle and Shine Detailing — Home">
              <span className="font-heading text-2xl text-white tracking-widest uppercase">
                Muscle <span className="text-brand-blue">&</span> Shine
              </span>
            </Link>
            <p className="text-gray-400 text-sm mt-3 mb-4 leading-relaxed">
              {BUSINESS.tagline}
            </p>
            <a href={`tel:${BUSINESS.phoneTel}`} className="block text-brand-silver hover:text-white transition-colors text-sm mb-1">
              {BUSINESS.phone}
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="block text-brand-silver hover:text-white transition-colors text-sm mb-4">
              {BUSINESS.email}
            </a>
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muscle and Shine Detailing on Facebook"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-zinc-800 text-gray-400 hover:bg-brand-blue hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="font-heading text-lg text-white uppercase tracking-wide mb-4">Services</h3>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h3 className="font-heading text-lg text-white uppercase tracking-wide mb-4">Service Areas</h3>
            <ul className="space-y-2">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/locations/${loc.slug}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {loc.name}, {loc.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h3 className="font-heading text-lg text-white uppercase tracking-wide mb-4">Company</h3>
            <ul className="space-y-2">
              {[
                { label: "About", href: "/about" },
                { label: "Reviews", href: "/reviews" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact", href: "/contact" },
                { label: "Specials", href: "/specials" },
                { label: "Blog", href: "/blog" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-zinc-800 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
          <p className="text-gray-600 text-xs">
            © 2025 Muscle and Shine Detailing. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Mobile auto detailing serving Johnson City, Kingsport, Jonesborough, Greeneville &amp; Churchill, TN.
          </p>
        </div>
      </div>
    </footer>
  );
}
