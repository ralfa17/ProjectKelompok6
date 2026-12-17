import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function BottomSheet({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/40"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Panel detail'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="w-full sm:max-w-md bg-surface rounded-t-card sm:rounded-card border border-subtle shadow-card max-h-[85vh] flex flex-col animate-slide-up sm:animate-pop-in">
        <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
          <div className="w-10 h-1 rounded-full bg-subtle" />
        </div>

        <div className="flex items-center justify-between px-5 py-3.5 border-b border-subtle">
          <h2 className="text-lg font-extrabold text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-canvas text-ink-muted"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
