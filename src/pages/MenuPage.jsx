import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UtensilsCrossed, X } from 'lucide-react';
import { CardSkeleton, EmptyState, Input } from '../components/ui';
import { FavoriteMenuCard } from '../components/shared';
import { getMenu } from '../services/api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const CATEGORIES = ['Semua', 'Mie Ayam', 'Ayam Geprek', 'Minuman'];

/**
 * Halaman Menu lengkap (/menu) untuk tab "Menu" di BottomNav & link "Lihat Semua".
 */
export default function MenuPage() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await getMenu();
        if (active) setMenus(res);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menus.filter((m) => {
      const matchCat = category === 'Semua' || m.category === category;
      const matchQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.tenantName.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [menus, category, query]);

  const handleAdd = (menu) => {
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

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">Semua Menu Kantin</h1>
        <p className="text-sm text-ink-muted">
          Pilih langsung atau ketuk kartu untuk melihat opsi tambahan di stan.
        </p>
      </div>

      <Input
        aria-label="Cari menu"
        placeholder="Cari nama menu atau stan..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        leftIcon={<Search className="w-4 h-4" strokeWidth={1.75} />}
        rightElement={
          query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full text-ink-muted"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
          )
        }
      />

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`min-h-[44px] px-4 rounded-chip text-sm font-bold whitespace-nowrap border transition-colors ${
              category === cat
                ? 'bg-primary-soft text-primary-hover border-primary/30'
                : 'bg-surface text-ink border-subtle'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={UtensilsCrossed}
          title="Menu tidak ditemukan"
          description="Coba kata kunci atau kategori lain."
          actionLabel="Reset Filter"
          onAction={() => {
            setQuery('');
            setCategory('Semua');
          }}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {filtered.map((menu) => (
            <FavoriteMenuCard
              key={menu.id}
              menu={menu}
              onAdd={handleAdd}
              onOpenTenant={(tid) => navigate(`/tenant/${tid}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
