import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  ClipboardList,
  Home,
  ShoppingBag,
  User,
  UtensilsCrossed,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

/**
 * Top Bar KantinKu:
 * - Mobile: logo teks "KantinKu" di kiri, tombol bulat krem Notifikasi & Profil di kanan.
 * - Desktop (max-w-[1100px]): top navbar penuh menggantikan bottom nav.
 */
export function TopBar() {
  const { itemCount } = useCart();
  const { showToast } = useToast();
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

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-bold transition-colors min-h-[44px] ${
      isActive
        ? 'bg-primary-soft text-primary-hover'
        : 'text-ink hover:bg-surface'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-canvas border-b border-subtle">
      <div className="max-w-[1100px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo Teks KantinKu */}
        <Link
          to="/"
          className="text-xl font-extrabold tracking-tight text-ink min-h-[44px] flex items-center"
        >
          Kantin<span className="text-primary">Ku</span>
        </Link>

        {/* Navigasi Desktop */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="w-4 h-4" strokeWidth={1.75} />
            Beranda
          </NavLink>
          <NavLink to="/menu" className={navLinkClass}>
            <UtensilsCrossed className="w-4 h-4" strokeWidth={1.75} />
            Menu
          </NavLink>
          <NavLink to="/pesanan" className={navLinkClass}>
            <ClipboardList className="w-4 h-4" strokeWidth={1.75} />
            Pesanan
          </NavLink>
          <NavLink to="/keranjang" className={navLinkClass}>
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
            Keranjang
            {itemCount > 0 && (
              <span
                className={`px-2 py-0.5 text-xs rounded-full bg-primary-hover text-white ${
                  bounce ? 'animate-cart-bounce' : ''
                }`}
              >
                {itemCount}
              </span>
            )}
          </NavLink>
        </nav>

        {/* Kanan: Notifikasi & Profil (tombol bulat krem sesuai referensi) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              showToast('Pesanan A-14 sedang disiapkan di dapur kantin.', 'info')
            }
            aria-label="Notifikasi pesanan"
            className="w-11 h-11 rounded-full bg-surface border border-subtle shadow-card flex items-center justify-center text-ink hover:border-primary/40 active:scale-[0.96] transition-all relative"
          >
            <Bell className="w-5 h-5" strokeWidth={1.75} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/profil')}
            aria-label="Profil pengguna"
            className="w-11 h-11 rounded-full bg-surface border border-subtle shadow-card flex items-center justify-center text-ink hover:border-primary/40 active:scale-[0.96] transition-all"
          >
            <User className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </header>
  );
}
