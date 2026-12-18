// src/components/layout/InitialLoader.jsx
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'motion/react';
import { setInitialLoaderDone } from '@/features/ui/uiSlice';
import { GARAGE_CONFIG } from '@/utils/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function InitialLoader() {
  const dispatch = useDispatch();
  const done = useSelector((s) => s.ui.initialLoaderDone);
  const reduced = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => dispatch(setInitialLoaderDone()), reduced ? 120 : 850);
    return () => clearTimeout(timer);
  }, [dispatch, reduced]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-steel-900 text-white"
        >
          <svg viewBox="0 0 120 80" className="w-32">
            <path
              d="M 16 66 A 44 44 0 0 1 104 66"
              fill="none"
              stroke="#2E333A"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <motion.path
              d="M 16 66 A 44 44 0 0 1 104 66"
              fill="none"
              stroke="#FFB21A"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={138}
              initial={{ strokeDashoffset: 138 }}
              animate={{ strokeDashoffset: 20 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
            <motion.line
              x1="60"
              y1="66"
              x2="60"
              y2="28"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ transformOrigin: '60px 66px' }}
              initial={{ rotate: -70 }}
              animate={{ rotate: 55 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
            <circle cx="60" cy="66" r="5" fill="#FFB21A" />
          </svg>
          <p className="mt-3 font-mono text-xs tracking-[0.22em] uppercase text-amber">
            {GARAGE_CONFIG.shortName}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
