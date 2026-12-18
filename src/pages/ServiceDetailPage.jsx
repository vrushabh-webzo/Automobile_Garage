// src/pages/ServiceDetailPage.jsx
import { useParams, Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Check, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { toggleServiceInDraft } from '@/features/booking/bookingSlice';
import { formatINRRange } from '@/utils/formatCurrency';
import { GARAGE_CONFIG } from '@/utils/constants';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { LazyImage } from '@/components/ui/LazyImage';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const services = useSelector((s) => s.services.items);
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Service not found</h1>
        <Link to="/services" className="mt-4 inline-block">
          <Button>Back to Services</Button>
        </Link>
      </div>
    );
  }

  const related = services.filter((s) => s.id !== service.id).slice(0, 3);

  const handleBook = () => {
    dispatch(toggleServiceInDraft(service.id));
    navigate('/book');
  };

  return (
    <div className="py-12 md:py-20">
      <title>{`${service.name} | ${GARAGE_CONFIG.name}`}</title>
      <meta name="description" content={service.shortDesc} />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" /> All Services
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="overflow-hidden rounded-[20px] border border-[var(--border-line)]">
              <LazyImage
                src={service.image}
                alt={service.name}
                width={900}
                height={520}
                eager
                className="h-72 w-full sm:h-96"
              />
            </div>

            <div>
              <Badge tone="amber">{service.category}</Badge>
              <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">{service.name}</h1>
              <p className="mt-4 text-base text-[var(--text-muted)] leading-relaxed">
                {service.shortDesc}
              </p>
            </div>

            <Card className="p-6">
              <h2 className="font-display text-xl font-bold">What&apos;s Included</h2>
              <ul className="mt-4 space-y-3">
                {(service.included || []).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {service.faqs?.length > 0 && (
              <div>
                <h2 className="mb-4 font-display text-2xl font-bold">Service FAQs</h2>
                <Accordion items={service.faqs} />
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <Card dark className="sticky top-28 p-6 space-y-6 bg-workshop-grid">
              <div>
                <span className="font-mono text-xs font-bold uppercase text-amber">
                  ESTIMATED PRICE RANGE
                </span>
                <div className="mt-2 font-mono text-3xl font-bold text-white">
                  {formatINRRange(service.priceMin, service.priceMax)}
                </div>
                <p className="mt-1 text-xs text-muted-dark">
                  Final quote depends on car model & engine oil / part grade.
                </p>
              </div>

              <div className="space-y-3 border-y border-white/10 py-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-dark">
                    <Clock className="h-4 w-4 text-amber" /> Estimated Time
                  </span>
                  <span className="font-mono font-bold">{service.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted-dark">
                    <ShieldCheck className="h-4 w-4 text-amber" /> Warranty
                  </span>
                  <span className="font-mono font-bold">{service.warranty}</span>
                </div>
              </div>

              <Button onClick={handleBook} size="lg" className="w-full">
                Book This Service <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          </div>
        </div>

        {/* Related */}
        <div className="mt-16 border-t border-[var(--border-line)] pt-12">
          <h2 className="font-display text-2xl font-bold">Related Services</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} to={`/services/${r.slug}`}>
                <Card hover className="p-5">
                  <Badge tone="neutral">{r.category}</Badge>
                  <h3 className="mt-3 font-display text-lg font-bold">{r.name}</h3>
                  <p className="mt-2 font-mono text-sm font-bold text-amber-dark dark:text-amber">
                    {formatINRRange(r.priceMin, r.priceMax)}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
