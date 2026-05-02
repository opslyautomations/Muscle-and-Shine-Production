import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Interior Detail Checklist: What to Expect",
  description: "Section-by-section breakdown of a professional interior detail — what's included, how to prep, and what to ask. From Muscle and Shine Detailing.",
  alternates: { canonical: "https://www.muscleandshine.com/blog/interior-detail-checklist-what-to-expect" },
  openGraph: { title: "Interior Detail Checklist: What to Expect", description: "What's included in a professional interior detail — prep tips and full checklist.", url: "https://www.muscleandshine.com/blog/interior-detail-checklist-what-to-expect", images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Interior Detail Checklist" }] },
  twitter: { card: "summary_large_image", title: "Interior Detail Checklist: What to Expect", description: "Full professional interior detail checklist — what to expect.", images: ["/opengraph-image.png"] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Interior Detail Checklist: What to Expect from a Professional Deep Clean",
  author: { "@type": "Person", name: "Christian Churchwell" },
  publisher: { "@type": "Organization", name: "Muscle and Shine Detailing", url: "https://www.muscleandshine.com" },
  datePublished: "2025-04-01",
  dateModified: "2025-04-01",
  url: "https://www.muscleandshine.com/blog/interior-detail-checklist-what-to-expect",
  description: "Section-by-section breakdown of a professional interior detail — what's included, how to prep, and what to ask. From Muscle and Shine Detailing.",
};

export default function InteriorDetailChecklist() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "Interior Detail Checklist: What to Expect" },
        ]}
      />

      <section className="pt-24 pb-12 px-4 bg-[#0A0A0A] border-b border-zinc-800">
        <div className="max-w-3xl mx-auto">
          <p className="text-brand-blue text-sm font-medium uppercase tracking-wider mb-3">Interior Detailing</p>
          <h1 className="font-heading text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
            Interior Detail Checklist: What to Expect from a Professional Deep Clean
          </h1>
          <p className="text-gray-400">By Christian Churchwell · April 1, 2025 · 7 min read</p>
        </div>
      </section>

      <article className="py-12 px-4">
        <div className="max-w-3xl mx-auto prose prose-invert prose-lg max-w-none">
          <p>
            A quick wipe-down and a vacuum is not an interior detail. The difference between what you can do with a shop vac and a microfiber cloth versus what a professional delivers is substantial — and once you experience a genuine deep clean, you&apos;ll understand why. A professional{" "}
            <Link href="/services/interior-detail" className="text-brand-blue hover:text-blue-400 underline">interior detail</Link>{" "}
            goes surface by surface, zone by zone, addressing embedded dirt, biological contamination, odors, and surface degradation that accumulate over months and years of regular use.
          </p>
          <p>
            This guide walks you through exactly what a professional interior detail covers, how to prepare your vehicle beforehand, what realistic time expectations look like, and the questions worth asking before you book.
          </p>

          <h2 className="font-heading text-2xl text-white uppercase tracking-wide mb-4 mt-10">
            The Full Interior Detail Checklist
          </h2>
          <p>
            A thorough interior detail is methodical. Each zone of the vehicle requires different products, tools, and techniques. Here&apos;s what a professional should address in every section of your car&apos;s interior.
          </p>

          <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-3 mt-8">
            Seats and Upholstery
          </h3>
          <p>
            Seats are where occupants spend the most time, and they accumulate the most biological contamination — skin oils, food residue, sweat, and spills. For cloth and fabric seats, a professional detail includes thorough vacuuming with a crevice tool to pull debris from seams and stitching, followed by hot water extraction or shampoo to address set-in stains and embedded grime. Individual stains get pre-treatment with an appropriate enzyme cleaner or upholstery spotter before extraction.
          </p>
          <p>
            For leather seats, the process is entirely different. A pH-balanced leather cleaner removes surface contamination without stripping the natural oils that keep leather supple. After cleaning, a quality conditioner is worked into the leather to restore flexibility and create a protective barrier. This is the same process covered under our dedicated{" "}
            <Link href="/services/leather-conditioning" className="text-brand-blue hover:text-blue-400 underline">leather conditioning</Link>{" "}
            service. The difference between conditioned and unconditioned leather in a Tennessee summer is dramatic — unconditioned leather dries out, cracks, and fades significantly faster.
          </p>

          <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-3 mt-8">
            Carpets and Floor Mats
          </h3>
          <p>
            Carpets are the most contaminated surface in most vehicles. They collect everything that falls from shoes, food, drinks, and pets, and because they&apos;re horizontal, gravity ensures they hold onto it. A professional detail includes removing all floor mats for separate cleaning, deep vacuuming the carpet and all seams, and hot water extraction to pull deeply embedded dirt and stains. A dedicated{" "}
            <Link href="/services/carpet-shampoo" className="text-brand-blue hover:text-blue-400 underline">carpet shampoo</Link>{" "}
            service uses professional extraction equipment that removes far more contamination than consumer-grade machines.
          </p>
          <p>
            After extraction, an odor-eliminating treatment addresses the bacterial sources of vehicle smells rather than masking them with fragrance. Rubber floor mats are scrubbed with an all-purpose cleaner and rinsed before being dried and returned.
          </p>

          <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-3 mt-8">
            Dashboard and Center Console
          </h3>
          <p>
            The dashboard and center console require surface-specific cleaning to avoid damage. Hard plastics, soft-touch materials, piano black trim, and touchscreen surfaces all react differently to aggressive cleaners. A professional uses diluted interior cleaners appropriate for each material, applied with soft detailing brushes to work into textured surfaces and around buttons, knobs, and screen bezels.
          </p>
          <p>
            After cleaning, a UV protectant is applied to all exposed plastic and vinyl surfaces. This is particularly important in the Tri-Cities region where summer UV is intense at elevation. UV protection prevents the premature fading, cracking, and chalking that degrades dashboards on vehicles that sit outdoors.
          </p>

          <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-3 mt-8">
            Door Panels and Door Jambs
          </h3>
          <p>
            Door panels are touched hundreds of times a week and collect a consistent layer of hand oils, dirt, and grime in the pull handles and armrests. A proper detail includes cleaning the full panel surface, addressing any staining in the armrests, and cleaning the storage pockets. Door jambs — the painted metal surfaces that are exposed when you open the door — are cleaned with an all-purpose cleaner and dressed to prevent oxidation. Door jambs are frequently missed in a rushed job and are one of the tells of a thorough versus superficial detail.
          </p>

          <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-3 mt-8">
            Interior Glass
          </h3>
          <p>
            Interior glass develops a film from off-gassing plastics, cigarette smoke, dog breath, and general cabin air circulation. This film appears as a slight haze, particularly noticeable at night when headlights hit the windshield at an angle. A professional uses a dedicated automotive glass cleaner (not household glass cleaners, which can leave residue on tinted surfaces) and a clean microfiber folded into quarters to clean in two passes — one to clean, one to remove streaks. Achieving streak-free interior glass requires technique, not just product.
          </p>

          <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-3 mt-8">
            Air Vents
          </h3>
          <p>
            Air vents are detailed with soft detailing brushes designed to reach between slats and into vent housings. Dust and debris accumulate in vents over time and is blown into the cabin every time the HVAC system runs. Cleaning the vents is both an aesthetic and air quality improvement.
          </p>

          <h3 className="font-heading text-xl text-white uppercase tracking-wide mb-3 mt-8">
            Headliner
          </h3>
          <p>
            The headliner is the most delicate surface in the interior. Over-wetting the headliner can cause it to sag or delaminate from the backing. A professional uses a lightly dampened microfiber or a low-moisture interior cleaner applied sparingly to spot-treat stains and remove general grime without saturating the fabric. This is a &ldquo;careful hands&rdquo; area — but it cannot be skipped on a genuine deep clean.
          </p>

          <h2 className="font-heading text-2xl text-white uppercase tracking-wide mb-4 mt-10">
            How to Prep Your Car for an Interior Detail
          </h2>
          <p>
            A few simple steps before your appointment help the detailer work more efficiently and get a better result:
          </p>
          <ul>
            <li><strong className="text-white">Remove personal items.</strong> Clear out loose items from the seats, floor, console, and trunk. The detailer shouldn&apos;t be making decisions about what to do with your belongings.</li>
            <li><strong className="text-white">Remove car seats and boosters.</strong> If you have child safety seats, remove them before the appointment. They cannot be properly detailed with the seat in place, and reinstallation requires a certified technician.</li>
            <li><strong className="text-white">Note specific problem areas.</strong> If there are particular stains, odors, or areas of concern, let the detailer know before they start. Problem areas may require pre-treatment soak time or extra attention.</li>
            <li><strong className="text-white">Park in a shaded or covered area.</strong> Interior detailing is easier and the products work better when the vehicle is not hot from direct sun exposure.</li>
          </ul>

          <h2 className="font-heading text-2xl text-white uppercase tracking-wide mb-4 mt-10">
            How Long Does an Interior Detail Take?
          </h2>
          <p>
            A thorough interior detail on a standard sedan or SUV in average condition takes approximately 3 to 5 hours. Several factors affect total time:
          </p>
          <ul>
            <li><strong className="text-white">Vehicle size.</strong> A full-size SUV or minivan takes significantly longer than a compact sedan.</li>
            <li><strong className="text-white">Condition.</strong> A vehicle that hasn&apos;t been professionally cleaned in 2-3 years will require more pre-treatment, extraction passes, and spot work than a vehicle detailed 6 months ago.</li>
            <li><strong className="text-white">Add-on services.</strong> If carpet shampoo, leather conditioning, or odor elimination are included, budget additional time.</li>
          </ul>
          <p>
            Be cautious of any detailer quoting under 2 hours for a full interior detail on a full-size vehicle. Speed and thoroughness are mutually exclusive in this work. The{" "}
            <a href="https://the-ida.com" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:text-blue-400 underline">International Detailing Association</a>{" "}
            sets professional standards for the industry and provides guidance on proper techniques and time requirements.
          </p>

          <h2 className="font-heading text-2xl text-white uppercase tracking-wide mb-4 mt-10">
            Questions to Ask Before Booking
          </h2>
          <p>
            Three questions worth asking any detailer before you confirm an appointment:
          </p>
          <ul>
            <li><strong className="text-white">What extraction method do you use for carpets and upholstery?</strong> Hot water extraction is the gold standard. A detailer who only vacuums is not providing a deep clean.</li>
            <li><strong className="text-white">What products do you use on leather?</strong> Leather requires a pH-balanced cleaner followed by a dedicated conditioner. An all-purpose cleaner on leather surfaces will degrade the material over time.</li>
            <li><strong className="text-white">Do you clean door jambs and air vents?</strong> Both are frequently skipped by less thorough operators. The answer tells you how comprehensive the service actually is.</li>
          </ul>
        </div>
      </article>

      <div className="max-w-3xl mx-auto px-4 pb-12">
        <div className="bg-zinc-900 border border-brand-blue/30 rounded-lg p-6 text-center">
          <p className="text-white font-semibold mb-2">
            Ready to book a professional interior detail? Mobile service across Johnson City, Kingsport, and the Tri-Cities.
          </p>
          <Link
            href="/services/interior-detail"
            className="inline-flex items-center justify-center px-6 py-3 bg-brand-blue text-white font-semibold rounded hover:bg-blue-700 transition-colors"
          >
            Book an Interior Detail
          </Link>
        </div>
      </div>

      <CTABand
        heading="Professional Interior Detailing — Tri-Cities TN"
        subheading="Christian Churchwell comes to your driveway. Mobile service across Johnson City, Kingsport, Jonesborough, Greeneville & Churchill."
      />
    </>
  );
}
