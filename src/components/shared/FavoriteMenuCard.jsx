import React from 'react';
import { Plus } from 'lucide-react';
import { MenuImageSlot } from './MenuImageSlot';
import { formatRupiah } from '../../utils/format';

/**
 * Kartu "Pilihan Favorit": foto persegi 1:1, nama maks 2 baris,
 * harga merah-oranye, dan tombol "+" bulat merah di pojok kanan bawah.
 */
export function FavoriteMenuCard({ menu, onAdd, onOpenTenant }) {
  return (
    <div className="w-[172px] sm:w-auto shrink-0 bg-surface rounded-card border border-subtle shadow-card p-3 flex flex-col justify-between gap-3">
      <div
        onClick={() => onOpenTenant?.(menu.tenantId)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenTenant?.(menu.tenantId);
          }
        }}
        className="cursor-pointer space-y-2.5"
      >
        <MenuImageSlot
          imageUrl={menu.imageUrl}
          alt={menu.name}
          tenantId={menu.tenantId}
          ratio="square"
          className="w-full"
          iconSize="w-9 h-9"
        />
        <div>
          <h3 className="text-sm font-bold text-ink leading-snug line-clamp-2 min-h-[2.5rem]">
            {menu.name}
          </h3>
          <p className="text-xs text-ink-muted truncate mt-0.5">
            {menu.tenantName}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <span className="text-sm font-extrabold text-primary-hover">
          {formatRupiah(menu.price)}
        </span>
        <button
          type="button"
          disabled={!menu.isAvailable}
          onClick={() => onAdd?.(menu)}
          aria-label={`Tambah ${menu.name} ke keranjang`}
          className="min-h-[44px] min-w-[44px] rounded-full bg-primary-hover hover:bg-[#b52318] text-white flex items-center justify-center transition-transform active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Plus className="w-5 h-5" strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}
