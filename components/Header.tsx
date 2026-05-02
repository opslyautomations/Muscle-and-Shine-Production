"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { BUSINESS, SERVICES, LOCATIONS } from "@/lib/constants";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-black/95 backdrop-blur-md shadow-lg shadow-black/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0" aria-label="Muscle and Shine Detailing — Home">
          <span className="font-heading text-2xl text-white tracking-widest uppercase">
            Muscle <span className="text-brand-blue">&</span> Shine
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          <Link href="/" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Home</Link>
          <Link href="/about" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">About</Link>

          {/* Services Dropdown */}
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button className="flex items-center gap-1 text-gray-300 hover:text-white text-sm font-medium transition-colors min-h-[48px]">
              Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-0 w-56 bg-black/95 backdrop-blur-md border border-zinc-800 rounded-lg shadow-xl py-2 z-50">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-zinc-800 transition-colors"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Service Areas Dropdown */}
          <div className="relative" onMouseEnter={() => setAreasOpen(true)} onMouseLeave={() => setAreasOpen(false)}>
            <button className="flex items-center gap-1 text-gray-300 hover:text-white text-sm font-medium transition-colors min-h-[48px]">
              Service Areas
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {areasOpen && (
              <div className="absolute top-full left-0 w-48 bg-black/95 backdrop-blur-md border border-zinc-800 rounded-lg shadow-xl py-2 z-50">
                {LOCATIONS.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-zinc-800 transition-colors"
                  >
                    {loc.name}, {loc.state}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/reviews" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Reviews</Link>
          <Link href="/specials" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Specials</Link>
          <Link href="/blog" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Blog</Link>
          <Link
            href="/contact"
            className="px-4 py-2 bg-brand-blue text-white text-sm font-semibold rounded hover:bg-blue-700 transition-colors min-h-[48px] flex items-center"
          >
            Contact
          </Link>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="text-brand-silver text-sm font-medium hover:text-white transition-colors"
          >
            {BUSINESS.phone}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white p-2 min-h-[48px] min-w-[48px] flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden bg-black/98 border-t border-zinc-800 px-4 pb-6 max-h-screen overflow-y-auto">
          <div className="py-3 border-b border-zinc-800">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="flex items-center gap-2 text-brand-blue font-semibold text-lg min-h-[48px]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {BUSINESS.phone}
            </a>
          </div>
          <nav aria-label="Mobile navigation" className="pt-3 space-y-1">
            <Link href="/" className="block py-3 text-gray-300 hover:text-white font-medium min-h-[48px]" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/about" className="block py-3 text-gray-300 hover:text-white font-medium min-h-[48px]" onClick={() => setMobileOpen(false)}>About</Link>

            {/* Mobile Services Accordion */}
            <div>
              <button
                className="w-full flex items-center justify-between py-3 text-gray-300 font-medium min-h-[48px]"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                aria-expanded={mobileServicesOpen}
              >
                Services
                <svg className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 space-y-1 pb-2">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block py-2 text-sm text-gray-400 hover:text-white min-h-[44px] flex items-center"
                      onClick={() => setMobileOpen(false)}
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Areas Accordion */}
            <div>
              <button
                className="w-full flex items-center justify-between py-3 text-gray-300 font-medium min-h-[48px]"
                onClick={() => setMobileAreasOpen(!mobileAreasOpen)}
                aria-expanded={mobileAreasOpen}
              >
                Service Areas
                <svg className={`w-4 h-4 transition-transform ${mobileAreasOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileAreasOpen && (
                <div className="pl-4 space-y-1 pb-2">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="block py-2 text-sm text-gray-400 hover:text-white min-h-[44px] flex items-center"
                      onClick={() => setMobileOpen(false)}
                    >
                      {loc.name}, {loc.state}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/reviews" className="block py-3 text-gray-300 hover:text-white font-medium min-h-[48px]" onClick={() => setMobileOpen(false)}>Reviews</Link>
            <Link href="/specials" className="block py-3 text-gray-300 hover:text-white font-medium min-h-[48px]" onClick={() => setMobileOpen(false)}>Specials</Link>
            <Link href="/blog" className="block py-3 text-gray-300 hover:text-white font-medium min-h-[48px]" onClick={() => setMobileOpen(false)}>Blog</Link>
            <Link
              href="/contact"
              className="block mt-4 px-6 py-3 bg-brand-blue text-white font-semibold rounded text-center hover:bg-blue-700 transition-colors min-h-[48px] flex items-center justify-center"
              onClick={() => setMobileOpen(false)}
            >
              Contact / Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
