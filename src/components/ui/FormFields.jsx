// src/components/ui/FormFields.jsx
import { forwardRef } from 'react';

const baseField =
  'w-full min-h-[46px] rounded-[12px] border border-[var(--border-line)] bg-[var(--surface-card)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-amber focus:outline-none';

export const Input = forwardRef(function Input({ label, error, className = '', id, ...props }, ref) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold tracking-wide uppercase">
          {label}
        </label>
      )}
      <input ref={ref} id={inputId} className={`${baseField} ${className}`} {...props} />
      {error && <p className="text-xs font-medium text-danger">{error}</p>}
    </div>
  );
});

export const Select = forwardRef(function Select(
  { label, error, children, className = '', id, ...props },
  ref
) {
  const selectId = id || props.name;
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={selectId} className="block text-xs font-semibold tracking-wide uppercase">
          {label}
        </label>
      )}
      <select ref={ref} id={selectId} className={`${baseField} ${className}`} {...props}>
        {children}
      </select>
      {error && <p className="text-xs font-medium text-danger">{error}</p>}
    </div>
  );
});

export const Textarea = forwardRef(function Textarea(
  { label, error, className = '', id, rows = 3, ...props },
  ref
) {
  const areaId = id || props.name;
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={areaId} className="block text-xs font-semibold tracking-wide uppercase">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={areaId}
        rows={rows}
        className={`${baseField} min-h-[96px] py-3 ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-medium text-danger">{error}</p>}
    </div>
  );
});
