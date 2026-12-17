import React from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { Button } from './Button';

/**
 * Empty state terstruktur menggunakan ikon garis Lucide (tanpa emoji UI).
 * Prinsip IMK: membantu pengguna mengenali situasi dan memberi aksi pemulihan yang jelas.
 */
export function EmptyState({
  icon: Icon = UtensilsCrossed,
  title = 'Belum ada data',
  description = 'Coba lihat menu atau halaman lainnya.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 bg-surface rounded-card border border-subtle shadow-card">
      <div className="w-14 h-14 rounded-full bg-canvas border border-subtle flex items-center justify-center text-ink-muted mb-4">
        <Icon className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="text-base font-extrabold text-ink mb-1">{title}</h3>
      <p className="text-sm text-ink-muted max-w-xs mb-5 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
