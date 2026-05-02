import Link from "next/link";

interface LocationCardProps {
  name: string;
  slug: string;
  state: string;
}

export default function LocationCard({ name, slug, state }: LocationCardProps) {
  return (
    <Link
      href={`/locations/${slug}`}
      className="group block bg-zinc-900 border border-zinc-800 rounded-lg p-6 text-center hover:border-brand-blue transition-all duration-200"
    >
      <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center mx-auto mb-3">
        <svg className="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      <h3 className="font-heading text-lg text-white uppercase tracking-wide group-hover:text-brand-blue transition-colors">
        {name}, {state}
      </h3>
      <span className="mt-2 inline-block text-brand-blue text-sm group-hover:underline">
        View Services →
      </span>
    </Link>
  );
}
