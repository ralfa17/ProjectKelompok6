import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Info, Plus, Search, Star } from 'lucide-react';
import {
  Badge,
  BottomSheet,
  Button,
  Card,
  CardSkeleton,
  EmptyState,
  Input,
} from '../../components/ui';
import { MenuImageSlot } from '../../components/shared';
import { getMenu, getTenants } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatRupiah } from '../../utils/format';

/**
 * Kerangka placeholder fungsional untuk halaman tenant.
 * Sudah memakai Design System dan `MenuImageSlot` tanpa emoji.
 */
export function TemplateTenantPage({ tenantId, ownerHint }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [tenant, setTenant] = useState(null);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [notes, setNotes] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const [tenantsData, menuData] = await Promise.all([
          getTenants(),
          getMenu(tenantId),
        ]);
        if (!active) return;
        setTenant(tenantsData.find((t) => t.id === tenantId) || null);
        setMenus(menuData);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [tenantId]);

  const openOptionSheet = (menu) => {
    setSelectedMenu(menu);
    setSelectedOptions({});
    setNotes('');
    setQty(1);
  };

  const handleConfirmAdd = () => {
    if (!selectedMenu) return;
    const optionList = Object.entries(selectedOptions).map(([group, choice]) => ({
      group,
      label: choice.label,
      extraPrice: choice.extraPrice || 0,
    }));

    addItem({
      menuItemId: selectedMenu.id,
      tenantId: selectedMenu.tenantId,
      tenantName: tenant?.name || selectedMenu.tenantName,
      name: selectedMenu.name,
      price: selectedMenu.price,
      qty,
      selectedOptions: optionList,
      notes,
    });
    showToast(`${selectedMenu.name} masuk keranjang`);
    setSelectedMenu(null);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  if (!tenant) {
    return (
      <EmptyState
        icon={Search}
        title="Tenant tidak ditemukan"
        description="Maaf, stan kantin yang kamu cari belum terdaftar."
        actionLabel="Kembali ke Beranda"
        onAction={() => navigate('/')}
      />
    );
  }

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-primary-hover min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
        Kembali
      </button>

      <div className="flex items-start gap-2.5 bg-surface border border-subtle rounded-card p-3.5 text-xs text-ink-muted">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-accent-blue" strokeWidth={1.75} />
        <span>
          <strong className="text-ink">Slot Halaman Tenant ({ownerHint}):</strong>{' '}
          Kerangka placeholder terhubung ke <code>useCart()</code> dan Design System.
          Tim tenant dapat menimpa file ini sesuai <code>/docs/INTEGRATION.md</code>.
        </span>
      </div>

      <Card className="flex items-center gap-4">
        <MenuImageSlot
          imageUrl={tenant.imageUrl}
          alt={tenant.name}
          tenantId={tenant.id}
          ratio="square"
          className="w-16 h-16"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-extrabold text-ink">{tenant.name}</h1>
            <Badge tone={tenant.isOpen ? 'open' : 'closed'}>
              {tenant.isOpen ? 'Buka' : 'Tutup'}
            </Badge>
          </div>
          <p className="text-sm text-ink-muted mt-1">{tenant.description}</p>
          <div className="flex items-center gap-4 mt-2 text-xs font-semibold text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-primary" strokeWidth={1.75} />
              Sekitar {tenant.estimatedMinutes} menit
            </span>
            <span className="inline-flex items-center gap-1 text-ink font-bold">
              <Star className="w-3.5 h-3.5 text-primary fill-primary" strokeWidth={1.75} />
              {tenant.rating}
            </span>
          </div>
        </div>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-ink">Daftar Menu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {menus.map((item) => (
            <Card key={item.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <MenuImageSlot
                  imageUrl={item.imageUrl}
                  alt={item.name}
                  tenantId={item.tenantId}
                  ratio="square"
                  className="w-16 h-16"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-ink truncate">{item.name}</h3>
                    {!item.isAvailable && <Badge tone="closed">Habis</Badge>}
                  </div>
                  <p className="text-xs text-ink-muted line-clamp-2 mt-0.5">
                    {item.description}
                  </p>
                  <p className="text-sm font-extrabold text-primary-hover mt-1">
                    {formatRupiah(item.price)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={!item.isAvailable || !tenant.isOpen}
                onClick={() => openOptionSheet(item)}
                aria-label={`Tambah ${item.name}`}
                className="min-h-[44px] min-w-[44px] rounded-full bg-primary-hover text-white flex items-center justify-center shrink-0 active:scale-[0.96] transition-transform disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Plus className="w-5 h-5" strokeWidth={2.25} />
              </button>
            </Card>
          ))}
        </div>
      </section>

      <BottomSheet
        open={Boolean(selectedMenu)}
        onClose={() => setSelectedMenu(null)}
        title={selectedMenu?.name || 'Detail Menu'}
      >
        {selectedMenu && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <MenuImageSlot
                imageUrl={selectedMenu.imageUrl}
                alt={selectedMenu.name}
                tenantId={selectedMenu.tenantId}
                ratio="square"
                className="w-16 h-16"
              />
              <div>
                <p className="text-sm text-ink-muted">{selectedMenu.description}</p>
                <p className="text-base font-extrabold text-primary-hover mt-1">
                  {formatRupiah(selectedMenu.price)}
                </p>
              </div>
            </div>

            {selectedMenu.options?.map((group) => (
              <div key={group.group} className="space-y-2">
                <p className="text-sm font-bold text-ink">{group.group}</p>
                <div className="flex flex-wrap gap-2">
                  {group.choices.map((choice) => {
                    const isSelected =
                      selectedOptions[group.group]?.label === choice.label;
                    return (
                      <button
                        key={choice.label}
                        type="button"
                        onClick={() =>
                          setSelectedOptions((prev) => ({
                            ...prev,
                            [group.group]: choice,
                          }))
                        }
                        className={`min-h-[44px] px-3.5 py-2 rounded-chip text-xs font-bold border transition-colors ${
                          isSelected
                            ? 'bg-primary-soft border-primary/40 text-primary-hover'
                            : 'bg-surface border-subtle text-ink hover:bg-canvas'
                        }`}
                      >
                        {choice.label}
                        {choice.extraPrice > 0 && ` (+${formatRupiah(choice.extraPrice)})`}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <Input
              label="Catatan untuk penjual (opsional)"
              placeholder="Contoh: tanpa bawang goreng, sambal dipisah"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-bold text-ink">Jumlah</span>
              <div className="flex items-center gap-3">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                >
                  -
                </Button>
                <span className="w-6 text-center font-bold">{qty}</span>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Tambah jumlah"
                >
                  +
                </Button>
              </div>
            </div>

            <Button fullWidth size="lg" onClick={handleConfirmAdd}>
              Masukkan Keranjang
            </Button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
