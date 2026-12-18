// src/components/ui/Badge.jsx
const TONES = {
  amber: 'bg-amber-tint text-amber-ink border-amber/40',
  success: 'bg-success/15 text-success border-success/30',
  danger: 'bg-danger/15 text-danger border-danger/30',
  warning: 'bg-warning/15 text-warning border-warning/30',
  neutral: 'bg-black/5 dark:bg-white/10 text-[var(--text-muted)] border-[var(--border-line)]',
};

export function Badge({ children, tone = 'amber', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11px] font-bold tracking-wider uppercase ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Chip({ active = false, children, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all ${
        active
          ? 'border-amber bg-amber text-amber-ink font-semibold shadow-sm'
          : 'border-[var(--border-line)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-amber/60'
      } ${className}`}
    >
      {children}
    </button>
  );
}
