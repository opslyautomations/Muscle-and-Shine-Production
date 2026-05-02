import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Mobile Detailing Kingsport TN | Muscle and Shine",
  description:
    "Mobile auto detailing in Kingsport, TN by Muscle and Shine. Paint correction, ceramic, interior detail. Built for industrial-area vehicles.",
  alternates: {
    canonical: "https://www.muscleandshine.com/locations/kingsport-tn",
  },
  openGraph: {
    title: "Mobile Detailing Kingsport TN | Muscle and Shine",
    description:
      "Mobile detailing in Kingsport, TN. Built for industrial-area vehicles, paint correction, ceramic coating.",
    url: "https://www.muscleandshine.com/locations/kingsport-tn",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Mobile Detailing Kingsport TN — Muscle and Shine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Detailing Kingsport TN | Muscle and Shine",
    description: "Mobile detailing in Kingsport, TN.",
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
    name: "Kingsport",
    addressRegion: "TN",
    addressCountry: "US",
  },
};

const faqs = [
  {
    question: "How often should I detail my car near industrial areas like Kingsport?",
    answer:
      "Twice a year minimum — spring and fall. Industrial fallout and brake dust accumulate faster near Kingsport's manufacturing corridor, making regular decontamination especially important.",
  },
  {
    question: "Do you service Colonial Heights and Indian Springs?",
    answer:
      "Yes — Christian services all Kingsport neighborhoods including Colonial Heights, Indian Springs, Bloomingdale, and surrounding Sullivan County communities.",
  },
  {
    question: "Can you get out industrial fallout and chemical residue?",
    answer:
      "Yes — clay bar treatment combined with iron decontamination spray is specifically designed to remove industrial fallout and bonded chemical residue from paint surfaces.",
  },
];

const nearbyLocations = LOCATIONS.filter((loc) => loc.slug !== "kingsport-tn");

export default function KingsportPage() {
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
          { label: "Kingsport, TN" },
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
            Mobile Auto Detailing · Kingsport, TN
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-tight mb-6">
            Mobile Auto Detailing in Kingsport, TN — Muscle and Shine
          </h1>
          <p className="text-gray-400 text-xl mb-8">
            Mobile detailing built for Kingsport&apos;s industrial environment
            — delivered to Colonial Heights, downtown, and everywhere between.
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

      {/* ── 2. WHY KINGSPORT DRIVERS CHOOSE MUSCLE AND SHINE ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-10 text-center">
            Why Kingsport Drivers Choose Muscle and Shine
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              Kingsport vehicles face unique challenges. Living and working near
              Eastman Chemical Company and the surrounding industrial corridor
              means vehicles accumulate chemical fallout, brake dust, and
              industrial particulate that regular washing can&apos;t remove.
              These bonded contaminants etch into clearcoat over time — and a
              clay bar treatment or ceramic coating is the only real solution.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              From Colonial Heights to Indian Springs to downtown Kingsport,
              Christian services the full spread of the city. Kingsport&apos;s
              hot, humid summers accelerate paint oxidation and UV damage,
              especially on darker-colored vehicles. A professional ceramic
              coating applied by Christian locks in protection for 2–7 years —
              eliminating the cycle of annual waxing and fighting fallout.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Kingsport drivers who work long shifts don&apos;t have time to
              wait at a detailing shop. That&apos;s the core value of Muscle and
              Shine&apos;s mobile service — Christian comes to you, works while
              you&apos;re at work, and hands back a showroom vehicle without you
              lifting a finger.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. SERVICES AVAILABLE IN KINGSPORT ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-10 text-center">
            Services Available in Kingsport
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
            Trusted by Kingsport Drivers
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Christian regularly schedules Kingsport clients across Colonial
            Heights, Indian Springs, Bloomingdale, and the downtown corridor.
            His mobile setup eliminates the need to drop off your vehicle — he
            arrives fully equipped and gets to work wherever your vehicle is
            parked.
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
              &ldquo;Did a fantastic job. It looks better than it did when we
              bought it. He is also very competitive on his pricing. He&apos;s
              cheaper than others for a showroom detail. 10 out of 10&rdquo;
            </blockquote>
            <p className="text-brand-blue font-semibold">
              — Leslie Barnett Stout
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
        heading="Ready for Mobile Detailing in Kingsport?"
        subheading="Book Christian directly. Mobile service to your home, office, or anywhere across Kingsport, TN."
      />
    </>
  );
}
