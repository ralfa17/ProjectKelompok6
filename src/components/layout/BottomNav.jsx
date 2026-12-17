import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Home,
  ShoppingBag,
  User,
  UtensilsCrossed,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

/**
 * Bottom Navigation Mobile (5 slot):
 * Beranda | Menu | [Keranjang bulat besar di tengah] | Pesanan | Profil
 * Prinsip IMK: Hukum Fitts — tombol keranjang berada di pusat jangkauan jempol.
 */
export function BottomNav() {
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [bounce, setBounce] = useState(false);
  const prevCount = useRef(itemCount);

  useEffect(() => {
    if (itemCount > prevCount.current) {
      setBounce(true);
      const t = setTimeout(() => setBounce(false), 400);
      prevCount.current = itemCount;
      return () => clearTimeout(t);
    }
    prevCount.current = itemCount;
  }, [itemCount]);

  const itemClass = ({ isActive }) =>
    `flex-1 flex flex-col items-center justify-center gap-1 py-2 min-h-[56px] text-[11px] font-bold transition-colors ${
      isActive ? 'text-primary-hover' : 'text-ink-muted hover:text-ink'
    }`;

  return (
    <nav
      aria-label="Navigasi bawah"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-subtle pb-[env(safe-area-inset-bottom)]"
    >
      <div className="flex items-end justify-around max-w-md mx-auto px-2">
        <NavLink to="/" end className={itemClass}>
          <Home className="w-5 h-5" strokeWidth={1.75} />
          <span>Beranda</span>
        </NavLink>

        <NavLink to="/menu" className={itemClass}>
          <UtensilsCrossed className="w-5 h-5" strokeWidth={1.75} />
          <span>Menu</span>
        </NavLink>

        {/* Tombol Keranjang bulat besar menonjol di tengah */}
        <div className="flex-1 flex flex-col items-center justify-end pb-1.5">
          <button
            type="button"
            onClick={() => navigate('/keranjang')}
            aria-label={`Buka keranjang (${itemCount} item)`}
            className={`relative -mt-5 w-14 h-14 rounded-full bg-primary-hover text-white shadow-card flex items-center justify-center border-4 border-canvas active:scale-[0.96] transition-transform ${
              bounce ? 'animate-cart-bounce' : ''
            }`}
          >
            <ShoppingBag className="w-6 h-6" strokeWidth={2} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-accent-blue text-white text-[11px] font-extrabold flex items-center justify-center border-2 border-surface">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </button>
        </div>

        <NavLink to="/pesanan" className={itemClass}>
          <ClipboardList className="w-5 h-5" strokeWidth={1.75} />
          <span>Pesanan</span>
        </NavLink>

        <NavLink to="/profil" className={itemClass}>
          <User className="w-5 h-5" strokeWidth={1.75} />
          <span>Profil</span>
        </NavLink>
      </div>
    </nav>
  );
}
