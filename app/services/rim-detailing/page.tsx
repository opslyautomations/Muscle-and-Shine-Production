import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Rim Detailing Tri-Cities TN | Muscle and Shine",
  description:
    "Mobile wheel and rim detailing across the Tri-Cities. Brake dust removal, iron decon, polish, and protective sealant.",
  alternates: {
    canonical: "https://www.muscleandshine.com/services/rim-detailing",
  },
  openGraph: {
    title: "Rim Detailing Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile rim detailing. Brake dust removal, iron decon, polish, sealant.",
    url: "https://www.muscleandshine.com/services/rim-detailing",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Rim Detailing — Muscle and Shine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rim Detailing Tri-Cities TN | Muscle and Shine",
    description: "Mobile rim detailing in the Tri-Cities.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Rim Detailing",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    telephone: "+14233676041",
    url: "https://www.muscleandshine.com",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/rim-detailing",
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
    question: "Does rim detailing work on painted, polished, and chrome wheels?",
    answer:
      "Yes — we adjust our products and technique for each finish type to ensure safe, effective cleaning.",
  },
  {
    question: "Can you remove curb rash from my rims?",
    answer:
      "Light curb marks can often be polished out. Deep gouges require professional rim refinishing, which is a separate service.",
  },
  {
    question: "How long does wheel sealant last?",
    answer:
      "Wheel sealant typically provides 3–6 months of protection against brake dust buildup and road grime.",
  },
];

const relatedServices = [
  { name: "Exterior Detail", slug: "exterior-detail" },
  { name: "Clay Bar Treatment", slug: "clay-bar-treatment" },
  { name: "Ceramic Coating", slug: "ceramic-coating" },
];

export default function RimDetailingPage() {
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

      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Rim Detailing" },
        ]}
      />

      {/* 2. Hero Band */}
      <section className="bg-[#0A0A0A] py-16 px-4 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
            Rim Detailing in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Baked-on brake dust removed, iron decontamination, polished, and sealed — all at your location.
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

      {/* 3. What's Included */}
      <section className="py-16 px-4 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            What&apos;s Included
          </h2>
          <ul className="space-y-3 text-gray-400">
            {[
              "Wheel barrel deep clean",
              "Brake-dust dissolving solution",
              "Iron decontamination spray",
              "Polish",
              "Protective wheel sealant",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-brand-blue mt-1 flex-shrink-0">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="py-16 px-4 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            How It Works
          </h2>
          <ol className="space-y-6">
            {[
              {
                step: "1",
                title: "Brake-Dust Dissolver",
                body: "Apply brake-dust dissolver and let dwell to break down baked-on deposits.",
              },
              {
                step: "2",
                title: "Agitate",
                body: "Agitate with wheel brushes and barrel tools to reach every surface.",
              },
              {
                step: "3",
                title: "Iron Decontamination",
                body: "Iron decontamination spray breaks down remaining ferrous particles.",
              },
              {
                step: "4",
                title: "Polish and Seal",
                body: "Polish and apply sealant for a protected, factory-fresh finish.",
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

      {/* 5. Why It Matters */}
      <section className="py-16 px-4 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            Why It Matters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Removes Baked-On Brake Dust Safely",
                body: "Brake dust is iron-based and bonds to your wheels under heat. Standard washing won't touch it — dedicated dissolvers and decon sprays are required.",
              },
              {
                title: "Protects Against Corrosion and Pitting",
                body: "Brake dust and road grime are corrosive. Left untreated, they cause pitting and finish damage that requires refinishing.",
              },
              {
                title: "Restores Factory Finish",
                body: "Polish and sealant restore the original finish and protect it from future brake dust bonding.",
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

      {/* 6. Pricing */}
      <section className="py-16 px-4 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-4">
            Pricing
          </h2>
          <p className="text-gray-400 mb-4">
            Pricing is custom and based on vehicle size, condition, and the specific package you need. Contact Christian for a free, transparent quote — no upsells, no surprise add-ons.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-brand-blue text-white font-semibold rounded hover:bg-blue-700 transition-colors min-h-[48px]"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>

      {/* 7. FAQs */}
      <section className="py-16 px-4 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-6">
            Frequently Asked Questions
          </h2>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* 8. Related Services */}
      <section className="py-16 px-4 bg-[#0A0A0A]">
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

      {/* 9. Service Areas */}
      <section className="py-16 px-4 bg-zinc-950">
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

      {/* 10. Final CTA */}
      <CTABand />
    </>
  );
}
