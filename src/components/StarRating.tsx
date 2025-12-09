import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number; // 1-5
  onChange?: (value: number) => void;
  readonly?: boolean;
  size?: number;
  showLabel?: boolean;
}

export function StarRating({ value, onChange, readonly = false, size = 24, showLabel = false }: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5];

  const handleClick = (starValue: number) => {
    if (!readonly && onChange) {
      onChange(starValue);
    }
  };

  return (
    <div className="flex items-center gap-1">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => handleClick(star)}
          disabled={readonly}
          className={`transition-all ${!readonly ? 'hover:scale-110 cursor-pointer' : 'cursor-default'}`}
        >
          <Star
            size={size}
            className={`${
              star <= value
                ? 'fill-amber-400 text-amber-400'
                : 'text-zinc-300 dark:text-zinc-700'
            } transition-colors`}
          />
        </button>
      ))}
      {showLabel && (
        <span className="ml-2 text-sm text-zinc-600 dark:text-zinc-400">
          {value > 0 ? `${value}/5` : 'Non évalué'}
        </span>
      )}
    </div>
  );
}
