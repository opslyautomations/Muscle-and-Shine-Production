import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.muscleandshine.com";

  const services = [
    "interior-detail","exterior-detail","carpet-shampoo","seat-shampoo",
    "leather-conditioning","clay-bar-treatment","exterior-spray-wax",
    "rim-detailing","headlight-restoration","plastic-color-restoration",
    "buffing","waxing","1-step-paint-correction","2-step-paint-correction",
    "ceramic-coating",
  ];

  const locations = [
    "johnson-city-tn","kingsport-tn","jonesborough-tn","greeneville-tn","churchill-tn",
  ];

  const blogPosts = [
    "mobile-detailing-johnson-city-guide","ceramic-coating-vs-wax-tri-cities",
    "paint-correction-explained-1-vs-2-step","best-time-to-detail-car-tennessee",
    "interior-detail-checklist-what-to-expect","headlight-restoration-when-worth-it",
    "mobile-detailing-kingsport-tn-guide","how-often-detail-car-tri-cities",
    "clay-bar-treatment-explained","leather-conditioning-tennessee-climate",
    "ceramic-coating-johnson-city-investment-guide","buffing-vs-paint-correction-difference",
  ];

  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/reviews`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/gallery`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/specials`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    ...services.map((s) => ({
      url: `${base}/services/${s}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...locations.map((l) => ({
      url: `${base}/locations/${l}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...blogPosts.map((b) => ({
      url: `${base}/blog/${b}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
