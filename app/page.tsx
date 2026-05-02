import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS, REVIEWS } from "@/lib/constants";
import GHLForm from "@/components/GHLForm";
import CTABand from "@/components/CTABand";
import ServiceCard from "@/components/ServiceCard";
import ReviewCard from "@/components/ReviewCard";
import LocationCard from "@/components/LocationCard";

export const metadata: Metadata = {
  title: "Mobile Auto Detailing Johnson City TN | Muscle and Shine",
  description:
    "Tri-Cities mobile detailing, paint correction & ceramic coating by Christian Churchwell. 7 years, 3,000+ vehicles, zero shortcuts. Get a free quote.",
  alternates: { canonical: "https://www.muscleandshine.com" },
  openGraph: {
    title: "Mobile Auto Detailing Johnson City TN | Muscle and Shine",
    description:
      "Tri-Cities mobile detailing, paint correction & ceramic coating by Christian Churchwell. 7 years, 3,000+ vehicles, zero shortcuts.",
    url: "https://www.muscleandshine.com",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Muscle and Shine Detailing — Mobile Auto Detailing Tri-Cities TN",
      },
    ],
  },
  twitter: {
    title: "Mobile Auto Detailing Johnson City TN | Muscle and Shine",
    description:
      "Tri-Cities mobile detailing, paint correction & ceramic coating by Christian Churchwell. 7 years, 3,000+ vehicles, zero shortcuts.",
    images: ["/opengraph-image.png"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Muscle and Shine Detailing",
  image: "https://www.muscleandshine.com/opengraph-image.png",
  url: "https://www.muscleandshine.com",
  telephone: "+14233676041",
  email: "office@muscleandshine.com",
  description:
    "Mobile auto detailing, paint correction, and ceramic coating by Christian Churchwell across the Tri-Cities region of Tennessee.",
  priceRange: "$$",
  areaServed: [
    "Johnson City, TN",
    "Kingsport, TN",
    "Jonesborough, TN",
    "Greeneville, TN",
    "Churchill, TN",
  ],
  sameAs: [
    "https://www.facebook.com/people/Churchwell-auto-detailing/100064921392178/",
  ],
};

const previewServices = [
  { name: "Interior Detail", slug: "interior-detail" },
  { name: "Exterior Detail", slug: "exterior-detail" },
  { name: "Ceramic Coating", slug: "ceramic-coating" },
  { name: "2 Step Paint Correction", slug: "2-step-paint-correction" },
  { name: "Headlight Restoration", slug: "headlight-restoration" },
  { name: "Rim Detailing", slug: "rim-detailing" },
];

const whyItems = [
  {
    title: "No-Shortcut Approach",
    body: "Christian personally inspects every vehicle. No assistants, no hand-offs, no compromises.",
  },
  {
    title: "7 Years of Experience",
    body: "From daily drivers to show cars, 3,000+ vehicles have passed through Christian's hands.",
  },
  {
    title: "Mobile Convenience",
    body: "We come to your home, office, or driveway. You don't lift a finger.",
  },
  {
    title: "Tri-Cities Local",
    body: "Born, built, and based in Tennessee. Real reviews from real neighbors.",
  },
];

const galleryPlaceholders = [
  "Black Camaro after 2-step paint correction — Johnson City, TN",
  "White SUV interior detail before/after — Kingsport, TN",
  "Ceramic coating application on silver sedan — Jonesborough, TN",
  "Headlight restoration on pickup truck — Greeneville, TN",
  "Full exterior detail on red muscle car — Churchill, TN",
  "Rim detailing close-up — Tri-Cities, TN",
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* ── 1. HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden pt-16"
        style={{
          background: "linear-gradient(135deg, #0A0A0A 0%, #1E40AF22 100%)",
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left column */}
            <div>
              <p className="text-brand-blue uppercase tracking-[0.3em] text-sm font-medium mb-4">
                Mobile Auto Detailing · Tri-Cities, TN
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-wide leading-tight mb-6">
                Tri-Cities&apos; Most Trusted Mobile Detailer
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Mobile auto detailing, paint correction, and ceramic coating
                across Johnson City, Kingsport, Jonesborough, Greeneville, and
                Churchill, TN. Over 3,000 vehicles detailed. Zero shortcuts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-brand-blue text-white font-semibold rounded hover:bg-blue-700 transition-colors text-lg min-h-[48px]"
                >
                  Get a Free Quote
                </Link>
                <a
                  href="tel:+14233676041"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-brand-silver text-brand-silver font-semibold rounded hover:bg-brand-silver hover:text-black transition-colors text-lg min-h-[48px]"
                >
                  Call (423) 367-6041
                </a>
              </div>
              <p className="text-gray-500 text-sm">
                7 Years Experience · 3,000+ Vehicles Detailed · Tri-Cities Local
              </p>
            </div>

            {/* Right column — GHL Form */}
            <div className="lg:pl-8">
              <GHLForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. TRUST BAR ── */}
      <section className="bg-zinc-950 border-y border-zinc-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "7+ Years Experience" },
              { label: "3,000+ Vehicles Detailed" },
              { label: "Mobile — We Come to You" },
              { label: "100% Satisfaction Guaranteed" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-3 justify-center text-center"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-blue/20 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-brand-blue"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="font-heading text-sm sm:text-base text-white uppercase tracking-wide">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. SERVICES PREVIEW ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Detailing Services Built for Tri-Cities Drivers
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              From quick refreshes to full paint restoration — every service
              delivered with the same meticulous, no-shortcut standard.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {previewServices.map((service) => (
              <ServiceCard
                key={service.slug}
                name={service.name}
                slug={service.slug}
              />
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-brand-blue font-semibold hover:underline text-lg"
            >
              View All 15 Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. WHY MUSCLE AND SHINE ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Why Tri-Cities Drivers Choose Muscle and Shine
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyItems.map((item) => (
              <div
                key={item.title}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-brand-blue transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5 text-brand-blue"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. SERVICE AREAS ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Serving the Tri-Cities Region
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Fully mobile — Christian comes to you across Johnson City,
              Kingsport, Jonesborough, Greeneville, and Churchill.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {LOCATIONS.map((loc) => (
              <LocationCard
                key={loc.slug}
                name={loc.name}
                slug={loc.slug}
                state={loc.state}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. GALLERY PREVIEW ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Recent Work
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Before and after — see what &ldquo;no shortcuts&rdquo; actually looks like.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {galleryPlaceholders.map((label, i) => (
              <div
                key={i}
                className="aspect-video bg-zinc-800 rounded-lg flex items-center justify-center p-4 border border-zinc-700"
                style={{
                  background:
                    "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
                }}
              >
                <p className="text-gray-500 text-sm text-center">{label}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-brand-blue font-semibold hover:underline text-lg"
            >
              View Full Gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. REVIEWS PREVIEW ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              What Tri-Cities Drivers Are Saying
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Real reviews. Real neighbors. No shortcuts, no fake stars.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {[REVIEWS[7], REVIEWS[5], REVIEWS[6]].map((review, i) => (
              <ReviewCard
                key={i}
                author={review.author}
                date={review.date}
                rating={review.rating}
                text={review.text}
              />
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-brand-blue font-semibold hover:underline text-lg"
            >
              Read All Reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 8. FINAL CTA ── */}
      <CTABand
        heading="Ready to See What 'No Shortcuts' Looks Like?"
        subheading="Book Christian directly. Mobile service across the Tri-Cities."
      />
    </>
  );
}
