// src/pages/ServicesPage.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Search, ArrowRight, Clock } from 'lucide-react';
import {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  selectFilteredServices,
  selectServiceCategories,
} from '@/features/services/servicesSlice';
import { useDebounce } from '@/hooks/useDebounce';
import { formatINRRange } from '@/utils/formatCurrency';
import { GARAGE_CONFIG } from '@/utils/constants';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge, Chip } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';
import { Skeleton } from '@/components/ui/Skeleton';

export default function ServicesPage() {
  const dispatch = useDispatch();
  const filtered = useSelector(selectFilteredServices);
  const categories = useSelector(selectServiceCategories);
  const { selectedCategory, sortBy, status } = useSelector((s) => s.services);

  const [localSearch, setLocalSearch] = useState('');
  const debounced = useDebounce(localSearch, 250);

  useEffect(() => {
    dispatch(setSearchQuery(debounced));
  }, [debounced, dispatch]);

  return (
    <div className="py-14 md:py-20">
      <title>{`Car Services | ${GARAGE_CONFIG.name} ${GARAGE_CONFIG.city}`}</title>
      <meta
        name="description"
        content="Browse periodic car service, AC gas recharge, denting & painting, OBD-II diagnostics, brake overhaul, and ceramic detailing in Ahmedabad."
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="ALL WORKSHOP SERVICES"
          title="Precision Maintenance & Repairs"
          description="Transparent INR pricing ranges with genuine OEM parts and a 30-day / 1,500 km warranty."
        />

        {/* Filters */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search services (e.g. AC, brakes, ceramic)..."
              aria-label="Search services"
              className="h-11 w-full rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] pr-4 pl-11 text-sm focus:border-amber focus:outline-none"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            aria-label="Sort services"
            className="h-11 rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] px-4 text-sm font-medium"
          >
            <option value="popular">Sort: Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Chip
              key={cat}
              active={selectedCategory === cat}
              onClick={() => dispatch(setSelectedCategory(cat))}
            >
              {cat}
            </Chip>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {status === 'loading' ? (
            Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="p-5 space-y-3">
                <Skeleton className="h-44 w-full" />
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
              </Card>
            ))
          ) : filtered.length === 0 ? (
            <Card className="col-span-full p-10 text-center">
              <p className="font-display text-xl font-bold">No matching services found</p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Try clearing your search or selecting &ldquo;All&rdquo; categories.
              </p>
            </Card>
          ) : (
            filtered.map((srv) => (
              <Link key={srv.id} to={`/services/${srv.slug}`} className="group block h-full">
                <Card hover className="flex h-full flex-col overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <LazyImage
                      src={srv.image}
                      alt={srv.name}
                      width={600}
                      height={360}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge tone="amber">{srv.category}</Badge>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-amber" /> {srv.duration}
                        </span>
                        <span>{srv.warranty}</span>
                      </div>
                      <h2 className="mt-2 font-display text-xl font-bold group-hover:text-amber-dark dark:group-hover:text-amber">
                        {srv.name}
                      </h2>
                      <p className="mt-2 text-sm text-[var(--text-muted)]">{srv.shortDesc}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--border-line)] pt-4">
                      <span className="font-mono text-base font-bold">
                        {formatINRRange(srv.priceMin, srv.priceMax)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-dark dark:text-amber">
                        Details <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
