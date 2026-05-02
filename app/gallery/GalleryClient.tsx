"use client";

import { useState } from "react";
import CTABand from "@/components/CTABand";
import Breadcrumb from "@/components/Breadcrumb";

type FilterCategory =
  | "All"
  | "Interior"
  | "Exterior"
  | "Paint Correction"
  | "Ceramic"
  | "Headlight Restoration";

const filterCategories: FilterCategory[] = [
  "All",
  "Interior",
  "Exterior",
  "Paint Correction",
  "Ceramic",
  "Headlight Restoration",
];

interface GalleryItem {
  id: number;
  label: string;
  category: FilterCategory;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    label: "Black Camaro after 2-step paint correction — Johnson City, TN",
    category: "Paint Correction",
  },
  {
    id: 2,
    label: "White SUV interior detail before/after — Kingsport, TN",
    category: "Interior",
  },
  {
    id: 3,
    label: "Ceramic coating application on silver sedan — Jonesborough, TN",
    category: "Ceramic",
  },
  {
    id: 4,
    label: "Headlight restoration on pickup truck — Greeneville, TN",
    category: "Headlight Restoration",
  },
  {
    id: 5,
    label: "Full exterior wash and wax on red muscle car — Churchill, TN",
    category: "Exterior",
  },
  {
    id: 6,
    label: "Carpet shampoo and interior refresh on minivan — Johnson City, TN",
    category: "Interior",
  },
  {
    id: 7,
    label: "1-step paint correction on dark blue truck — Kingsport, TN",
    category: "Paint Correction",
  },
  {
    id: 8,
    label: "Ceramic coating gloss detail on black SUV — Tri-Cities, TN",
    category: "Ceramic",
  },
  {
    id: 9,
    label: "Exterior clay bar and spray wax on white sedan — Johnson City, TN",
    category: "Exterior",
  },
  {
    id: 10,
    label:
      "Dual headlight restoration — before/after comparison — Kingsport, TN",
    category: "Headlight Restoration",
  },
  {
    id: 11,
    label: "Leather conditioning and interior detail on sports car — Tri-Cities, TN",
    category: "Interior",
  },
  {
    id: 12,
    label: "2-step paint correction swirl removal on silver coupe — Johnson City, TN",
    category: "Paint Correction",
  },
];

export default function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* ── BREADCRUMB ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Gallery" },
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
            Our Work
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-tight">
            Recent Detailing Work — Tri-Cities, TN
          </h1>
        </div>
      </section>

      {/* ── FILTER CHIPS ── */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors min-h-[40px] ${
                  activeFilter === cat
                    ? "bg-brand-blue text-white"
                    : "bg-zinc-800 text-gray-300 hover:bg-zinc-700 hover:text-white border border-zinc-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY GRID ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <p className="text-center text-gray-500 py-20">
              No items in this category yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="aspect-video rounded-lg flex items-end overflow-hidden border border-zinc-700 relative group cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity">
                    <svg
                      className="w-12 h-12 text-zinc-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="relative z-10 w-full px-4 py-3 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="inline-block text-xs text-brand-blue font-medium uppercase tracking-wide mb-1">
                      {item.category}
                    </span>
                    <p className="text-gray-300 text-sm leading-tight">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABand />
    </>
  );
}
