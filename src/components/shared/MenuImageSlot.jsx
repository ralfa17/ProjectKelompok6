import React from 'react';
import { CupSoda, Drumstick, Soup, UtensilsCrossed } from 'lucide-react';

const ICON_BY_TENANT = {
  'mi-ayam': Soup,
  'ayam-geprek': Drumstick,
  minuman: CupSoda,
};

/**
 * Slot foto menu/tenant dengan rasio tetap (1:1 atau 16:9).
 * Menampilkan foto asli jika `imageUrl` tersedia, atau blok krem rapi + ikon garis Lucide.
 */
export function MenuImageSlot({
  imageUrl,
  alt = 'Foto menu',
  tenantId,
  ratio = 'square',
  className = '',
  iconSize = 'w-7 h-7',
}) {
  const Icon = ICON_BY_TENANT[tenantId] || UtensilsCrossed;
  const ratioClass = ratio === 'video' ? 'aspect-video' : 'aspect-square';

  return (
    <div
      className={`${ratioClass} rounded-chip bg-canvas border border-subtle overflow-hidden flex items-center justify-center text-ink-muted shrink-0 ${className}`}
    >
      {imageUrl ? (
        <img src={imageUrl} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <Icon className={iconSize} strokeWidth={1.75} aria-hidden="true" />
      )}
    </div>
  );
}
