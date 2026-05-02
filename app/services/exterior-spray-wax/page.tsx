import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Spray Wax Tri-Cities TN | Muscle and Shine",
  description:
    "Mobile exterior spray wax across Johnson City, Kingsport & the Tri-Cities. Fast gloss boost, hydrophobic finish, 4–8 weeks of protection.",
  alternates: {
    canonical: "https://www.muscleandshine.com/services/exterior-spray-wax",
  },
  openGraph: {
    title: "Spray Wax Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile spray wax in the Tri-Cities. Gloss boost, hydrophobic finish, 4–8 weeks protection.",
    url: "https://www.muscleandshine.com/services/exterior-spray-wax",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Spray Wax — Muscle and Shine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spray Wax Tri-Cities TN | Muscle and Shine",
    description: "Mobile spray wax in the Tri-Cities.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Exterior Spray Wax",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    telephone: "+14233676041",
    url: "https://www.muscleandshine.com",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/exterior-spray-wax",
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
    question: "How long does spray wax protection last?",
    answer:
      "4–8 weeks, depending on washing frequency and weather exposure.",
  },
  {
    question: "How is spray wax different from ceramic coating?",
    answer:
      "Spray wax is a shorter-term, lower-cost solution. Ceramic coating lasts 2–7 years and offers far superior chemical and UV resistance.",
  },
  {
    question: "Can spray wax be added onto a detail service?",
    answer:
      "Yes — it's included in most of our exterior detail packages and available as a standalone add-on.",
  },
];

const relatedServices = [
  { name: "Exterior Detail", slug: "exterior-detail" },
  { name: "Hand Waxing", slug: "waxing" },
  { name: "Ceramic Coating", slug: "ceramic-coating" },
];

export default function ExteriorSprayWaxPage() {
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
          { label: "Exterior Spray Wax" },
        ]}
      />

      {/* 2. Hero Band */}
      <section className="bg-[#0A0A0A] py-16 px-4 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
            Exterior Spray Wax in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Quick gloss boost and paint protection — spray-applied, microfiber-buffed, hydrophobic finish.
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
              "Foam wash",
              "Hand dry",
              "Spray-applied carnauba/synthetic wax blend",
              "Microfiber buff to gloss",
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
                title: "Foam Wash and Dry",
                body: "Foam wash and hand dry prepares a clean surface for wax application.",
              },
              {
                step: "2",
                title: "Panel-by-Panel Spray Wax",
                body: "Spray wax applied panel by panel for even, controlled coverage.",
              },
              {
                step: "3",
                title: "Microfiber Buff",
                body: "Microfiber buff activates the wax and brings out the gloss.",
              },
              {
                step: "4",
                title: "Final Inspection",
                body: "Final inspection ensures even coverage and no missed panels.",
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
                title: "Quick Gloss Boost for Any Paint Color",
                body: "Spray wax delivers an immediate gloss boost — a fast, cost-effective way to keep your paint looking sharp between full details.",
              },
              {
                title: "4–8 Weeks of Hydrophobic Protection",
                body: "A quality spray wax creates a hydrophobic barrier that repels water and light contamination for 4–8 weeks.",
              },
              {
                title: "Hydrophobic Finish Repels Water and Light Dirt",
                body: "Water beads and sheets off a waxed surface, keeping your paint cleaner longer between washes.",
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
