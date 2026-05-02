import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Ceramic Coating Tri-Cities TN | Muscle and Shine",
  description:
    "Mobile ceramic coating in Johnson City, Kingsport & the Tri-Cities. 2–7 year protection, hydrophobic, UV-blocking. Quote today.",
  alternates: {
    canonical: "https://www.muscleandshine.com/services/ceramic-coating",
  },
  openGraph: {
    title: "Ceramic Coating Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile ceramic coating in the Tri-Cities. 2–7 year protection, hydrophobic, UV-blocking.",
    url: "https://www.muscleandshine.com/services/ceramic-coating",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Ceramic Coating — Muscle and Shine Detailing Tri-Cities TN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ceramic Coating Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile ceramic coating — 2–7 year protection, hydrophobic, UV-blocking.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Ceramic Coating",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    url: "https://www.muscleandshine.com",
    telephone: "+14233676041",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/ceramic-coating",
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
    question: "How long does ceramic coating last?",
    answer:
      "2–7 years depending on the product tier selected, application conditions, and how the vehicle is maintained afterward. Christian will recommend the right tier for your goals during the quote.",
  },
  {
    question: "What maintenance does ceramic coating require?",
    answer:
      "Wash with pH-neutral soap, avoid automatic car washes with harsh brushes, and avoid abrasive compounds. A simple hand wash every 2–4 weeks keeps the coating performing at full capacity.",
  },
  {
    question: "Is ceramic coating worth it?",
    answer:
      "For most vehicle owners, yes. Ceramic coating eliminates the cost of annual waxing, reduces washing time by 50%+, protects resale value, and keeps your paint looking new for years. It pays back quickly.",
  },
];

const relatedServices = [
  { name: "2-Step Paint Correction", slug: "2-step-paint-correction" },
  { name: "1-Step Paint Correction", slug: "1-step-paint-correction" },
  { name: "Clay Bar Treatment", slug: "clay-bar-treatment" },
];

export default function CeramicCoatingPage() {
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
          { label: "Ceramic Coating" },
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
            Ceramic Coating in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            2–7 years of hydrophobic, UV-blocking paint protection — applied by Christian
            Churchwell at your location.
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
              "Full wash and foam pre-clean",
              "Decontamination (iron remover + clay bar)",
              "Paint correction (1-step or 2-step — included in full package)",
              "Panel IPA prep wipe",
              "Professional-grade ceramic coating application",
              "Infrared cure (where applicable)",
              "24-hour cure period guidance",
              "Post-application inspection",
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
                title: "Decontamination Wash",
                body: "Full decontamination wash ensures the surface is chemically clean before any correction.",
              },
              {
                step: "2",
                title: "Paint Correction",
                body: "Paint correction removes any swirls or defects — ceramic locks in what's underneath.",
              },
              {
                step: "3",
                title: "IPA Wipe and Coating Application",
                body: "IPA wipe removes all oils and polish residue for maximum coating bond. Ceramic coating applied panel by panel in a controlled, methodical sequence.",
              },
              {
                step: "4",
                title: "Leveling, Inspection, and Cure",
                body: "Coating leveled and inspected under lighting for even coverage. Cure time begins — vehicle kept dry for 24 hours minimum.",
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
                title: "2–7 Years of Paint Protection",
                body: "Professional ceramic coating creates a semi-permanent bond with your clearcoat, providing durable protection far beyond any wax or sealant.",
              },
              {
                title: "Hydrophobic",
                body: "Water, mud, and dirt slide off a ceramic-coated surface. Maintenance washes take minutes instead of an hour.",
              },
              {
                title: "UV-Blocking & Oxidation Resistant",
                body: "Tennessee summers are brutal on paint. Ceramic coating blocks UV radiation and prevents the oxidation that turns paint dull and chalky.",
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
