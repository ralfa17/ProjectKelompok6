import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, ClipboardList, Home, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

/**
 * Header atas aplikasi.
 * - Mobile: menampilkan logo KantinKu, badge status jam buka kantin, dan shortcut profil.
 * - Desktop: menampilkan navigasi horizontal agar pengguna desktop tidak perlu melihat bottom nav.
 */
export function Header() {
  const { itemCount } = useCart();
  const { user } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors min-h-[44px] ${
      isActive
        ? 'bg-brand-orange/15 text-brand-orange-dark'
        : 'text-brand-text hover:bg-black/5'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-brand-cream/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Logo KantinKu */}
        <Link
          to="/"
          className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight text-brand-text min-h-[44px]"
        >
          <span
            className="w-9 h-9 rounded-xl bg-brand-orange text-white flex items-center justify-center text-lg shadow-sm"
            aria-hidden="true"
          >
            🍱
          </span>
          <span>
            Kantin<span className="text-brand-orange-dark">Ku</span>
          </span>
        </Link>

        {/* Navigasi Desktop */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="w-4 h-4" />
            Beranda
          </NavLink>
          <NavLink to="/pesanan" className={navLinkClass}>
            <ClipboardList className="w-4 h-4" />
            Pesanan
          </NavLink>
          <NavLink to="/keranjang" className={navLinkClass}>
            <ShoppingBag className="w-4 h-4" />
            Keranjang
            {itemCount > 0 && (
              <span className="ml-0.5 px-2 py-0.5 text-xs rounded-full bg-brand-orange-dark text-white">
                {itemCount}
              </span>
            )}
          </NavLink>
          <NavLink to="/profil" className={navLinkClass}>
            <User className="w-4 h-4" />
            {user ? user.name.split(' ')[0] : 'Masuk'}
          </NavLink>
        </nav>

        {/* Badge Status Kantin (Mobile & Desktop kanan) */}
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="hidden sm:inline">Kantin Buka •</span> 07:00–17:00
          </div>
        </div>
      </div>
    </header>
  );
}
