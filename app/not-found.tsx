import Link from "next/link";

const keyServiceLinks = [
  { name: "Interior Detail", href: "/services/interior-detail" },
  { name: "Exterior Detail", href: "/services/exterior-detail" },
  { name: "Ceramic Coating", href: "/services/ceramic-coating" },
  { name: "Paint Correction", href: "/services/2-step-paint-correction" },
  { name: "Headlight Restoration", href: "/services/headlight-restoration" },
  { name: "All Services", href: "/services" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4 py-24">
      <div className="max-w-2xl mx-auto text-center">
        {/* Large 404 */}
        <p
          className="font-heading text-brand-blue uppercase tracking-wider leading-none mb-6 select-none"
          style={{ fontSize: "clamp(80px, 15vw, 120px)" }}
          aria-hidden="true"
        >
          404
        </p>

        {/* Heading */}
        <h1 className="font-heading text-3xl md:text-4xl text-white uppercase tracking-wide mb-4">
          Page Not Found
        </h1>

        {/* Subtext */}
        <p className="text-gray-400 text-lg leading-relaxed mb-10">
          The page you&apos;re looking for doesn&apos;t exist. Head back home or
          explore our services.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-blue text-white font-semibold rounded hover:bg-blue-700 transition-colors text-lg min-h-[48px]"
          >
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-brand-silver text-brand-silver font-semibold rounded hover:bg-brand-silver hover:text-black transition-colors text-lg min-h-[48px]"
          >
            View All Services
          </Link>
        </div>

        {/* Key Service Links */}
        <div className="border-t border-zinc-800 pt-8">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-4">
            Popular Pages
          </p>
          <ul className="flex flex-wrap gap-3 justify-center">
            {keyServiceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block px-4 py-2 bg-zinc-900 border border-zinc-800 rounded text-gray-300 text-sm hover:border-brand-blue hover:text-brand-blue transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
