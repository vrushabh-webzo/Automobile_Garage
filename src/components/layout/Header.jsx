// src/components/layout/Header.jsx
import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'motion/react';
import {
  Phone,
  Sun,
  Moon,
  Menu,
  X,
  Wrench,
  Clock,
  Truck,
  User,
  Globe,
  ShieldAlert,
} from 'lucide-react';
import { toggleTheme, setLang, setMobileDrawerOpen, setRsaModalOpen } from '@/features/ui/uiSlice';
import { GARAGE_CONFIG } from '@/utils/constants';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/Button';

export function Header() {
  const dispatch = useDispatch();
  const { theme, mobileDrawerOpen } = useSelector((s) => s.ui);
  const { user } = useSelector((s) => s.auth);
  const { t, lang } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/services', label: t.nav.services },
    { to: '/packages', label: t.nav.packages },
    { to: '/track', label: t.nav.track },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/blog', label: t.nav.blog },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top announcement bar */}
      <div className="bg-steel-900 text-xs text-white/90 border-b border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Truck className="h-3.5 w-3.5 text-amber" />
              <span className="hidden sm:inline">{t.announcement}</span>
              <span className="sm:hidden">Free Pickup & Drop • Ahmedabad</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-muted-dark lg:inline-flex">
              <Clock className="h-3.5 w-3.5 text-amber" />
              {GARAGE_CONFIG.hoursWeekday}
            </span>
            <button
              type="button"
              onClick={() => dispatch(setRsaModalOpen(true))}
              className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-bold text-amber hover:underline"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              24x7 SOS
            </button>
            <div className="flex items-center gap-1 border-l border-white/15 pl-3">
              <Globe className="h-3.5 w-3.5 text-muted-dark" />
              {['en', 'hi', 'gu'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => dispatch(setLang(code))}
                  className={`cursor-pointer rounded px-1.5 py-0.5 font-mono text-[10px] uppercase transition-colors ${
                    lang === code ? 'bg-amber text-amber-ink font-bold' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky navbar */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-[var(--border-line)] bg-[var(--surface-page)]/90 py-2.5 backdrop-blur-xl shadow-sm'
            : 'border-transparent bg-[var(--surface-page)] py-3.5'
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-steel-900 text-amber transition-transform group-hover:rotate-12 dark:bg-amber dark:text-amber-ink">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-display text-lg font-extrabold tracking-tight leading-none">
                {GARAGE_CONFIG.shortName}
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
                {GARAGE_CONFIG.city}
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-amber"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={GARAGE_CONFIG.phoneHref}
              className="hidden items-center gap-1.5 font-mono text-xs font-bold text-[var(--text-primary)] hover:text-amber-dark xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-amber" />
              {GARAGE_CONFIG.phone}
            </a>

            <button
              type="button"
              onClick={() => dispatch(toggleTheme())}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] transition-colors hover:border-amber"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber" />}
            </button>

            <Link
              to={user ? '/dashboard' : '/login'}
              aria-label={user ? 'Dashboard' : 'Sign in'}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] transition-colors hover:border-amber sm:flex"
            >
              <User className="h-4 w-4" />
            </Link>

            <Link to="/book" className="hidden sm:inline-flex">
              <Button size="md">{t.nav.book}</Button>
            </Link>

            <button
              type="button"
              onClick={() => dispatch(setMobileDrawerOpen(true))}
              aria-label="Open menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-steel-900 p-6 text-white lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-extrabold text-amber">
                {GARAGE_CONFIG.name}
              </span>
              <button
                type="button"
                onClick={() => dispatch(setMobileDrawerOpen(false))}
                aria-label="Close menu"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-1 flex-col gap-3">
              {[...navItems, { to: '/offers', label: 'Offers & Coupons' }, { to: '/about', label: t.nav.about }].map(
                (item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => dispatch(setMobileDrawerOpen(false))}
                      className="block rounded-xl px-3 py-3 font-display text-2xl font-bold hover:bg-white/5 hover:text-amber"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              )}
            </nav>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <Link
                to={user ? '/dashboard' : '/login'}
                onClick={() => dispatch(setMobileDrawerOpen(false))}
                className="block text-sm font-semibold text-white/80 hover:text-amber"
              >
                {user ? `Signed in as ${user.name}` : 'Customer / Admin Login →'}
              </Link>
              <Link to="/book" onClick={() => dispatch(setMobileDrawerOpen(false))} className="block">
                <Button className="w-full" size="lg">
                  {t.nav.book}
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
