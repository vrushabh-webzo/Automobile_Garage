// src/components/ui/Skeleton.jsx
export function Skeleton({ className = 'h-6 w-full' }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-black/10 dark:bg-white/10 ${className}`}
      aria-hidden="true"
    />
  );
}
