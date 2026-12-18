// src/components/ui/Rating.jsx
import { Star } from 'lucide-react';

export function Rating({ value = 5, max = 5, interactive = false, onChange }) {
  return (
    <div className="inline-flex items-center gap-1" role={interactive ? 'radiogroup' : undefined}>
      {Array.from({ length: max }).map((_, idx) => {
        const starVal = idx + 1;
        const filled = starVal <= value;
        if (!interactive) {
          return (
            <Star
              key={starVal}
              className={`h-4 w-4 ${filled ? 'fill-amber text-amber' : 'text-[var(--border-line)]'}`}
            />
          );
        }
        return (
          <button
            key={starVal}
            type="button"
            onClick={() => onChange?.(starVal)}
            aria-label={`Rate ${starVal} stars`}
            className="cursor-pointer p-1"
          >
            <Star
              className={`h-6 w-6 transition-transform hover:scale-110 ${
                filled ? 'fill-amber text-amber' : 'text-[var(--border-line)]'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
