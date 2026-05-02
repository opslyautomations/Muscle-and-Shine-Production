import type { Metadata } from "next";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "About Muscle and Shine | Christian Churchwell",
  description:
    "Christian Churchwell built Muscle and Shine on 7 years and 3,000+ vehicles of no-shortcut detailing across Tennessee's Tri-Cities. Meet the detailer.",
  alternates: { canonical: "https://www.muscleandshine.com/about" },
  openGraph: {
    title: "About Muscle and Shine | Christian Churchwell",
    description:
      "Christian Churchwell built Muscle and Shine on 7 years and 3,000+ vehicles of no-shortcut detailing. Meet the detailer.",
    url: "https://www.muscleandshine.com/about",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "About Christian Churchwell — Muscle and Shine Detailing",
      },
    ],
  },
  twitter: {
    title: "About Muscle and Shine | Christian Churchwell",
    description:
      "Christian Churchwell built Muscle and Shine on 7 years and 3,000+ vehicles of no-shortcut detailing.",
    images: ["/opengraph-image.png"],
  },
};

const setsUsApartItems = [
  {
    title: "Hands-On, Owner-Operated",
    body: "Every detail is performed by Christian himself. No subcontractors, no pass-offs.",
  },
  {
    title: "Professional-Grade Products",
    body: "Industrial-quality compounds, polishes, and ceramic coatings — never retail-grade shortcuts.",
  },
  {
    title: "Tri-Cities Roots",
    body: "Built on referrals from Kingsport, Johnson City, Jonesborough, Greeneville, and Churchill drivers.",
  },
];

const stats = [
  { value: "7", label: "Years Experience" },
  { value: "3,000+", label: "Vehicles Detailed" },
  { value: "5", label: "Cities Served" },
  { value: "100%", label: "Satisfaction Guarantee" },
];

export default function AboutPage() {
  return (
    <>
      {/* ── 1. HERO BAND ── */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 pt-24"
        style={{
          background: "linear-gradient(135deg, #0A0A0A 0%, #1E40AF22 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-blue uppercase tracking-[0.3em] text-sm font-medium mb-4">
            About
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-tight mb-6">
            Meet Christian Churchwell — The Detailer Behind Muscle and Shine
          </h1>
          <p className="text-gray-400 text-xl">
            7 years. 3,000+ vehicles. Zero shortcuts.
          </p>
        </div>
      </section>

      {/* ── 2. STORY SECTION ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Story text */}
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Christian Churchwell founded Muscle and Shine Detailing with a
                simple mission: deliver results that speak for themselves. With 7
                years of hands-on experience in paint correction, ceramic
                coating, and full-service detailing, Christian has built a
                reputation across the Tri-Cities region of Tennessee as the
                detailer who doesn&apos;t cut corners.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Over 3,000 vehicles have passed through his hands — each one
                treated with the same meticulous, no-shortcut approach. From
                daily drivers to show cars, Christian applies professional-grade
                products and techniques that deliver lasting, visible results.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Serving Kingsport, Johnson City, Jonesborough, Greeneville, and
                the surrounding Tri-Cities area, Muscle and Shine Detailing is
                where precision meets pride. If it&apos;s on your vehicle, it
                matters — and Christian treats it that way.
              </p>
            </div>

            {/* Right: Portrait placeholder */}
            <div className="flex flex-col items-center">
              <div
                className="w-full max-w-sm aspect-[3/4] rounded-lg flex items-center justify-center border border-zinc-700"
                style={{
                  background:
                    "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
                }}
              >
                <div className="text-center px-6">
                  <div className="w-16 h-16 rounded-full bg-brand-blue/20 flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-brand-blue"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-400 text-sm">Portrait photo</p>
                </div>
              </div>
              <p className="mt-4 text-white font-semibold text-center">
                Christian Churchwell
              </p>
              <p className="text-gray-500 text-sm text-center">
                Owner &amp; Detailer — Muscle and Shine
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. WHAT SETS US APART ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              What Sets Us Apart
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {setsUsApartItems.map((item) => (
              <div
                key={item.title}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 hover:border-brand-blue transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5 text-brand-blue"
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
                <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. OUR COMMITMENT ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
            Our Commitment
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            If it&apos;s on your vehicle, it matters. Whether it&apos;s a daily
            driver or a show car, you&apos;ll get the same meticulous treatment,
            the same eye for detail, and the same zero-shortcut process every
            time.
          </p>
        </div>
      </section>

      {/* ── 5. STATS BAND ── */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{
          background: "linear-gradient(135deg, #1E40AF15 0%, #0A0A0A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-5xl md:text-6xl text-brand-blue mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-400 uppercase tracking-wide text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CTA BAND ── */}
      <CTABand />
    </>
  );
}
