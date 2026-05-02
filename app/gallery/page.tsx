import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery — Muscle and Shine Detailing Tri-Cities",
  description:
    "Before/after photos of paint correction, ceramic coating, and full detailing work across Johnson City, Kingsport, Jonesborough & the Tri-Cities.",
  alternates: { canonical: "https://www.muscleandshine.com/gallery" },
  openGraph: {
    title: "Gallery — Muscle and Shine Detailing Tri-Cities",
    description:
      "Before/after photos of paint correction, ceramic coating, and detailing work across the Tri-Cities.",
    url: "https://www.muscleandshine.com/gallery",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Gallery — Muscle and Shine Detailing",
      },
    ],
  },
  twitter: {
    title: "Gallery — Muscle and Shine Detailing Tri-Cities",
    description: "Before/after detailing photos across the Tri-Cities TN.",
    images: ["/opengraph-image.png"],
  },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
