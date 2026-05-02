import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "2-Step Paint Correction Tri-Cities | Muscle and Shine",
  description:
    "Mobile 2-step paint correction by Christian Churchwell across Johnson City and the Tri-Cities. Show-car finish. Free quote.",
  alternates: {
    canonical: "https://www.muscleandshine.com/services/2-step-paint-correction",
  },
  openGraph: {
    title: "2-Step Paint Correction Tri-Cities | Muscle and Shine",
    description:
      "Mobile 2-step paint correction — show-car finish, 85–95% defect removal.",
    url: "https://www.muscleandshine.com/services/2-step-paint-correction",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "2-Step Paint Correction — Muscle and Shine Detailing Tri-Cities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2-Step Paint Correction Tri-Cities | Muscle and Shine",
    description:
      "Mobile 2-step paint correction — show-car finish, 85–95% defect removal.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "2-Step Paint Correction",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    url: "https://www.muscleandshine.com",
    telephone: "+14233676041",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/2-step-paint-correction",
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
    question: "How long does 2-step paint correction take?",
    answer:
      "10–14 hours, often spread across two days for larger vehicles or severe paint defects. Christian will give you an exact timeline during the quote.",
  },
  {
    question: "How long do the results last?",
    answer:
      "The correction is permanent until new damage occurs. Protected with a finishing sealant, results last 6–12 months. Paired with ceramic coating, the corrected finish is protected for 2–7 years.",
  },
  {
    question: "What vehicles benefit most from 2-step correction?",
    answer:
      "Dark-colored vehicles (black, navy, dark gray), soft European clearcoats, show cars, and any vehicle with significant swirling or light scratch accumulation.",
  },
];

const relatedServices = [
  { name: "1-Step Paint Correction", slug: "1-step-paint-correction" },
  { name: "Ceramic Coating", slug: "ceramic-coating" },
  { name: "Clay Bar Treatment", slug: "clay-bar-treatment" },
];

export default function TwoStepPaintCorrectionPage() {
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
          { label: "2 Step Paint Correction" },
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
            2-Step Paint Correction in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            85–95% defect removal — show-car clarity delivered to your driveway by Christian
            Churchwell.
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
              "Full wash, foam decontamination, and rinse",
              "Clay bar treatment",
              "Iron and chemical decontamination",
              "Stage 1: Heavy cut compound pass (defect removal)",
              "Stage 2: Fine finishing polish (gloss refinement)",
              "Spot correction on isolated defects",
              "IPA panel wipe-down",
              "High-grade finishing sealant (or prep for ceramic)",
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
                title: "Full Decontamination",
                body: "Full decontamination wash and clay bar to start with a defect-free, clean surface.",
              },
              {
                step: "2",
                title: "Paint Depth Measurement",
                body: "Paint depth gauge readings taken across all panels.",
              },
              {
                step: "3",
                title: "Stage 1 — Heavy Cut",
                body: "Heavy cutting compound removes deep swirls, scratches, and oxidation.",
              },
              {
                step: "4",
                title: "Stage 2 — Finishing Polish and Sealant",
                body: "Finishing polish refines the paint surface, removing hazing from the cut stage. IPA wipe-down exposes true paint clarity. Finishing sealant or ceramic coating prep applied.",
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
                title: "85–95% Defect Removal",
                body: "Two distinct stages allows the cut compound to remove defects aggressively, while the finish polish refines the result to show-car quality.",
              },
              {
                title: "Show-Car Clarity",
                body: "Dark-colored and soft-clearcoat vehicles respond best to 2-step correction. The result is mirror-like reflection with zero spider-webbing.",
              },
              {
                title: "Maximum Pre-Ceramic Prep",
                body: "If you're investing in a ceramic coating, 2-step correction is the correct foundation — the coating amplifies what's underneath.",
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
