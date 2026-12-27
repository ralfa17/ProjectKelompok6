import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CupSoda,
  Drumstick,
  LayoutGrid,
  MapPin,
  Search,
  Soup,
  TicketPercent,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { Card, CardSkeleton, EmptyState, Input } from '../components/ui';
import { FavoriteMenuCard, MenuImageSlot, TenantCard } from '../components/shared';
import { CAMPUS_LOCATIONS } from '../data/mockData';
import { getMenu, getTenants } from '../services/api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const HERO_SLIDES = [
  {
    headline: 'LAPAR DI JAM KULIAH? PESAN DULU.',
    subtext: 'Ambil pas jam istirahat tanpa antre di depan stan.',
    ctaLabel: 'Pesan Sekarang',
    target: '/menu',
    tenantId: 'mi-ayam',
  },
  {
    headline: 'GEPREK KEJU HANGAT SIAP DIAMBIL.',
    subtext: 'Pilih level sambalmu dari kelas, tinggal ambil saat jadi.',
    ctaLabel: 'Lihat Menu Geprek',
    target: '/tenant/ayam-geprek',
    tenantId: 'ayam-geprek',
  },
  {
    headline: 'BUTUH KOPI BIAR FOKUS KULIAH?',
    subtext: 'Es kopi susu gula aren & es teh manis mulai Rp4.000.',
    ctaLabel: 'Pesan Minuman',
    target: '/tenant/minuman',
    tenantId: 'minuman',
    imageUrl: '/images/Minuman/kedaikopi.png',
  },
];

// Hukum Hick: kategori utama dibatasi 4 pilihan jelas
const CATEGORIES = [
  { key: 'Semua', label: 'Semua', icon: LayoutGrid },
  { key: 'Mie Ayam', label: 'Mie Ayam', icon: Soup },
  { key: 'Ayam Geprek', label: 'Ayam Geprek', icon: Drumstick },
  { key: 'Minuman', label: 'Minuman', icon: CupSoda },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [tenants, setTenants] = useState([]);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  // State bar lokasi & cari
  const [mode, setMode] = useState('Ambil di');
  const [location, setLocation] = useState(CAMPUS_LOCATIONS[0]);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // State carousel & kategori
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [promoClaimed, setPromoClaimed] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadData() {
      setLoading(true);
      try {
        const [tenantsRes, menusRes] = await Promise.all([
          getTenants(),
          getMenu(),
        ]);
        if (!active) return;
        setTenants(tenantsRes);
        setMenus(menusRes);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, []);

  const filteredTenants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tenants.filter((t) => {
      const matchCategory =
        activeCategory === 'Semua' || t.category === activeCategory;
      const matchQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [tenants, activeCategory, searchQuery]);

  const favoriteMenus = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menus.filter((m) => {
      const matchCat =
        activeCategory === 'Semua' || m.category === activeCategory;
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.tenantName.toLowerCase().includes(q);
      return m.isFavorite && matchCat && matchQuery;
    });
  }, [menus, activeCategory, searchQuery]);

  const handleQuickAdd = (menu) => {
    addItem({
      menuItemId: menu.id,
      tenantId: menu.tenantId,
      tenantName: menu.tenantName,
      name: menu.name,
      price: menu.price,
      qty: 1,
    });
    showToast(`${menu.name} ditambahkan ke keranjang`);
  };

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="space-y-6">
      {/* 2. Bar Lokasi: "Ambil di" / "Antar ke" + dropdown lokasi kampus + ikon cari */}
      <section className="space-y-3" aria-label="Lokasi dan pencarian">
        <div className="flex items-center justify-between gap-2 bg-surface rounded-card border border-subtle shadow-card px-3 py-2">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-full bg-primary-soft text-primary-hover flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" strokeWidth={1.75} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setMode((m) => (m === 'Ambil di' ? 'Antar ke' : 'Ambil di'))
                  }
                  className="text-xs font-extrabold text-primary-hover hover:underline"
                >
                  {mode}
                </button>
                <span className="text-[11px] text-ink-muted">• ketuk untuk ubah</span>
              </div>

              <select
                aria-label="Pilih lokasi kantin kampus"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent text-sm font-bold text-ink pr-2 py-0.5 focus:outline-none cursor-pointer truncate"
              >
                {CAMPUS_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowSearch((s) => !s)}
            aria-label="Cari menu atau stan"
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors shrink-0 ${
              showSearch
                ? 'bg-primary-soft text-primary-hover'
                : 'bg-canvas text-ink hover:bg-subtle/60'
            }`}
          >
            <Search className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {showSearch && (
          <Input
            autoFocus
            aria-label="Cari menu atau stan kantin"
            placeholder="Cari Mie Ayam, geprek keju, atau es teh..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4" strokeWidth={1.75} />}
            rightElement={
              searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus kata kunci"
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full hover:bg-canvas text-ink-muted"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              )
            }
          />
        )}
      </section>

      {/* 3. Hero Banner Biru (#1F4FA3) */}
      <section aria-label="Sorotan KantinKu">
        <div className="bg-accent-blue text-white rounded-card p-5 sm:p-7 shadow-card overflow-visible relative">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0 space-y-2.5">
              <h1 className="text-xl sm:text-3xl font-extrabold uppercase tracking-tight leading-[1.1]">
                {currentSlide.headline}
              </h1>
              <p className="text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
                {currentSlide.subtext}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate(currentSlide.target)}
                  className="min-h-[44px] px-5 rounded-full bg-white text-accent-blue text-sm font-extrabold hover:bg-white/90 active:scale-[0.96] transition-all"
                >
                  {currentSlide.ctaLabel}
                </button>
              </div>
            </div>

            {/* Slot foto menu di kanan yang sedikit keluar bingkai */}
            <div className="shrink-0 -mr-2 sm:mr-0 -my-2">
              <MenuImageSlot
                imageUrl={currentSlide.imageUrl}
                tenantId={currentSlide.tenantId}
                alt={currentSlide.ctaLabel || 'Menu unggulan'}
                ratio="square"
                className="w-24 h-24 sm:w-36 sm:h-36 shadow-card border-2 border-white/25"
                iconSize="w-10 h-10 sm:w-12 sm:h-12"
              />
            </div>
          </div>

          {/* Indikator carousel titik-titik */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.headline}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-6 bg-white' : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Chip Kategori Horizontal */}
      <section aria-label="Kategori menu">
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`min-h-[44px] px-4 rounded-chip text-sm font-bold whitespace-nowrap inline-flex items-center gap-2 transition-all active:scale-[0.96] shrink-0 border ${
                  isActive
                    ? 'bg-primary-soft text-primary-hover border-primary/30'
                    : 'bg-surface text-ink border-subtle hover:border-primary/30'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.75} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Pilihan Favorit + Lihat Semua */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-ink">Pilihan Favorit</h2>
          <Link
            to="/menu"
            className="text-sm font-bold text-primary-hover hover:underline min-h-[44px] inline-flex items-center"
          >
            Lihat Semua
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : favoriteMenus.length === 0 ? (
          <EmptyState
            icon={UtensilsCrossed}
            title="Belum ada menu favorit di kategori ini"
            description="Pilih kategori Semua untuk melihat seluruh menu andalan kantin."
          />
        ) : (
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible">
            {favoriteMenus.map((menu) => (
              <FavoriteMenuCard
                key={menu.id}
                menu={menu}
                onAdd={handleQuickAdd}
                onOpenTenant={(tid) => navigate(`/tenant/${tid}`)}
              />
            ))}
          </div>
        )}
      </section>

      {/* 6. Kartu Tenant */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-ink">Stan Kantin</h2>
          <span className="text-xs font-semibold text-ink-muted">
            {filteredTenants.length} stan tersedia
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : filteredTenants.length === 0 ? (
          <EmptyState
            icon={Search}
            title="Stan tidak ditemukan"
            description="Coba kata kunci lain atau pilih kategori Semua."
            actionLabel="Reset Filter"
            onAction={() => {
              setSearchQuery('');
              setActiveCategory('Semua');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTenants.map((tenant) => (
              <TenantCard
                key={tenant.id}
                tenant={tenant}
                onClick={() => navigate(`/tenant/${tenant.id}`)}
              />
            ))}
          </div>
        )}
      </section>

      {/* 7. Kartu Promo Kecil (pengganti Rewards) */}
      <section aria-label="Promo kantin">
        <Card className="flex items-center justify-between gap-4 bg-surface">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-full bg-primary-soft text-primary-hover flex items-center justify-center shrink-0">
              <TicketPercent className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-ink">
                Gratis es teh untuk pesanan pertama
              </p>
              <p className="text-xs text-ink-muted">
                Berlaku untuk pembelian minimal Rp15.000 hari ini.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={promoClaimed}
            onClick={() => {
              setPromoClaimed(true);
              showToast('Promo Es Teh Gratis berhasil diklaim!');
            }}
            className="min-h-[44px] px-4 rounded-full border border-subtle bg-canvas text-ink text-xs font-bold hover:border-primary/40 active:scale-[0.96] transition-all shrink-0 disabled:opacity-60"
          >
            {promoClaimed ? 'Diklaim' : 'Klaim'}
          </button>
        </Card>
      </section>
    </div>
  );
}
