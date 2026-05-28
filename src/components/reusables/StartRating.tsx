import { Star } from 'lucide-react';

export const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating
              ? 'fill-warm-500 text-warm-500'
              : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};