import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { setInitialLoaderDone } from '@/features/ui/uiSlice';
import { GARAGE_CONFIG } from '@/utils/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function InitialLoader() {
  const dispatch = useDispatch();
  const done = useSelector((s) => s.ui.initialLoaderDone);
  const reduced = useReducedMotion();
  const duration = reduced ? 0.12 : 0.75;

  useEffect(() => {
    const timer = setTimeout(() => dispatch(setInitialLoaderDone()), reduced ? 120 : 850);
    return () => clearTimeout(timer);
  }, [dispatch, reduced]);

  return (
    <AnimatePresence>
      {!done && (
        <Motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="status"
          aria-label={`Loading ${GARAGE_CONFIG.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#171a1e] text-white"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,178,26,0.12),transparent_40%)]"
          />

          <div className="relative flex w-full max-w-sm flex-col items-center px-6 text-center">
            <Motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration, ease: 'easeOut' }}
              className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 shadow-[0_8px_32px_rgba(255,178,26,0.12)]"
            >
              <img src="/logo.png" alt="" className="h-full w-full object-contain" />
            </Motion.div>

            <Motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration, delay: reduced ? 0 : 0.08 }}
              className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              {GARAGE_CONFIG.name}
            </Motion.h1>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
              {GARAGE_CONFIG.subtitle}
            </p>

            <div className="mt-9 w-48">
              <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
                <Motion.div
                  className="h-full origin-left rounded-full bg-amber"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration, ease: 'easeInOut' }}
                />
              </div>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                Preparing your experience
              </p>
            </div>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
