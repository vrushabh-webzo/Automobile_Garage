// src/components/ui/SectionHeader.jsx
import { motion } from 'motion/react';

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  action,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      className={`flex flex-col gap-4 ${
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={align === 'center' ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <div
            className={`mb-3 flex items-center gap-3 font-mono text-xs font-bold tracking-[0.14em] uppercase ${
              align === 'center' ? 'justify-center' : ''
            } ${dark ? 'text-amber' : 'text-amber-dark dark:text-amber'}`}
          >
            <span className="h-[2px] w-7 bg-amber" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2 className={dark ? 'text-white' : 'text-[var(--text-primary)]'}>{title}</h2>
        {description && (
          <p
            className={`mt-3 text-base md:text-lg ${
              dark ? 'text-muted-dark' : 'text-[var(--text-muted)]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
