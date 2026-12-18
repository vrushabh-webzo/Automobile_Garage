// src/components/ui/GaugeMeter.jsx
import { motion } from 'motion/react';

export function GaugeMeter({ score = 86, label = 'Health Score' }) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 84;
  const circumference = Math.PI * radius; // semicircle
  const dashOffset = circumference - (clamped / 100) * circumference;

  const toneColor =
    clamped >= 80 ? '#18A058' : clamped >= 60 ? '#FFB21A' : '#E5484D';

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 220 130" className="w-full max-w-[240px]" aria-label={`${label}: ${clamped}%`}>
        <path
          d="M 26 110 A 84 84 0 0 1 194 110"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeLinecap="round"
          className="text-black/10 dark:text-white/10"
        />
        <motion.path
          d="M 26 110 A 84 84 0 0 1 194 110"
          fill="none"
          stroke={toneColor}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: dashOffset }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
        />
        <text
          x="110"
          y="96"
          textAnchor="middle"
          className="fill-current font-mono text-4xl font-bold"
        >
          {clamped}
        </text>
        <text
          x="110"
          y="118"
          textAnchor="middle"
          className="fill-current font-mono text-[10px] tracking-[0.16em] uppercase opacity-60"
        >
          {label} / 100
        </text>
      </svg>
    </div>
  );
}
