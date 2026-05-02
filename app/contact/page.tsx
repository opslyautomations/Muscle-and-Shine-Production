import type { Metadata } from "next";
import { BUSINESS, LOCATIONS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import GHLForm from "@/components/GHLForm";
import FAQAccordion from "@/components/FAQAccordion";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Contact Muscle and Shine — Tri-Cities TN",
  description:
    "Call (423) 367-6041 or request a free mobile detailing quote across Johnson City, Kingsport, Jonesborough, Greeneville & Churchill, TN.",
  alternates: { canonical: "https://www.muscleandshine.com/contact" },
  openGraph: {
    title: "Contact Muscle and Shine — Tri-Cities TN",
    description:
      "Call (423) 367-6041 or request a free mobile detailing quote across Johnson City, Kingsport & the Tri-Cities.",
    url: "https://www.muscleandshine.com/contact",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Muscle and Shine Detailing",
      },
    ],
  },
  twitter: {
    title: "Contact Muscle and Shine — Tri-Cities TN",
    description:
      "Call (423) 367-6041 for a free mobile detailing quote across the Tri-Cities TN.",
    images: ["/opengraph-image.png"],
  },
};

const faqs = [
  {
    question: "How do I book a detailing appointment?",
    answer:
      "Call or text Christian directly at (423) 367-6041, or fill out the quote form above. Christian will respond within a few hours to confirm availability and get you scheduled.",
  },
  {
    question: "Do I need to bring my vehicle anywhere?",
    answer:
      "No — Muscle and Shine is fully mobile. Christian comes to your home, office, or driveway. All you need is access to a water source and a power outlet.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "Booking 3–7 days in advance is recommended, especially for paint correction and ceramic coating services. Same-week slots are sometimes available for standard details.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "Christian serves Johnson City, Kingsport, Jonesborough, Greeneville, Churchill, and the surrounding Tri-Cities region of Tennessee.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ── BREADCRUMB ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
        />
      </div>

      {/* ── HERO ── */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{
          background: "linear-gradient(135deg, #0A0A0A 0%, #1E40AF22 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-blue uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Get in Touch
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-tight">
            Contact Christian — Get a Free Detailing Quote
          </h1>
        </div>
      </section>

      {/* ── TWO-COLUMN: CONTACT DETAILS + FORM ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Contact details */}
            <div>
              <h2 className="font-heading text-3xl text-white uppercase tracking-wide mb-8">
                Contact Details
              </h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-5 h-5 text-brand-blue"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">
                      Phone / Text
                    </p>
                    <a
                      href={`tel:${BUSINESS.phoneTel}`}
                      className="text-white text-xl font-semibold hover:text-brand-blue transition-colors"
                    >
                      {BUSINESS.phone}
                    </a>
                    <p className="text-gray-500 text-sm mt-1">
                      Call or text — Christian responds quickly
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-5 h-5 text-brand-blue"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="text-white text-lg font-semibold hover:text-brand-blue transition-colors"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-5 h-5 text-brand-blue"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">
                      Hours
                    </p>
                    <p className="text-white font-semibold">
                      By appointment — typically 7am–7pm, 7 days/week
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Mobile service — we come to you
                    </p>
                  </div>
                </div>

                {/* Service Area */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-5 h-5 text-brand-blue"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wide mb-2">
                      Service Area
                    </p>
                    <ul className="space-y-1">
                      {LOCATIONS.map((loc) => (
                        <li key={loc.slug} className="text-white font-medium">
                          {loc.name}, {loc.state}
                        </li>
                      ))}
                    </ul>
                    <p className="text-gray-500 text-sm mt-2">
                      + surrounding Tri-Cities region
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: GHL Form */}
            <div>
              <GHLForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP BAND ── */}
      <section className="py-0 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div
            className="w-full h-64 rounded-lg flex items-center justify-center border border-zinc-700"
            style={{
              background: "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
            }}
          >
            <div className="text-center px-6">
              <svg
                className="w-10 h-10 text-brand-blue mx-auto mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              <p className="text-white font-heading text-lg uppercase tracking-wide">
                Service Area: Johnson City, TN and surrounding Tri-Cities
              </p>
              <p className="text-gray-500 text-sm mt-1">
                25-mile radius · Google Maps embed coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl text-white uppercase tracking-wide mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABand />
    </>
  );
}
