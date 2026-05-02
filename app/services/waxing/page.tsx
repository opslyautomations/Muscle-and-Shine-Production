import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Hand Waxing Tri-Cities TN | Muscle and Shine",
  description:
    "Mobile hand waxing across Johnson City, Kingsport, Jonesborough & Greeneville. Wet-look gloss, hydrophobic protection, 2–4 month durability.",
  alternates: { canonical: "https://www.muscleandshine.com/services/waxing" },
  openGraph: {
    title: "Hand Waxing Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile hand waxing across the Tri-Cities. Wet-look gloss, hydrophobic protection, 2–4 month durability.",
    url: "https://www.muscleandshine.com/services/waxing",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Hand Waxing — Muscle and Shine Detailing Tri-Cities TN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hand Waxing Tri-Cities TN | Muscle and Shine",
    description: "Mobile hand waxing — wet-look gloss, 2–4 months protection.",
    images: ["/opengraph-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Hand Waxing",
  provider: {
    "@type": "AutoRepair",
    name: "Muscle and Shine Detailing",
    url: "https://www.muscleandshine.com",
    telephone: "+14233676041",
  },
  areaServed: "Tri-Cities, TN",
  url: "https://www.muscleandshine.com/services/waxing",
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
    question: "What's the difference between carnauba and synthetic wax?",
    answer:
      "Carnauba wax delivers a warmer, deeper gloss with a natural look — it's the classic choice for show cars. Synthetic polymer wax offers slightly longer protection (up to 4 months) with a harder, more reflective finish. Christian offers both and will recommend based on your goals.",
  },
  {
    question: "How often should I get my car waxed?",
    answer:
      "Every 3 months is ideal for maintaining a consistent protective barrier. Most clients schedule spring and fall waxes at minimum.",
  },
  {
    question: "Can waxing be bundled with an interior or exterior detail?",
    answer:
      "Yes — waxing is available as a standalone service or bundled with exterior or full-detail packages for a custom price.",
  },
];

const relatedServices = [
  { name: "Buffing", slug: "buffing" },
  { name: "Exterior Spray Wax", slug: "exterior-spray-wax" },
  { name: "Exterior Detail", slug: "exterior-detail" },
];

export default function WaxingPage() {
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
          { label: "Waxing" },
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
            Hand Waxing in the Tri-Cities — Mobile Service by Muscle and Shine
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Deep wet-look gloss with 2–4 months of paint protection — applied by hand at your
            location.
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
              "Pre-wash and drying",
              "Optional clay bar decontamination",
              "Hand-applied carnauba or synthetic wax",
              "Panel-by-panel even application",
              "Microfiber buffing for final finish",
              "Trim and glass cleanup",
              "Final inspection",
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
                title: "Wash and Dry",
                body: "Vehicle is washed and dried thoroughly.",
              },
              {
                step: "2",
                title: "Clay Bar (Optional)",
                body: "Clay bar applied (optional) to ensure wax bonds to clean paint.",
              },
              {
                step: "3",
                title: "Hand Wax Application",
                body: "Wax applied by hand in even circular passes across all painted panels.",
              },
              {
                step: "4",
                title: "Buff and Final Inspection",
                body: "Wax cures and is hand-buffed with premium microfiber towels. Final trim, glass, and detail inspection.",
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
                title: "Deep Wet-Look Gloss",
                body: "Hand-applied carnauba wax delivers a warm, wet depth that spray waxes and sealants can't replicate.",
              },
              {
                title: "2–4 Months of Protection",
                body: "A proper wax coat creates a sacrificial barrier against UV rays, light contamination, and water damage.",
              },
              {
                title: "Hydrophobic Beading",
                body: "Water sheets and beads off a properly waxed surface, making routine washing faster and less abrasive.",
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
