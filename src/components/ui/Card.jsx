// src/components/ui/Card.jsx
export function Card({ children, className = '', hover = false, dark = false, ...props }) {
  return (
    <div
      className={`rounded-[20px] border transition-all duration-300 ${
        dark
          ? 'border-white/10 bg-steel-900 text-white'
          : 'border-[var(--border-line)] bg-[var(--surface-card)] text-[var(--text-primary)] shadow-[var(--shadow-soft)]'
      } ${hover ? 'hover:-translate-y-1 hover:border-amber/60' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
