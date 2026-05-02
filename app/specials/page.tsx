import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Specials — Muscle and Shine Detailing Tri-Cities",
  description:
    "Bundle multiple detailing services for a custom package quote. Contact Christian for current Tri-Cities specials and discount offers.",
  alternates: { canonical: "https://www.muscleandshine.com/specials" },
  openGraph: {
    title: "Specials — Muscle and Shine Detailing Tri-Cities",
    description:
      "Bundle multiple services for a custom package quote. Current specials from Muscle and Shine Detailing.",
    url: "https://www.muscleandshine.com/specials",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Specials — Muscle and Shine Detailing",
      },
    ],
  },
  twitter: {
    title: "Specials — Muscle and Shine Detailing Tri-Cities",
    description:
      "Bundle services for a custom package. Contact Christian for current specials.",
    images: ["/opengraph-image.png"],
  },
};

export default function SpecialsPage() {
  return (
    <>
      {/* ── BREADCRUMB ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Specials" },
          ]}
        />
      </div>

      {/* ── HERO ── */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{
          background: "linear-gradient(135deg, #0A0A0A 0%, #1E40AF22 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-blue uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Pricing &amp; Bundles
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-tight">
            Current Specials &amp; Bundle Discounts
          </h1>
        </div>
      </section>

      {/* ── EMPTY STATE / BUNDLE INFO ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-10 mb-8">
            <div className="w-14 h-14 rounded-full bg-brand-blue/10 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-7 h-7 text-brand-blue"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            </div>
            <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-4">
              No Active Promotions Right Now
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              No active promotions right now — but bundle pricing is always
              available. Combine 2 or more services and Christian will work up a
              custom package quote. Contact us for current offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-blue text-white font-semibold rounded hover:bg-blue-700 transition-colors text-lg min-h-[48px]"
              >
                Request a Custom Quote
              </Link>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-brand-silver text-brand-silver font-semibold rounded hover:bg-brand-silver hover:text-black transition-colors text-lg min-h-[48px]"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>

          {/* Bundle Callout */}
          <div className="bg-brand-blue/10 border border-brand-blue/40 rounded-lg px-8 py-6 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-blue/20 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-brand-blue"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-brand-silver text-base">
              <strong className="text-white">Bundle 2+ services</strong> for a
              custom package quote. Call{" "}
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="text-brand-blue font-semibold hover:underline"
              >
                (423) 367-6041
              </a>{" "}
              to ask about current bundle offers.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABand />
    </>
  );
}
