import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Auto Detailing Services Tri-Cities TN | Muscle and Shine",
  description: "All 15 mobile detailing services by Muscle and Shine — interior, exterior, ceramic coating, paint correction & more across the Tri-Cities.",
  alternates: { canonical: "https://www.muscleandshine.com/services" },
  openGraph: {
    title: "Auto Detailing Services Tri-Cities TN | Muscle and Shine",
    description: "All 15 mobile detailing services — interior, exterior, ceramic, paint correction & more across the Tri-Cities.",
    url: "https://www.muscleandshine.com/services",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Detailing Services — Muscle and Shine Tri-Cities TN" }],
  },
  twitter: { card: "summary_large_image", title: "Auto Detailing Services Tri-Cities | Muscle and Shine", description: "All 15 mobile detailing services in the Tri-Cities.", images: ["/opengraph-image.png"] },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <section className="pt-20 pb-16 px-4" style={{ background: "linear-gradient(135deg, #0A0A0A 0%, rgba(30,64,175,0.15) 100%)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-6xl text-white uppercase tracking-wide mb-4">
            Mobile Detailing Services — Tri-Cities, TN
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional-grade auto detailing services delivered to your door by Christian Churchwell. 15 services. Zero shortcuts.
          </p>
        </div>
      </section>
      <section className="py-16 px-4 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group block bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-brand-blue transition-all duration-200"
              >
                <h2 className="font-heading text-xl text-white uppercase tracking-wide group-hover:text-brand-blue transition-colors mb-2">
                  {s.name}
                </h2>
                <span className="text-brand-blue text-sm font-medium group-hover:underline">Learn More →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTABand heading="Ready to Book?" subheading="Mobile service across Johnson City, Kingsport, Jonesborough, Greeneville & Churchill, TN." />
    </>
  );
}
