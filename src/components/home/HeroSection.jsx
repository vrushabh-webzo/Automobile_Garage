// src/components/home/HeroSection.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { motion as Motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Wrench,
  Truck,
  Sparkles,
  Star,
} from 'lucide-react';
import { GARAGE_CONFIG, FUEL_TYPES } from '@/utils/constants';
import { useTranslation } from '@/hooks/useTranslation';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { updateVehicleDraft } from '@/features/booking/bookingSlice';
import brandsData from '@/data/brands.json';
import { Button } from '@/components/ui/Button';

function CountUp({ target, decimals = 0, suffix = '' }) {
  const [val, setVal] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setVal(target);
      return;
    }
    let start = 0;
    const duration = 1100;
    const stepTime = 24;
    const steps = duration / stepTime;
    const inc = target / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(start);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [target, reduced]);

  const formatted =
    decimals > 0 ? Number(val).toFixed(decimals) : Math.round(val).toLocaleString('en-IN');
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const reduced = useReducedMotion();

  const [quickBrand, setQuickBrand] = useState('Hyundai');
  const [quickModel, setQuickModel] = useState('Creta');
  const [quickFuel, setQuickFuel] = useState('Petrol');

  const selectedBrandObj = brandsData.find((b) => b.name === quickBrand) || brandsData[1];

  const handleQuickBook = (e) => {
    e.preventDefault();
    dispatch(updateVehicleDraft({ brand: quickBrand, model: quickModel, fuel: quickFuel }));
    navigate('/book');
  };

  const words = t.hero.headline.split(' ');

  return (
    <section className="relative overflow-hidden bg-steel-900 text-white bg-workshop-grid">
      {/* Background image with slow Ken Burns zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=1600&q=80&fm=webp"
          alt="Technician inspecting a car inside Samarth Autocare Multi Car Workshop"
          width={1600}
          height={900}
          className={`h-full w-full object-cover opacity-25 ${reduced ? '' : 'animate-ken-burns'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-steel-900 via-steel-900/92 to-steel-900/75" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs font-bold tracking-[0.14em] uppercase text-amber">
              <span className="h-[2px] w-7 bg-amber" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="text-white">
              {words.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden mr-[0.24em] align-bottom">
                  <Motion.span
                    className="inline-block"
                    initial={reduced ? false : { y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
                  >
                    {word}
                  </Motion.span>
                </span>
              ))}
            </h1>

            {/* Amber underline draw */}
            <Motion.div
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.35 }}
              style={{ transformOrigin: 'left' }}
              className="h-1 w-32 rounded-full bg-amber"
            />

            <p className="max-w-xl text-base text-muted-dark md:text-lg leading-relaxed">
              {t.hero.subtext}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/book">
                <Button size="lg">
                  {t.hero.ctaPrimary} <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#instant-estimate">
                <Button
                  variant="line"
                  size="lg"
                  className="border-white/25 text-white hover:border-amber hover:text-amber"
                >
                  {t.hero.ctaSecondary}
                </Button>
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-xs font-medium text-white/85">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-amber" /> 30-Day Work Warranty
              </span>
              <span className="inline-flex items-center gap-2">
                <Wrench className="h-4 w-4 text-amber" /> 100% Genuine OEM Parts
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="h-4 w-4 text-amber" /> Free Doorstep Pickup
              </span>
            </div>
          </div>

          {/* Right column: Mini Quick-Booking Card + Floating Stat Pill */}
          <div className="lg:col-span-5 space-y-4">
            <Motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="rounded-[20px] border border-white/15 bg-steel-800/90 p-6 backdrop-blur-xl shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-amber">
                    BOOK ONLINE
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-white font-display">
                    Find Your Service
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber/15 px-3 py-1 font-mono text-xs font-bold text-amber">
                  <Star className="h-3.5 w-3.5 fill-amber" /> 4.9
                </span>
              </div>

              <form onSubmit={handleQuickBook} className="space-y-3.5">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-muted-dark">
                    Car Brand
                  </label>
                  <div className="relative">
                    <select
                      value={quickBrand}
                      onChange={(e) => {
                        const next = e.target.value;
                        setQuickBrand(next);
                        const found = brandsData.find((b) => b.name === next);
                        if (found?.models[0]) setQuickModel(found.models[0].name);
                      }}
                      className="h-11 w-full appearance-none rounded-[12px] border border-white/15 bg-steel-900 py-2 pl-3.5 pr-11 text-sm text-white focus:border-amber focus:outline-none"
                    >
                      {brandsData.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-white/70" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase text-muted-dark">
                      Model
                    </label>
                    <div className="relative">
                      <select
                        value={quickModel}
                        onChange={(e) => setQuickModel(e.target.value)}
                        className="h-11 w-full appearance-none rounded-[12px] border border-white/15 bg-steel-900 py-2 pl-3.5 pr-11 text-sm text-white focus:border-amber focus:outline-none"
                      >
                        {selectedBrandObj.models.map((m) => (
                          <option key={m.name} value={m.name}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-white/70" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] uppercase text-muted-dark">
                      Fuel
                    </label>
                    <div className="relative">
                      <select
                        value={quickFuel}
                        onChange={(e) => setQuickFuel(e.target.value)}
                        className="h-11 w-full appearance-none rounded-[12px] border border-white/15 bg-steel-900 py-2 pl-3.5 pr-11 text-sm text-white focus:border-amber focus:outline-none"
                      >
                        {FUEL_TYPES.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-white/70" />
                    </div>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full mt-2">
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted-dark">
                <Sparkles className="h-3.5 w-3.5 text-amber" />
                Use code <span className="font-mono font-bold text-white">FIRST10</span> for 10% OFF
              </p>
            </Motion.div>

            {/* Stat strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {GARAGE_CONFIG.stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl border border-white/10 bg-steel-800/70 px-4 py-3"
                >
                  <div className="font-mono text-xl font-bold text-amber">
                    <CountUp target={st.value} decimals={st.decimals || 0} suffix={st.suffix} />
                  </div>
                  <div className="text-[11px] text-muted-dark">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
