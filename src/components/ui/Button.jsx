// src/components/ui/Button.jsx
import { forwardRef } from 'react';
import { motion } from 'motion/react';

const VARIANTS = {
  accent:
    'bg-amber text-amber-ink hover:bg-amber-hover shadow-[0_6px_20px_rgba(255,178,26,0.28)] border border-amber-dark/20',
  ink: 'bg-ink text-white hover:bg-steel-800 dark:bg-white dark:text-ink dark:hover:bg-bg-light border border-transparent',
  ghost:
    'bg-transparent text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 border border-transparent',
  line: 'bg-transparent text-[var(--text-primary)] border border-[var(--border-line)] hover:border-amber hover:text-amber-dark dark:hover:text-amber',
};

const SIZES = {
  sm: 'h-9 px-4 text-xs gap-1.5',
  md: 'h-11 px-6 text-sm gap-2',
  lg: 'h-13 px-7 text-base gap-2.5',
};

export const Button = forwardRef(function Button(
  {
    variant = 'accent',
    size = 'md',
    className = '',
    children,
    type = 'button',
    disabled = false,
    ...props
  },
  ref
) {
  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.16 }}
      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full font-semibold tracking-tight transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
});
