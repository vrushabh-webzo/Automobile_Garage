// src/components/ui/Tabs.jsx
import { motion } from 'motion/react';

export function Tabs({ tabs = [], active, onChange, className = '' }) {
  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] p-1.5 ${className}`}
    >
      {tabs.map((tab) => {
        const value = typeof tab === 'string' ? tab : tab.value;
        const label = typeof tab === 'string' ? tab : tab.label;
        const isActive = active === value;
        return (
          <button
            key={value}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(value)}
            className={`relative min-h-[40px] cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              isActive ? 'text-amber-ink' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="tab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-amber"
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
