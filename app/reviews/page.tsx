import type { Metadata } from "next";
import { REVIEWS } from "@/lib/constants";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewCard from "@/components/ReviewCard";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Reviews — Muscle and Shine Detailing Tri-Cities",
  description:
    "9+ verified reviews of Christian Churchwell's mobile detailing across Johnson City, Kingsport, Jonesborough & the Tri-Cities. Read what clients say.",
  alternates: { canonical: "https://www.muscleandshine.com/reviews" },
  openGraph: {
    title: "Reviews — Muscle and Shine Detailing Tri-Cities",
    description:
      "9+ verified reviews of Christian Churchwell's mobile detailing across Johnson City, Kingsport & the Tri-Cities.",
    url: "https://www.muscleandshine.com/reviews",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Reviews — Muscle and Shine Detailing Tri-Cities TN",
      },
    ],
  },
  twitter: {
    title: "Reviews — Muscle and Shine Detailing Tri-Cities",
    description:
      "9+ verified reviews across Johnson City, Kingsport & the Tri-Cities.",
    images: ["/opengraph-image.png"],
  },
};

const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Muscle and Shine Detailing",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "9",
    bestRating: "5",
    worstRating: "1",
  },
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Austin Hubble" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-28",
      reviewBody:
        "He did an awesome job making my old car look good again and it smelled amazing. Very good prices as well. 10/10 will be back and would recommend to anyone!",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Angie Williams" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-18",
      reviewBody: "He is the Best! Made my old car look like new",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Cayce Herron" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-15",
      reviewBody:
        "Did an absolute fantastic job on my truck. 10/10 will be returning in the future.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Alexander Loughner" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-13",
      reviewBody:
        "He did an absolutely fantastic job at making my car look like a brand new car once more, remind me of that new car smell. A very much needed service to it. Absolutely recommend, prices are much better than a lot of the places around that overcharge and do a reverse detail.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Bradyn Nelson" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-13",
      reviewBody:
        "He did an amazing job, Highly Recommend going to him. 10/10 Service, will be back!!",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Leslie Barnett Stout" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-12",
      reviewBody:
        "Did a fantastic job. It looks better than it did when we bought it. He is also very competitive on his pricing. He's cheaper than others for a showroom detail. 10 out of 10",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Jess Stout Jr." },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-10",
      reviewBody:
        "Probably the best detailing I've ever gotten. Great price for maximum effort to make your vehicle look phenomenal. Will be going back",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Sierra Peton" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-07",
      reviewBody:
        "AMAZING AMAZING AMAZING!!! My car looks better than it did when I first bought it! Fair price quick but thorough clean! 10/10 will be using Churchwell detailing again! Thank you!!!",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Wanda Isbell Rhudy" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      datePublished: "2025-04-07",
      reviewBody:
        "Extremely pleased with the service and quality of work done. Was able to get sap off the hood of my car and it looks great.",
    },
  ],
};

export default function ReviewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      {/* ── BREADCRUMB ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Reviews" },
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
            Client Reviews
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-tight mb-4">
            Real Reviews from Tri-Cities Drivers
          </h1>
          <p className="text-gray-400 text-xl">
            What Christian&apos;s clients are saying.
          </p>
        </div>
      </section>

      {/* ── REVIEWS GRID ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {REVIEWS.map((review, i) => (
              <ReviewCard
                key={i}
                author={review.author}
                date={review.date}
                rating={review.rating}
                text={review.text}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── AGGREGATE BAND ── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-y border-zinc-800">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className="w-7 h-7 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="font-heading text-2xl text-white uppercase tracking-wide">
            9 Verified Reviews · 5.0 Average · Tri-Cities, TN
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABand />
    </>
  );
}
