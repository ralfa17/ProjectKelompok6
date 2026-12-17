import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ICONS = {
  success: <CheckCircle2 className="w-5 h-5 text-status-open shrink-0" strokeWidth={1.75} />,
  error: <AlertCircle className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />,
  info: <Info className="w-5 h-5 text-accent-blue shrink-0" strokeWidth={1.75} />,
};

export function Toast({ id, message, type = 'success', onDismiss }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 bg-surface border border-subtle shadow-card rounded-card px-4 py-3 text-sm font-semibold text-ink animate-pop-in max-w-sm w-full pointer-events-auto"
    >
      {ICONS[type] || ICONS.info}
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={() => onDismiss?.(id)}
        aria-label="Tutup notifikasi"
        className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full hover:bg-canvas text-ink-muted"
      >
        <X className="w-4 h-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}
