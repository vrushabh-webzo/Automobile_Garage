// src/components/layout/Layout.jsx
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useSelector } from 'react-redux';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { InitialLoader } from '@/components/layout/InitialLoader';
import { ConsentNotice } from '@/components/layout/ConsentNotice';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Layout() {
  const location = useLocation();
  const theme = useSelector((s) => s.ui.theme);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:font-bold focus:text-amber-ink"
      >
        Skip to content
      </a>

      <InitialLoader />
      <Header />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingActions />
      <ConsentNotice />
    </div>
  );
}
