import StarRating from "@/components/ui/StarRating";

interface ReviewCardProps {
  author: string;
  date: string;
  rating: number;
  text: string;
  location?: string;
}

export default function ReviewCard({ author, date, rating, text, location }: ReviewCardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 flex flex-col gap-3">
      <StarRating rating={rating} />
      <p className="text-gray-300 leading-relaxed italic">&ldquo;{text}&rdquo;</p>
      <div className="mt-auto">
        <p className="text-white font-semibold">{author}</p>
        {location && <p className="text-gray-500 text-sm">{location}</p>}
        <p className="text-gray-600 text-xs mt-1">{date}</p>
      </div>
    </div>
  );
}
