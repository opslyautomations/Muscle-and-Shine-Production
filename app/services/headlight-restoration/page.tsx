import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Headlight Restoration Tri-Cities TN | Muscle and Shine",
  description:
    "Mobile headlight restoration in Johnson City, Kingsport, Jonesborough & Greeneville. Restore clarity, improve safety, UV-sealed.",
  alternates: {
    canonical: "https://www.muscleandshine.com/services/headlight-restoration",
  },
  openGraph: {
    title: "Headlight Restoration Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile headlight restoration in the Tri-Cities. Restore clarity, improve safety, UV-sealed.",
    url: "https://www.muscleandshine.com/services/headlight-restoration",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Headlight Restoration — Muscle and Shine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Headlight Restoration Tri-Cities TN | Muscle and Shine",
    description: "Mobile headlight restoration in the Tri-Cities.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Headlight Restoration",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    telephone: "+14233676041",
    url: "https://www.muscleandshine.com",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/headlight-restoration",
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
    question: "How long does headlight restoration last?",
    answer:
      "With a professional UV-blocking sealant, results typically last 12–24 months. Without sealant, yellowing returns faster.",
  },
  {
    question: "Is it worth restoring vs. replacing headlights?",
    answer:
      "Yes — professional restoration typically costs 1/10 of replacement and delivers comparable results in most cases.",
  },
  {
    question: "Will both headlight lenses match after restoration?",
    answer:
      "Yes — both lenses are restored together to ensure a consistent look.",
  },
];

const relatedServices = [
  { name: "Exterior Detail", slug: "exterior-detail" },
  { name: "Plastic Color Restoration", slug: "plastic-color-restoration" },
  { name: "Buffing", slug: "buffing" },
];

export default function HeadlightRestorationPage() {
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
          { label: "Headlight Restoration" },
        ]}
      />

      {/* 2. Hero Band */}
      <section className="bg-[#0A0A0A] py-16 px-4 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
            Headlight Restoration in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Yellowed, hazy headlights restored to factory clarity — mobile service across Johnson City, Kingsport, Jonesborough, and Greeneville.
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
              "Multi-grit wet sanding process",
              "Compound polish",
              "UV-blocking sealant application",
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
                title: "Tape Off Surrounding Paint",
                body: "Tape off surrounding paint to protect the finish during sanding.",
              },
              {
                step: "2",
                title: "Multi-Grit Wet Sand",
                body: "Multi-grit wet sand from coarse to fine removes the oxidized clearcoat layer.",
              },
              {
                step: "3",
                title: "Compound and Polish",
                body: "Compound and polish restore lens clarity and remove all sanding marks.",
              },
              {
                step: "4",
                title: "UV-Blocking Sealant",
                body: "Apply UV-blocking sealant to protect the restored lens and prevent re-yellowing.",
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
                title: "Restores Nighttime Visibility — a Safety Issue",
                body: "Hazy headlights reduce light output by up to 80%. Restoration isn't just cosmetic — it's a genuine safety improvement.",
              },
              {
                title: "Brings Back Factory Clarity and Appearance",
                body: "Yellowed headlights make even a clean car look neglected. Restoration brings back the crisp, clear look of factory lenses.",
              },
              {
                title: "UV Sealant Prevents Re-Yellowing for 12–24 Months",
                body: "A professional UV-blocking sealant significantly slows the oxidation process that causes yellowing in the first place.",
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
