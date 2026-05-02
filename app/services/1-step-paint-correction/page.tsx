import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "1-Step Paint Correction Tri-Cities | Muscle and Shine",
  description:
    "Mobile 1-step paint correction in the Tri-Cities. Removes 60–80% of swirls, restores gloss, prepped for ceramic coating.",
  alternates: {
    canonical: "https://www.muscleandshine.com/services/1-step-paint-correction",
  },
  openGraph: {
    title: "1-Step Paint Correction Tri-Cities | Muscle and Shine",
    description:
      "Mobile 1-step paint correction in the Tri-Cities. Removes 60–80% of swirls, ceramic-ready finish.",
    url: "https://www.muscleandshine.com/services/1-step-paint-correction",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "1-Step Paint Correction — Muscle and Shine Detailing Tri-Cities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "1-Step Paint Correction Tri-Cities | Muscle and Shine",
    description:
      "Mobile 1-step paint correction — removes 60–80% of swirls, ceramic-ready.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "1-Step Paint Correction",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    url: "https://www.muscleandshine.com",
    telephone: "+14233676041",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/1-step-paint-correction",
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
    question: "How long does 1-step paint correction take?",
    answer:
      "Typically 6–10 hours depending on vehicle size and paint condition. Christian will give you a specific estimate after an initial inspection.",
  },
  {
    question: "What's the difference between 1-step and 2-step paint correction?",
    answer:
      "1-step correction uses a combined cut/polish compound to remove defects in a single stage — ideal for vehicles with moderate swirling and light scratches. 2-step correction separates the cutting and polishing stages, achieving 85–95% defect removal for show-quality results.",
  },
  {
    question: "Should I pair this with ceramic coating?",
    answer:
      "Yes — paint correction and ceramic coating are the ideal combination. Correction restores your paint; ceramic protects it for 2–7 years.",
  },
];

const relatedServices = [
  { name: "2-Step Paint Correction", slug: "2-step-paint-correction" },
  { name: "Ceramic Coating", slug: "ceramic-coating" },
  { name: "Clay Bar Treatment", slug: "clay-bar-treatment" },
];

export default function OneStepPaintCorrectionPage() {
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
          { label: "1 Step Paint Correction" },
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
            1-Step Paint Correction in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Removes 60–80% of swirls and light scratches — the foundation for a ceramic coating or
            standalone gloss restoration.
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
              "Full wash and foam decontamination",
              "Clay bar treatment (included)",
              "Iron decontamination spray",
              "Single-stage combined cut and polish",
              "Spot correction on high-defect areas",
              "Panel wipe-down with IPA solution",
              "Finishing sealant application",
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
                title: "Decontamination Prep",
                body: "Vehicle washed, decontaminated, and clay-barred to start with a clean surface.",
              },
              {
                step: "2",
                title: "Paint Thickness Measurement",
                body: "Paint thickness measured across panels to guide compound selection.",
              },
              {
                step: "3",
                title: "Single-Stage Machine Polishing",
                body: "Single-stage machine polishing removes 60–80% of swirl marks, light scratches, and oxidation. High-defect areas spot-corrected for even results.",
              },
              {
                step: "4",
                title: "IPA Wipe and Sealant",
                body: "IPA wipe-down removes polish oils to reveal true correction level. Finishing sealant bonded to protect corrected paint.",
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
                title: "Removes 60–80% of Paint Defects",
                body: "A single-stage correction dramatically improves paint clarity and removes the spider-web swirl pattern that shows in direct sunlight.",
              },
              {
                title: "Foundation for Ceramic Coating",
                body: "Ceramic coating locks in whatever condition your paint is in. Correcting first means coating over flawless paint.",
              },
              {
                title: "Maximizes Gloss Depth",
                body: "Corrected paint reflects light cleanly and uniformly, producing the deep gloss that waxing alone can't deliver.",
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
