// src/components/ui/Stepper.jsx
import { Check } from 'lucide-react';

export function Stepper({ steps = [], currentStep = 1 }) {
  return (
    <nav aria-label="Progress" className="w-full overflow-x-auto pb-2">
      <ol className="flex min-w-[520px] items-center justify-between gap-2">
        {steps.map((label, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;
          return (
            <li key={label} className="flex flex-1 items-center gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors ${
                    isCompleted
                      ? 'bg-success text-white'
                      : isCurrent
                        ? 'bg-amber text-amber-ink ring-4 ring-amber/25'
                        : 'border border-[var(--border-line)] bg-[var(--surface-card)] text-[var(--text-muted)]'
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : stepNum}
                </span>
                <span
                  className={`text-xs font-semibold whitespace-nowrap ${
                    isCurrent ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`h-[2px] flex-1 rounded-full ${
                    isCompleted ? 'bg-success' : 'bg-[var(--border-line)]'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
