// src/components/home/BeforeAfterSlider.jsx
import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="BODYSHOP & DETAILING"
          title="Before & After Transformation"
          description="Drag the handle to compare oxidized, swirl-marked paint against our 3-stage correction and 9H ceramic booth finish."
        />

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[var(--border-line)] select-none lg:col-span-8">
            {/* After image (full width) */}
            <img
              src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=85&fm=webp"
              alt="Car exterior after 9H ceramic coating and paint correction"
              width={1200}
              height={750}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute top-4 right-4 rounded-full bg-steel-900/85 px-3 py-1 font-mono text-[11px] font-bold uppercase text-amber">
              After • 9H Ceramic
            </span>

            {/* Before image (clipped) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${position}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=60&sat=-60&bri=-15&fm=webp"
                alt="Car exterior before detailing and paint restoration"
                width={1200}
                height={750}
                loading="lazy"
                className="h-full w-full max-w-none object-cover grayscale contrast-90"
                style={{ width: '100%', minWidth: '100%' }}
              />
              <span className="absolute top-4 left-4 rounded-full bg-steel-900/85 px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
                Before • Swirl & Fade
              </span>
            </div>

            {/* Divider line & handle */}
            <div
              className="absolute inset-y-0 w-0.5 bg-amber shadow-[0_0_12px_rgba(255,178,26,0.9)]"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-amber text-amber-ink shadow-xl">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>

            {/* Accessible range input overlay */}
            <input
              type="range"
              min={5}
              max={95}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Compare before and after paint restoration"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-[20px] border border-[var(--border-line)] bg-[var(--surface-card)] p-6 space-y-4">
              <span className="font-mono text-xs font-bold uppercase text-amber-dark dark:text-amber">
                GLASURIT & 9H ARMOR
              </span>
              <h3 className="font-display text-2xl font-bold">
                Factory-Matched Booth Painting
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Whether it is a bumper scuff or a full-body restoration, our pressurized baking booth eliminates dust nibs and delivers a 2-year color-match warranty.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center justify-between border-b border-[var(--border-line)] pb-2">
                  <span>Single Panel Repaint</span>
                  <span className="font-mono font-bold">₹3,499</span>
                </li>
                <li className="flex items-center justify-between border-b border-[var(--border-line)] pb-2">
                  <span>3-Step Swirl Correction</span>
                  <span className="font-mono font-bold">₹4,999</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Full 9H Ceramic Coat</span>
                  <span className="font-mono font-bold">₹11,999</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
