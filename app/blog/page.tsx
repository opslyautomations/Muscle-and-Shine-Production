import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Detailing Blog — Tri-Cities TN | Muscle and Shine",
  description:
    "Mobile detailing tips, ceramic coating guides, and Tri-Cities-specific advice from Christian Churchwell. Updated regularly.",
  alternates: { canonical: "https://www.muscleandshine.com/blog" },
  openGraph: {
    title: "Detailing Blog — Tri-Cities TN | Muscle and Shine",
    description:
      "Mobile detailing tips and guides for Tri-Cities drivers from Muscle and Shine.",
    url: "https://www.muscleandshine.com/blog",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Detailing Blog — Muscle and Shine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Detailing Blog — Tri-Cities TN | Muscle and Shine",
    description: "Detailing tips and guides for Tri-Cities drivers.",
    images: ["/opengraph-image.png"],
  },
};

const posts = [
  {
    slug: "mobile-detailing-johnson-city-guide",
    title: "Mobile Detailing in Johnson City: A Driver's Guide",
    excerpt:
      "What mobile detailing is, why it matters in Johnson City specifically, and how to choose the right detailer.",
    date: "2025-04-01",
    category: "Locations",
  },
  {
    slug: "ceramic-coating-vs-wax-tri-cities",
    title: "Ceramic Coating vs. Wax: What Tri-Cities Drivers Should Know",
    excerpt:
      "Honest comparison of carnauba wax, spray wax, and ceramic coating — durability, cost, and recommendations.",
    date: "2025-04-03",
    category: "Services",
  },
  {
    slug: "paint-correction-explained-1-vs-2-step",
    title: "Paint Correction Explained: 1 Step vs. 2 Step",
    excerpt:
      "What paint correction actually does, when 1-step is enough, and when 2-step is required.",
    date: "2025-04-05",
    category: "Services",
  },
  {
    slug: "best-time-to-detail-car-tennessee",
    title: "The Best Time of Year to Detail Your Car in Tennessee",
    excerpt:
      "Seasonal detailing guide for Tennessee's climate — when to ceramic coat, when to do interior work.",
    date: "2025-04-07",
    category: "Tips",
  },
  {
    slug: "interior-detail-checklist-what-to-expect",
    title: "Interior Detail Checklist: What to Expect",
    excerpt:
      "Section-by-section breakdown of what's included in a professional interior detail.",
    date: "2025-04-09",
    category: "Services",
  },
  {
    slug: "headlight-restoration-when-worth-it",
    title: "Headlight Restoration: When It's Worth It",
    excerpt:
      "When to restore vs. replace headlights, and how long professional restoration lasts.",
    date: "2025-04-11",
    category: "Services",
  },
  {
    slug: "mobile-detailing-kingsport-tn-guide",
    title: "Mobile Detailing in Kingsport, TN: A Local Guide",
    excerpt:
      "Why Kingsport vehicles face unique challenges and how mobile detailing solves them.",
    date: "2025-04-13",
    category: "Locations",
  },
  {
    slug: "how-often-detail-car-tri-cities",
    title: "How Often Should You Detail Your Car in the Tri-Cities?",
    excerpt:
      "Frequency recommendations by service type tied to Tri-Cities driving conditions.",
    date: "2025-04-15",
    category: "Tips",
  },
  {
    slug: "clay-bar-treatment-explained",
    title: "Clay Bar Treatment Explained",
    excerpt:
      "What clay bar does, why it's required before ceramic, and common myths debunked.",
    date: "2025-04-17",
    category: "Services",
  },
  {
    slug: "leather-conditioning-tennessee-climate",
    title: "Leather Conditioning in the Tennessee Climate",
    excerpt:
      "How Tennessee summer heat damages leather and how often to condition.",
    date: "2025-04-19",
    category: "Services",
  },
  {
    slug: "ceramic-coating-johnson-city-investment-guide",
    title: "Ceramic Coating in Johnson City: Is It Worth the Investment?",
    excerpt:
      "ROI analysis of ceramic coating for Johnson City drivers — protection, resale, maintenance.",
    date: "2025-04-21",
    category: "Locations",
  },
  {
    slug: "buffing-vs-paint-correction-difference",
    title: "Buffing vs. Paint Correction: What's the Difference?",
    excerpt:
      "Clears up the confusion — what each actually does and when to use each.",
    date: "2025-04-23",
    category: "Services",
  },
];

const categoryColors: Record<string, string> = {
  Locations: "bg-blue-900/50 text-blue-300 border border-blue-700/40",
  Services: "bg-zinc-800 text-gray-300 border border-zinc-700",
  Tips: "bg-emerald-900/50 text-emerald-300 border border-emerald-700/40",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      {/* Hero */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 pt-12"
        style={{
          background: "linear-gradient(135deg, #0A0A0A 0%, #1E40AF22 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-blue uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Detailing Knowledge
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-tight mb-6">
            Detailing Tips, Guides &amp; Tri-Cities Insights
          </h1>
          <p className="text-gray-400 text-xl">
            Advice from Christian Churchwell — Muscle and Shine Detailing.
          </p>
        </div>
      </section>

      {/* Post Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 flex flex-col hover:border-brand-blue transition-colors"
              >
                <div className="mb-4">
                  <span
                    className={`inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded ${categoryColors[post.category] ?? "bg-zinc-800 text-gray-300"}`}
                  >
                    {post.category}
                  </span>
                </div>
                <h2 className="font-heading text-lg text-white uppercase tracking-wide leading-snug mb-3">
                  {post.title}
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800">
                  <time
                    dateTime={post.date}
                    className="text-gray-500 text-xs"
                  >
                    {formatDate(post.date)}
                  </time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-brand-blue text-sm font-semibold hover:text-blue-400 transition-colors"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
