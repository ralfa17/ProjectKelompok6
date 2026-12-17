import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../utils/format';

/**
 * Floating Cart Bar yang muncul di atas BottomNav ketika keranjang berisi item.
 * Disembunyikan otomatis saat berada di halaman Keranjang, Checkout, atau Login.
 * Prinsip IMK: Visibility of system status & Hukum Fitts (akses cepat ke keranjang).
 */
export function FloatingCartBar() {
  const { itemCount, total, groupedByTenant } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const hiddenPaths = ['/keranjang', '/checkout', '/login'];
  if (itemCount === 0 || hiddenPaths.includes(location.pathname)) {
    return null;
  }

  return (
    <div className="fixed bottom-[70px] md:bottom-6 inset-x-0 z-20 px-4 pointer-events-none">
      <div className="max-w-lg md:max-w-md mx-auto pointer-events-auto">
        <button
          type="button"
          onClick={() => navigate('/keranjang')}
          className="w-full min-h-[54px] bg-brand-orange-dark hover:bg-[#c24116] text-white rounded-2xl px-4 py-3 shadow-float flex items-center justify-between gap-3 transition-transform active:scale-[0.99] animate-pop-in"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">
                {itemCount} item • {groupedByTenant.length} tenant
              </p>
              <p className="text-xs text-white/90">Lihat ringkasan keranjang</p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-extrabold text-base shrink-0">
            <span>{formatRupiah(total)}</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>
      </div>
    </div>
  );
}
