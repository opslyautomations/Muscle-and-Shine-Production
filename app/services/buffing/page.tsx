import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Vehicle Buffing Tri-Cities TN | Muscle and Shine",
  description:
    "Mobile vehicle buffing in Johnson City, Kingsport & the Tri-Cities. Light swirl removal, gloss restoration, hand-finished wax.",
  alternates: { canonical: "https://www.muscleandshine.com/services/buffing" },
  openGraph: {
    title: "Vehicle Buffing Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile vehicle buffing in the Tri-Cities. Light swirl removal, gloss restoration, hand-finished wax.",
    url: "https://www.muscleandshine.com/services/buffing",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Vehicle Buffing — Muscle and Shine Detailing Tri-Cities TN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vehicle Buffing Tri-Cities TN | Muscle and Shine",
    description: "Mobile vehicle buffing — light swirl removal, gloss restoration.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vehicle Buffing",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    url: "https://www.muscleandshine.com",
    telephone: "+14233676041",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/buffing",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Muscle and Shine Detailing",
  url: "https://www.muscleandshine.com",
  telephone: "+14233676041",
};

const faqs = [
  {
    question: "What's the difference between buffing and paint correction?",
    answer:
      "Buffing is a single-stage gloss restoration using a light cut compound — it removes surface oxidation and swirls. Paint correction is a multi-stage process that removes deeper defects. If your paint has moderate to severe scratching, 1-step or 2-step paint correction is the appropriate service.",
  },
  {
    question: "Is buffing safe for new cars?",
    answer:
      "Yes — we use a light cut compound appropriate for your paint system. Christian inspects paint hardness and condition before selecting the correct compound.",
  },
  {
    question: "Will buffing remove deep scratches?",
    answer:
      "No — deep scratches that penetrate through the clearcoat require paint correction or professional refinishing. Buffing handles surface-level swirls, oxidation, and light haze.",
  },
];

const relatedServices = [
  { name: "Waxing", slug: "waxing" },
  { name: "1-Step Paint Correction", slug: "1-step-paint-correction" },
  { name: "Exterior Detail", slug: "exterior-detail" },
];

export default function BuffingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Buffing" },
        ]}
      />

      {/* Hero Band */}
      <section
        className="pt-20 pb-16 px-4"
        style={{
          background:
            "linear-gradient(135deg, #0A0A0A 0%, rgba(30,64,175,0.15) 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
            Vehicle Buffing in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Light swirl removal, gloss restoration, and hand-finished wax — delivered to your
            driveway.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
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

      {/* What's Included */}
      <section className="py-16 px-4 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            What&apos;s Included
          </h2>
          <ul className="space-y-3 text-gray-400">
            {[
              "Pre-wash and surface inspection",
              "Clay bar decontamination (if needed)",
              "Single-stage machine buffing with light cut compound",
              "Swirl and light scratch removal",
              "Finishing polish for maximum gloss",
              "Hand-applied finishing wax",
              "Final microfiber wipe-down and inspection",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-brand-blue mt-1 flex-shrink-0">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            How It Works
          </h2>
          <ol className="space-y-6">
            {[
              {
                step: "1",
                title: "Paint Inspection",
                body: "Christian arrives and evaluates paint condition under inspection lighting.",
              },
              {
                step: "2",
                title: "Wash and Decontamination",
                body: "Vehicle is washed and clay-barred to remove surface contaminants.",
              },
              {
                step: "3",
                title: "Machine Buffing",
                body: "Machine buffer with light cut compound removes swirls and oxidation.",
              },
              {
                step: "4",
                title: "Finishing Polish and Wax",
                body: "Finishing polish brings out maximum depth and clarity. Hand wax applied and buffed for final protection.",
              },
            ].map((item) => (
              <li key={item.step} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-blue flex items-center justify-center font-heading text-white font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-16 px-4 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            Why It Matters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Removes Light Swirls & Oxidation",
                body: "Years of wash swirls and environmental oxidation dull your paint's clarity. Buffing reverses that damage.",
              },
              {
                title: "Restores Showroom Gloss",
                body: "A proper machine buff removes the haze between your paint and its natural depth, bringing back that just-detailed look.",
              },
              {
                title: "Prep for Waxing or Sealing",
                body: "Buffing creates the clean foundation that makes wax or sealant bond better and last longer.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-6"
              >
                <h3 className="font-heading text-lg text-white uppercase tracking-wide mb-2">
                  {card.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-zinc-950 border-y border-zinc-800 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-4">
            Pricing
          </h2>
          <p className="text-gray-400 mb-6">
            Pricing is custom and based on vehicle size, condition, and the specific package you
            need. Contact Christian for a free, transparent quote — no upsells, no surprise
            add-ons.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-brand-blue text-white font-semibold rounded hover:bg-blue-700 transition-colors min-h-[48px]"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            Frequently Asked Questions
          </h2>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 px-4 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="bg-zinc-900 p-5 rounded-lg border border-zinc-800 hover:border-brand-blue transition-colors"
              >
                <span className="text-white font-semibold">{service.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 px-4 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            Available Across the Tri-Cities
          </h2>
          <div className="flex flex-wrap gap-3">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded hover:border-brand-blue transition-colors text-gray-300 hover:text-white"
              >
                {loc.name}, {loc.state}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTABand />
    </>
  );
}
