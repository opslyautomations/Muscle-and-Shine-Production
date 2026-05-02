import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Mobile Detailing Greeneville TN | Muscle and Shine",
  description:
    "Mobile auto detailing in Greeneville, TN. Mobile service to your home or jobsite — interior, exterior, paint correction, ceramic coating.",
  alternates: {
    canonical: "https://www.muscleandshine.com/locations/greeneville-tn",
  },
  openGraph: {
    title: "Mobile Detailing Greeneville TN | Muscle and Shine",
    description:
      "Mobile detailing in Greeneville, TN. Service at home or jobsite — interior, exterior, ceramic.",
    url: "https://www.muscleandshine.com/locations/greeneville-tn",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Mobile Detailing Greeneville TN — Muscle and Shine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Detailing Greeneville TN | Muscle and Shine",
    description: "Mobile detailing in Greeneville, TN.",
    images: ["/opengraph-image.png"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Muscle and Shine Detailing",
  url: "https://www.muscleandshine.com",
  telephone: "+14233676041",
  areaServed: {
    "@type": "City",
    name: "Greeneville",
    addressRegion: "TN",
    addressCountry: "US",
  },
};

const faqs = [
  {
    question:
      "Can you service farm trucks and heavily soiled work vehicles in Greeneville?",
    answer:
      "Yes — Christian is experienced with heavy contamination, mud, and gravel-road buildup. He'll assess the condition on arrival and give you a transparent scope before starting.",
  },
  {
    question: "Do you come out to rural Greene County properties?",
    answer:
      "Yes — Christian services rural Greene County including homes and jobsites outside the main Greeneville area.",
  },
  {
    question: "How long does it take to book in Greeneville?",
    answer:
      "Booking 5–7 days ahead is standard for Greeneville. Contact Christian directly for current availability.",
  },
];

const nearbyLocations = LOCATIONS.filter(
  (loc) => loc.slug !== "greeneville-tn"
);

export default function GreenevillePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* ── BREADCRUMB ── */}
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/locations" },
          { label: "Greeneville, TN" },
        ]}
      />

      {/* ── 1. HERO BAND ── */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 pt-12"
        style={{
          background: "linear-gradient(135deg, #0A0A0A 0%, #1E40AF22 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-blue uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Mobile Auto Detailing · Greeneville, TN
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-tight mb-6">
            Mobile Auto Detailing in Greeneville, TN — Muscle and Shine
          </h1>
          <p className="text-gray-400 text-xl mb-8">
            Mobile service to your home, farm, or jobsite — full detailing for
            Greene County vehicles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        </div>
      </section>

      {/* ── 2. WHY GREENEVILLE DRIVERS CHOOSE MUSCLE AND SHINE ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-10 text-center">
            Why Greeneville Drivers Choose Muscle and Shine
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              Greeneville and Greene County drivers face a different kind of
              challenge than city drivers. Gravel roads, farm dust, mud, and
              longer commutes mean vehicles accumulate heavy contamination that
              standard car washes don&apos;t address. Christian&apos;s
              professional decontamination and paint protection services are
              built for working vehicles and rural driving conditions.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Truck owners in Greeneville especially benefit from Muscle and
              Shine&apos;s mobile service. Farm trucks, work trucks, and
              everyday haulers that take serious wear benefit from periodic
              interior detailing, carpet shampoo, and exterior decontamination
              — restoring comfort and appearance without taking a day off to
              visit a shop.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Christian makes the drive to Greeneville regularly. His fully
              self-contained mobile setup means he brings his own water supply
              if needed and doesn&apos;t require an elaborate setup. Whether
              you&apos;re at a home on 5 acres or a jobsite on the outskirts of
              town, Muscle and Shine brings the shop to you.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. SERVICES AVAILABLE IN GREENEVILLE ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-10 text-center">
            Services Available in Greeneville
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-brand-blue transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-blue/20 transition-colors">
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
                  <span className="text-white font-medium group-hover:text-brand-blue transition-colors">
                    {service.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. ABOUT / LOCAL TRUST ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-8 text-center">
            Trusted by Greeneville Drivers
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Muscle and Shine serves Greene County and the Greeneville area with
            the same zero-shortcut standard as every other location. Christian
            understands rural driving conditions and brings the right products
            and techniques to address the unique contamination challenges
            Greeneville vehicles face.
          </p>
          {/* Review highlight */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8">
            <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <blockquote className="text-gray-300 text-lg leading-relaxed mb-4">
              &ldquo;Extremely pleased with the service and quality of work
              done. Was able to get sap off the hood of my car and it looks
              great.&rdquo;
            </blockquote>
            <p className="text-brand-blue font-semibold">
              — Wanda Isbell Rhudy
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. NEARBY AREAS WE SERVE ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-10 text-center">
            Nearby Areas We Serve
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {nearbyLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 text-center hover:border-brand-blue transition-colors group"
              >
                <p className="font-heading text-white uppercase tracking-wide group-hover:text-brand-blue transition-colors">
                  {loc.name}
                </p>
                <p className="text-gray-500 text-sm mt-1">{loc.state}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FAQS ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-10 text-center">
            Frequently Asked Questions
          </h2>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* ── 7. FINAL CTA ── */}
      <CTABand
        heading="Ready for Mobile Detailing in Greeneville?"
        subheading="Book Christian directly. Mobile service to your home, farm, or jobsite anywhere in Greene County, TN."
      />
    </>
  );
}
