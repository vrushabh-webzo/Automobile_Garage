// src/components/home/BrandMarquee.jsx
import brandsData from '@/data/brands.json';

export function BrandMarquee() {
  const repeated = [...brandsData, ...brandsData];

  return (
    <section
      aria-label="Supported car brands"
      className="border-y border-[var(--border-line)] bg-[var(--surface-card)] py-5 overflow-hidden"
    >
      <div className="flex w-max animate-marquee items-center gap-10">
        {repeated.map((brand, idx) => (
          <div
            key={`${brand.id}-${idx}`}
            className="flex items-center gap-3 px-4 font-display text-lg font-extrabold tracking-tight text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" />
            <span className="whitespace-nowrap">{brand.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
