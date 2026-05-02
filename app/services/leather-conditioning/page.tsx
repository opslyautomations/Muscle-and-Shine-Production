import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Leather Conditioning Tri-Cities TN | Muscle and Shine",
  description:
    "Mobile leather conditioning for cars and trucks in Johnson City, Kingsport, Jonesborough. Prevent cracking, restore softness, UV protect.",
  alternates: {
    canonical: "https://www.muscleandshine.com/services/leather-conditioning",
  },
  openGraph: {
    title: "Leather Conditioning Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile leather conditioning in the Tri-Cities. Prevent cracking, restore softness, UV protect.",
    url: "https://www.muscleandshine.com/services/leather-conditioning",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Leather Conditioning — Muscle and Shine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leather Conditioning Tri-Cities TN | Muscle and Shine",
    description: "Mobile leather conditioning in the Tri-Cities.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Leather Conditioning",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    telephone: "+14233676041",
    url: "https://www.muscleandshine.com",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/leather-conditioning",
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
    question: "How often should I condition my leather seats?",
    answer:
      "Every 6 months is the standard recommendation. In Tennessee's hot summers, more frequent conditioning helps prevent sun damage.",
  },
  {
    question: "Will the conditioner darken my seats?",
    answer:
      "No — we use pH-balanced, color-safe conditioner that restores suppleness without changing the color.",
  },
  {
    question: "Is leather conditioning worth it on used cars?",
    answer:
      "Absolutely — especially before resale. Soft, conditioned leather significantly increases a vehicle's perceived value.",
  },
];

const relatedServices = [
  { name: "Interior Detail", slug: "interior-detail" },
  { name: "Seat Shampoo", slug: "seat-shampoo" },
  { name: "Carpet Shampoo", slug: "carpet-shampoo" },
];

export default function LeatherConditioningPage() {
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
          { label: "Leather Conditioning" },
        ]}
      />

      {/* 2. Hero Band */}
      <section className="bg-[#0A0A0A] py-16 px-4 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
            Leather Conditioning in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            pH-balanced leather cleaning, deep conditioning, and UV protection — mobile service across the Tri-Cities.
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
              "Leather pH cleaner",
              "Deep conditioner application",
              "UV protectant",
              "Seam and crevice detail",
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
                title: "pH-Balanced Leather Cleaner",
                body: "Wipe down all leather surfaces with pH-balanced leather cleaner to remove surface contamination.",
              },
              {
                step: "2",
                title: "Deep Conditioner",
                body: "Apply deep conditioner to restore moisture and flexibility to dry leather.",
              },
              {
                step: "3",
                title: "Seam and Crevice Work",
                body: "Work conditioner into seams and crevices for complete, even coverage.",
              },
              {
                step: "4",
                title: "UV-Blocking Protectant",
                body: "Finish with UV-blocking protectant to shield leather from Tennessee's intense summer sun.",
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
                title: "Prevents Cracking and Fading",
                body: "Dry leather cracks. Regular conditioning keeps the fibers supple and prevents the cracking that ages an interior fast.",
              },
              {
                title: "Restores the Supple Feel of Leather",
                body: "Professional-grade conditioner penetrates deeper than over-the-counter products, restoring the soft feel leather loses over time.",
              },
              {
                title: "Protects Against Tennessee Summer Heat",
                body: "Tennessee summers are brutal on leather interiors. UV-blocking protectant creates a shield against the sun damage that causes fading and cracking.",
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
