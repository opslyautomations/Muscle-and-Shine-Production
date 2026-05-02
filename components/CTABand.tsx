import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

interface CTABandProps {
  heading?: string;
  subheading?: string;
}

export default function CTABand({
  heading = "Ready to See What 'No Shortcuts' Looks Like?",
  subheading = "Book Christian directly. Mobile service across the Tri-Cities.",
}: CTABandProps) {
  return (
    <section className="bg-brand-black border-t border-brand-blue/20 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-white mb-4 uppercase tracking-wide">
          {heading}
        </h2>
        <p className="text-gray-400 mb-8 text-lg">{subheading}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-blue text-white font-semibold rounded hover:bg-blue-700 transition-colors text-lg min-h-[48px]"
          >
            Get a Free Quote
          </Link>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-brand-silver text-brand-silver font-semibold rounded hover:bg-brand-silver hover:text-black transition-colors text-lg min-h-[48px]"
          >
            Call {BUSINESS.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
