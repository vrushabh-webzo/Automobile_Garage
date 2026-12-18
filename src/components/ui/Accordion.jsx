// src/components/ui/Accordion.jsx
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

export function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.id || idx}
            className={`overflow-hidden rounded-[20px] border transition-colors ${
              isOpen
                ? 'border-amber/60 bg-[var(--surface-card)]'
                : 'border-[var(--border-line)] bg-[var(--surface-card)]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-semibold"
            >
              <span className="text-base md:text-lg">{item.question || item.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  isOpen ? 'bg-amber text-amber-ink' : 'bg-black/5 dark:bg-white/10'
                }`}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="border-t border-[var(--border-line)] px-6 py-4 text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                    {item.answer || item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
