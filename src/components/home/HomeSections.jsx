// src/components/home/HomeSections.jsx
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  Wrench,
  Snowflake,
  Paintbrush,
  Cpu,
  Disc,
  Activity,
  Gauge,
  Sparkles,
  Zap,
  Cog,
  ArrowRight,
  Check,
  ShieldCheck,
  BadgeIndianRupee,
  Truck,
  Award,
  Camera,
  Copy,
  MapPin,
  Clock,
  Phone,
} from 'lucide-react';
import { VEHICLE_CATEGORIES, JOB_STATUS_STEPS, GARAGE_CONFIG } from '@/utils/constants';
import { formatINR, formatINRRange } from '@/utils/formatCurrency';
import { setSelectedSegment } from '@/features/packages/packagesSlice';
import { setPackageInDraft } from '@/features/booking/bookingSlice';
import teamData from '@/data/team.json';
import faqsData from '@/data/faqs.json';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { Skeleton } from '@/components/ui/Skeleton';
import { LazyImage } from '@/components/ui/LazyImage';
import { GaugeMeter } from '@/components/ui/GaugeMeter';
import { Accordion } from '@/components/ui/Accordion';

const ICON_MAP = {
  Wrench,
  Snowflake,
  Paintbrush,
  Cpu,
  Disc,
  Activity,
  Gauge,
  Sparkles,
  Zap,
  Cog,
};

export function ServicesGridSection() {
  const { items, status } = useSelector((s) => s.services);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="WORKSHOP CAPABILITIES"
          title="Dealer-Grade Car Services"
          description="From 10,000 km synthetic oil maintenance to European ECU diagnostics and Glasurit paint booth repairs."
          action={
            <Link to="/services">
              <Button variant="line">
                Explore All Services <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {status === 'loading'
            ? Array.from({ length: 8 }).map((_, idx) => (
                <Card key={idx} className="p-4 space-y-3">
                  <Skeleton className="h-40 w-full" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </Card>
              ))
            : items.slice(0, 8).map((srv, idx) => {
                const Icon = ICON_MAP[srv.icon] || Wrench;
                return (
                  <motion.div
                    key={srv.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
                  >
                    <Link to={`/services/${srv.slug}`} className="group block h-full">
                      <Card hover className="flex h-full flex-col overflow-hidden">
                        <div className="relative h-44 overflow-hidden">
                          <LazyImage
                            src={srv.image}
                            alt={srv.name}
                            width={480}
                            height={300}
                            className="h-full w-full transition-transform duration-500 group-hover:scale-[1.06]"
                          />
                          <div className="absolute top-3 left-3">
                            <Badge tone="amber">{srv.category}</Badge>
                          </div>
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="mb-2 flex items-center justify-between">
                              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-tint text-amber-ink transition-transform duration-300 group-hover:rotate-12">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="font-mono text-xs text-[var(--text-muted)]">
                                {srv.duration}
                              </span>
                            </div>
                            <h3 className="font-display text-lg font-bold group-hover:text-amber-dark dark:group-hover:text-amber">
                              {srv.name}
                            </h3>
                            <p className="mt-1.5 text-sm text-[var(--text-muted)] line-clamp-2">
                              {srv.shortDesc}
                            </p>
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-[var(--border-line)] pt-3">
                            <span className="font-mono text-sm font-bold">
                              {formatINRRange(srv.priceMin, srv.priceMax)}
                            </span>
                            <ArrowRight className="h-4 w-4 text-amber transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
        </div>
      </div>
    </section>
  );
}

export function PackagesSection() {
  const dispatch = useDispatch();
  const { items, selectedSegment } = useSelector((s) => s.packages);

  return (
    <section className="border-y border-[var(--border-line)] bg-[var(--surface-subtle)]/55 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="PERIODIC PACKAGES"
          title="Fixed-Price Service Plans"
          description="Switch vehicle category to see exact all-inclusive INR pricing for Hatchback, Sedan, and SUV models."
          action={
            <Tabs
              tabs={VEHICLE_CATEGORIES}
              active={selectedSegment}
              onChange={(seg) => dispatch(setSelectedSegment(seg))}
            />
          }
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((pkg) => (
            <Card
              key={pkg.id}
              dark={pkg.recommended}
              hover
              className={`flex flex-col justify-between p-6 ${
                pkg.recommended ? 'ring-2 ring-amber' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={pkg.recommended ? 'amber' : 'neutral'}>{pkg.badge}</Badge>
                  <span className="font-mono text-[11px] opacity-70">{pkg.duration}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold">{pkg.name}</h3>
                <p
                  className={`mt-1 text-xs ${
                    pkg.recommended ? 'text-muted-dark' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {pkg.interval}
                </p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-mono text-3xl font-bold">
                    {formatINR(pkg.prices[selectedSegment])}
                  </span>
                  <span className="text-xs opacity-70">/ {selectedSegment}</span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                      <span className={pkg.recommended ? 'text-white/90' : ''}>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/book"
                onClick={() => dispatch(setPackageInDraft(pkg.id))}
                className="mt-6 block"
              >
                <Button variant={pkg.recommended ? 'accent' : 'ink'} className="w-full">
                  Select {pkg.name}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const steps = [
    {
      num: '01',
      title: 'Book in 60 Seconds',
      desc: 'Pick your car, select a service or package, and lock your preferred slot online.',
    },
    {
      num: '02',
      title: 'Free Insured Pickup',
      desc: 'Our uniformed driver collects your car with digital condition photos & odometer log.',
    },
    {
      num: '03',
      title: 'Live Bay Updates',
      desc: 'Approve any extra estimate digitally and watch workshop photos in real time.',
    },
    {
      num: '04',
      title: 'Road Test & Delivery',
      desc: '40-point QC pass, foam wash, GST invoice, and doorstep drop with 30-day warranty.',
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="HOW IT WORKS"
          title="Zero Workshop Hassle"
          description="Four transparent steps from your driveway to our hydraulic bay and back."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <Card key={s.num} className="p-6">
              <span className="font-mono text-3xl font-bold text-amber">{s.num}</span>
              <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LiveTrackerPreviewSection() {
  const activeJob = useSelector((s) => s.jobs.activeJob);
  const currentIdx = activeJob?.statusIndex ?? 3;

  return (
    <section className="bg-steel-900 py-16 text-white md:py-24 bg-workshop-grid">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          dark
          eyebrow="REAL-TIME TELEMETRY"
          title="Live Job Tracking From Bay to Driveway"
          description="No more calling for updates. Track every stage, mechanic name, photo proof, and cost approval in one live timeline."
          action={
            <Link to="/track">
              <Button>
                Try Live Tracker <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        <div className="mt-10 rounded-[20px] border border-white/15 bg-steel-800/80 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <span className="font-mono text-xs font-bold text-amber">
                JOB ID: {activeJob?.jobId || 'AT-2026-4812'}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold">
                {activeJob?.vehicle || 'Hyundai Creta SX (2022)'} •{' '}
                <span className="font-mono text-sm text-muted-dark">
                  {activeJob?.regNumber || 'GJ-01-KR-4812'}
                </span>
              </h3>
            </div>
            <div className="text-right">
              <span className="block text-xs text-muted-dark">Estimated Delivery</span>
              <span className="font-mono text-sm font-bold text-success">
                {activeJob?.eta || 'Today, 4:30 PM'}
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {JOB_STATUS_STEPS.map((label, idx) => {
              const done = idx < currentIdx;
              const active = idx === currentIdx;
              return (
                <div key={label} className="relative flex flex-col items-start gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        done
                          ? 'bg-success text-white'
                          : active
                            ? 'bg-amber text-amber-ink'
                            : 'border border-white/20 text-white/50'
                      }`}
                    >
                      {active && (
                        <span className="absolute inset-0 animate-ping rounded-full bg-amber/50" />
                      )}
                      {done ? <Check className="h-4 w-4" /> : idx + 1}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      active ? 'text-amber' : done ? 'text-white' : 'text-muted-dark'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HealthCheckPreviewSection() {
  const checks = [
    { name: 'Engine Compression & Oil Film', status: 'Healthy', tone: 'success' },
    { name: 'OBD-II ECU & Sensor Telemetry', status: 'Healthy', tone: 'success' },
    { name: 'Front Brake Pad Thickness (2.4 mm)', status: 'Attention', tone: 'warning' },
    { name: 'Battery CCA & Alternator Load', status: 'Healthy', tone: 'success' },
    { name: 'AC Vent Temp (6.8°C) & Pressure', status: 'Healthy', tone: 'success' },
    { name: 'Suspension Bushes & Alignment', status: 'Healthy', tone: 'success' },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card className="p-8 text-center">
              <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-amber-dark dark:text-amber">
                40-POINT DIGITAL REPORT
              </span>
              <div className="mt-6">
                <GaugeMeter score={86} label="Vehicle Health" />
              </div>
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                Every car receives a color-coded Green / Amber / Red inspection scorecard with mechanic photos.
              </p>
            </Card>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow="DIGITAL DIAGNOSTICS"
              title="Know Exactly What Your Car Needs"
              description="We never upsell parts you do not need. Every amber or red item comes with a measurement and photo."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {checks.map((c) => (
                <Card key={c.name} className="flex items-center justify-between gap-3 p-4">
                  <span className="text-sm font-medium">{c.name}</span>
                  <Badge tone={c.tone}>{c.status}</Badge>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUsSection() {
  const pillars = [
    { icon: Award, title: 'Certified Master Techs', desc: 'BOSCH, BMW & ASE-trained technicians on every bay.' },
    { icon: ShieldCheck, title: '30-Day / 1,500 km Warranty', desc: 'Written workmanship & OEM part warranty on every invoice.' },
    { icon: BadgeIndianRupee, title: 'Up to 35% Less Than Dealers', desc: 'Same OEM parts and oil specs without showroom overheads.' },
    { icon: Truck, title: 'Insured Pickup & Drop', desc: 'GPS-tracked drivers with digital handover checklist.' },
    { icon: Camera, title: '100% Photo Proof', desc: 'See your old filters & new sealed parts before billing.' },
  ];

  return (
    <section className="border-y border-[var(--border-line)] bg-[var(--surface-subtle)]/55 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="THE SAMARTH STANDARD"
          title="Built To Earn Your Trust"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <Card key={p.title} hover className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber text-amber-ink">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{p.desc}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="MASTER TECHNICIANS"
          title="The Engineers Behind Your Drive"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamData.map((member) => (
            <Card key={member.id} hover className="overflow-hidden">
              <LazyImage
                src={member.image}
                alt={member.name}
                width={400}
                height={420}
                className="h-64 w-full"
              />
              <div className="p-5">
                <Badge tone="amber">{member.experience}</Badge>
                <h3 className="mt-3 font-display text-lg font-bold">{member.name}</h3>
                <p className="text-xs font-semibold text-[var(--text-muted)]">{member.role}</p>
                <p className="mt-2 font-mono text-[11px] text-amber-dark dark:text-amber">
                  {member.certifications}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OffersStripSection() {
  const offers = useSelector((s) => s.offers.items);

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code);
    toast.success(`Coupon ${code} copied! Apply it in Step 4 of booking.`);
  };

  return (
    <section className="bg-steel-900 py-14 text-white bg-workshop-grid">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-amber">
              ACTIVE WORKSHOP OFFERS
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-white">
              Save More On Your Next Visit
            </h2>
          </div>
          <Link to="/offers">
            <Button variant="line" className="border-white/25 text-white hover:border-amber">
              View All Offers
            </Button>
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {offers.map((offer) => (
            <div
              key={offer.code}
              className="flex flex-col justify-between rounded-[20px] border border-white/15 bg-steel-800 p-5"
            >
              <div>
                <Badge tone="amber">{offer.badge}</Badge>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{offer.title}</h3>
                <p className="mt-1 text-xs text-muted-dark">{offer.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-sm font-bold text-amber">{offer.code}</span>
                <button
                  type="button"
                  onClick={() => copyCode(offer.code)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-amber hover:text-amber-ink"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="QUESTIONS ANSWERED"
              title="Frequently Asked"
              description="Everything you need to know about OEM parts, pickup & drop, and our 30-day warranty."
            />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqsData} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCtaMapSection() {
  return (
    <section className="bg-steel-900 py-16 text-white md:py-24 border-t border-white/10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-amber">
              VISIT OUR AHMEDABAD WORKSHOP
            </span>
            <h2 className="text-white">Ready For A Smoother, Safer Drive?</h2>
            <p className="text-muted-dark">
              Drop by our 12-bay facility on SG Highway or book a free doorstep pickup in 60 seconds.
            </p>
            <div className="space-y-2.5 text-sm text-white/90">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <span>{GARAGE_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-amber" />
                <span>
                  {GARAGE_CONFIG.hoursWeekday} • {GARAGE_CONFIG.hoursSunday}
                </span>
              </p>
              <p className="flex items-center gap-2.5 font-mono">
                <Phone className="h-4 w-4 shrink-0 text-amber" />
                <a href={GARAGE_CONFIG.phoneHref} className="hover:text-amber">
                  {GARAGE_CONFIG.phone}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/book">
                <Button size="lg">Book Appointment</Button>
              </Link>
              <a href={GARAGE_CONFIG.phoneHref}>
                <Button
                  variant="line"
                  size="lg"
                  className="border-white/25 text-white hover:border-amber"
                >
                  Call Workshop
                </Button>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] border border-white/15 bg-steel-800">
              <iframe
                title="Samarth Autocare Ahmedabad Map"
                src={GARAGE_CONFIG.mapEmbedUrl}
                className="h-80 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
