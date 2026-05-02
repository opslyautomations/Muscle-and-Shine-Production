import Link from "next/link";

interface ServiceCardProps {
  name: string;
  slug: string;
  description?: string;
  icon?: React.ReactNode;
}

export default function ServiceCard({ name, slug, description, icon }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${slug}`}
      className="group block bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-brand-blue transition-all duration-200"
    >
      {icon && (
        <div className="text-brand-blue mb-3 w-8 h-8">{icon}</div>
      )}
      <h3 className="font-heading text-xl text-white uppercase tracking-wide group-hover:text-brand-blue transition-colors mb-2">
        {name}
      </h3>
      {description && (
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      )}
      <span className="mt-3 inline-block text-brand-blue text-sm font-medium group-hover:underline">
        Learn More →
      </span>
    </Link>
  );
}
