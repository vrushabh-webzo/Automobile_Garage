// src/components/home/InstantEstimate.jsx
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Calculator, Check, ArrowRight } from 'lucide-react';
import brandsData from '@/data/brands.json';
import { FUEL_TYPES } from '@/utils/constants';
import { formatINRRange } from '@/utils/formatCurrency';
import { updateVehicleDraft, toggleServiceInDraft } from '@/features/booking/bookingSlice';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function InstantEstimate() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const services = useSelector((s) => s.services.items);

  const [brandId, setBrandId] = useState('hyundai');
  const [modelName, setModelName] = useState('Creta');
  const [fuel, setFuel] = useState('Petrol');
  const [selectedIds, setSelectedIds] = useState(['srv-periodic', 'srv-wheel']);

  const brandObj = brandsData.find((b) => b.id === brandId) || brandsData[0];
  const fuelMultiplier = fuel === 'Diesel' ? 1.12 : fuel === 'Electric / Hybrid' ? 0.92 : 1.0;

  const toggleService = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { minTotal, maxTotal } = useMemo(() => {
    const mult = brandObj.multiplier * fuelMultiplier;
    return selectedIds.reduce(
      (acc, id) => {
        const srv = services.find((s) => s.id === id);
        if (srv) {
          acc.minTotal += Math.round((srv.priceMin * mult) / 10) * 10;
          acc.maxTotal += Math.round((srv.priceMax * mult) / 10) * 10;
        }
        return acc;
      },
      { minTotal: 0, maxTotal: 0 }
    );
  }, [selectedIds, services, brandObj, fuelMultiplier]);

  const handleBookEstimate = () => {
    dispatch(updateVehicleDraft({ brand: brandObj.name, model: modelName, fuel }));
    selectedIds.forEach((id) => dispatch(toggleServiceInDraft(id)));
    navigate('/book');
  };

  return (
    <section id="instant-estimate" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="TRANSPARENT PRICING"
          title="Instant Service Estimate"
          description="Select your car brand, fuel type, and required jobs to see an upfront INR price range—zero hidden dealer markups."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <Card className="p-6 lg:col-span-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                  1. Car Brand
                </label>
                <select
                  value={brandId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setBrandId(nextId);
                    const b = brandsData.find((item) => item.id === nextId);
                    if (b?.models[0]) setModelName(b.models[0].name);
                  }}
                  className="h-11 w-full rounded-[12px] border border-[var(--border-line)] bg-[var(--surface-card)] px-3.5 text-sm font-medium"
                >
                  {brandsData.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                  2. Model
                </label>
                <select
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  className="h-11 w-full rounded-[12px] border border-[var(--border-line)] bg-[var(--surface-card)] px-3.5 text-sm font-medium"
                >
                  {brandObj.models.map((m) => (
                    <option key={m.name} value={m.name}>
                      {m.name} ({m.segment})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                  3. Fuel Type
                </label>
                <select
                  value={fuel}
                  onChange={(e) => setFuel(e.target.value)}
                  className="h-11 w-full rounded-[12px] border border-[var(--border-line)] bg-[var(--surface-card)] px-3.5 text-sm font-medium"
                >
                  {FUEL_TYPES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                4. Choose Services ({selectedIds.length} selected)
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {services.slice(0, 8).map((srv) => {
                  const active = selectedIds.includes(srv.id);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => toggleService(srv.id)}
                      className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-all ${
                        active
                          ? 'border-amber bg-amber-tint/60 dark:bg-amber/15'
                          : 'border-[var(--border-line)] hover:border-amber/50'
                      }`}
                    >
                      <span className="text-sm font-semibold">{srv.name}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          active
                            ? 'bg-amber text-amber-ink'
                            : 'border border-[var(--border-line)]'
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card dark className="flex flex-col justify-between p-6 lg:col-span-4 bg-workshop-grid">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider uppercase text-amber">
                <Calculator className="h-4 w-4" />
                ESTIMATED TOTAL
              </div>
              <p className="mt-2 text-sm text-muted-dark">
                {brandObj.name} {modelName} • {fuel}
              </p>
              <div className="mt-6 font-mono text-3xl font-bold text-white sm:text-4xl">
                {selectedIds.length > 0 ? formatINRRange(minTotal, maxTotal) : '₹0'}
              </div>
              <p className="mt-2 text-xs text-muted-dark">
                Includes OEM parts, labour, 40-point check & free pickup/drop in Ahmedabad.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
              <Button
                onClick={handleBookEstimate}
                disabled={selectedIds.length === 0}
                size="lg"
                className="w-full"
              >
                Lock Estimate & Book <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
