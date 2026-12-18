// src/components/layout/Footer.jsx
import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { Phone, Mail, MapPin, ArrowUpRight, Clock } from 'lucide-react';
import { GARAGE_CONFIG } from '@/utils/constants';
import { Button } from '@/components/ui/Button';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Subscribed to seasonal car-care reminders & service coupons!');
    setEmail('');
  };

  return (
    <footer className="bg-steel-900 text-white border-t border-white/10 bg-workshop-grid">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Samarth Autocare logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-xl bg-white object-contain p-0.5"
              />
              <div>
                <span className="block font-display text-lg font-extrabold leading-none">
                  {GARAGE_CONFIG.name}
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted-dark">
                  {GARAGE_CONFIG.subtitle}
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-dark leading-relaxed">
              Dealer-grade multi-brand car workshop with OEM diagnostics, paint booth, and transparent INR billing.
            </p>
            <div className="space-y-2 text-xs text-muted-dark font-mono">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-amber" />
                <span>{GARAGE_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-amber" />
                <a href={GARAGE_CONFIG.phoneHref} className="hover:text-white">
                  {GARAGE_CONFIG.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-amber" />
                <a href={`mailto:${GARAGE_CONFIG.email}`} className="hover:text-white">
                  {GARAGE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-amber">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-dark">
              {[
                { to: '/services', label: 'All Services' },
                { to: '/packages', label: 'Service Packages' },
                { to: '/book', label: 'Book Appointment' },
                { to: '/track', label: 'Live Job Tracker' },
                { to: '/offers', label: 'Offers & Coupons' },
                { to: '/about', label: 'About Workshop' },
                { to: '/dashboard', label: 'Customer Portal' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Hours */}
          <div>
            <h3 className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-amber">
              Workshop Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-dark">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber" />
                <span>{GARAGE_CONFIG.hoursWeekday}</span>
              </li>
              <li className="pl-6">{GARAGE_CONFIG.hoursSunday}</li>
              <li className="pt-2 text-xs font-mono text-white/70">
                GSTIN: {GARAGE_CONFIG.gstin}
              </li>
            </ul>
            <a
              href={GARAGE_CONFIG.mapDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber hover:underline"
            >
              Get Directions on Maps <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-amber">
              Car Care Alerts
            </h3>
            <p className="mt-4 text-sm text-muted-dark">
              Seasonal AC, monsoon & service reminders plus exclusive INR discount codes.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.in"
                aria-label="Email for newsletter"
                className="h-11 w-full rounded-[12px] border border-white/15 bg-steel-800 px-4 text-sm text-white placeholder:text-muted-dark focus:border-amber focus:outline-none"
              />
              <Button type="submit" size="sm" className="w-full">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted-dark sm:flex-row">
          <p>
            © {new Date().getFullYear()} {GARAGE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Engineered in {GARAGE_CONFIG.cityState} • 30-Day Service Warranty
          </p>
        </div>
      </div>
    </footer>
  );
}
