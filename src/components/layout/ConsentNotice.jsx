// src/components/layout/ConsentNotice.jsx
import { useState } from 'react';
import { STORAGE_KEYS } from '@/utils/constants';
import { Button } from '@/components/ui/Button';

export function ConsentNotice() {
  const [visible, setVisible] = useState(() => {
    try {
      return !localStorage.getItem(STORAGE_KEYS.COOKIE_CONSENT);
    } catch {
      return false;
    }
  });

  if (!visible) return null;

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.COOKIE_CONSENT, 'accepted');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 left-4 z-30 max-w-sm rounded-[20px] border border-[var(--border-line)] bg-[var(--surface-card)] p-4 shadow-xl no-print">
      <p className="text-xs leading-relaxed text-[var(--text-muted)]">
        We use local storage to save your theme, language, and booking draft for a faster experience.
      </p>
      <div className="mt-3 flex items-center gap-2">
        <Button size="sm" onClick={accept}>
          Got it
        </Button>
        <button
          type="button"
          onClick={accept}
          className="cursor-pointer px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
