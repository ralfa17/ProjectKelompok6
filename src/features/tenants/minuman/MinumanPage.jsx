import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Clock,
  Coffee,
  CupSoda,
  LayoutGrid,
  Leaf,
  Minus,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import {
  Badge,
  BottomSheet,
  Button,
  Card,
  CardSkeleton,
  EmptyState,
  Input,
} from '../../../components/ui';
import { MenuImageSlot } from '../../../components/shared';
import { getMenu, getTenants } from '../../../services/api';
import { useCart } from '../../../context/CartContext';
import { useToast } from '../../../context/ToastContext';
import { formatRupiah } from '../../../utils/format';

const TENANT_ID = 'minuman';

// Hukum Hick: filter sub-kategori minuman dibatasi 4 pilihan jelas.
const SUBCATEGORIES = [
  { key: 'semua', label: 'Semua', icon: LayoutGrid },
  { key: 'kopi', label: 'Kopi', icon: Coffee },
  { key: 'teh', label: 'Teh', icon: Leaf },
  { key: 'lainnya', label: 'Lainnya', icon: CupSoda },
];

const SUBCATEGORY_ORDER = ['kopi', 'teh', 'lainnya'];

const SUBCATEGORY_TITLE = {
  kopi: 'Kopi',
  teh: 'Teh',
  lainnya: 'Lainnya',
};

const KNOWN_SUBCATEGORY_BY_ID = {
  'menu-minum-1': 'teh',
  'menu-minum-2': 'kopi',
  'menu-minum-3': 'kopi',
  'menu-minum-4': 'kopi',
  'menu-minum-5': 'lainnya',
  'menu-minum-6': 'lainnya',
  'menu-minum-7': 'teh',
  'menu-minum-8': 'teh',
  'menu-minum-9': 'lainnya',
  'menu-minum-10': 'lainnya',
  'menu-minum-11': 'lainnya',
  'menu-minum-12': 'lainnya',
  'menu-minum-13': 'lainnya',
};

function getDrinkSubcategory(menu) {
  if (KNOWN_SUBCATEGORY_BY_ID[menu.id]) return KNOWN_SUBCATEGORY_BY_ID[menu.id];
  const lower = (menu.name || '').toLowerCase();
  if (lower.includes('kopi') || lower.includes('americano') || lower.includes('cappuccino') || lower.includes('espresso')) {
    return 'kopi';
  }
  if (lower.includes('teh') || lower.includes('tea')) {
    return 'teh';
  }
  return 'lainnya';
}

function isMultiSelectGroup(groupName = '') {
  return groupName.trim().toLowerCase() === 'tambahan';
}

function isTemperatureGroup(groupName = '') {
  return groupName.trim().toLowerCase() === 'suhu';
}

function isIceGroup(groupName = '') {
  return groupName.trim().toLowerCase() === 'es';
}

function buildDefaultOptions(menu) {
  const defaults = {};
  (menu?.options || []).forEach((group) => {
    if (isMultiSelectGroup(group.group)) {
      defaults[group.group] = [];
    } else if (group.choices?.length > 0) {
      defaults[group.group] = group.choices[0];
    }
  });
  return defaults;
}

function isHotSelected(menu, selectedOptions) {
  const suhuGroup = menu?.options?.find((g) => isTemperatureGroup(g.group));
  if (!suhuGroup) return false;
  const chosen = selectedOptions[suhuGroup.group];
  if (!chosen || Array.isArray(chosen)) return false;
  const label = (chosen.label || '').toLowerCase();
  return label.includes('hot') || label.includes('panas');
}

function flattenSelectedOptions(menu, selectedOptions) {
  if (!menu) return [];
  const hot = isHotSelected(menu, selectedOptions);
  const result = [];

  (menu.options || []).forEach((group) => {
    if (hot && isIceGroup(group.group)) return;
    const value = selectedOptions[group.group];
    if (!value) return;

    if (Array.isArray(value)) {
      value.forEach((choice) => {
        result.push({
          group: group.group,
          label: choice.label,
          extraPrice: choice.extraPrice || 0,
        });
      });
    } else {
      result.push({
        group: group.group,
        label: value.label,
        extraPrice: value.extraPrice || 0,
      });
    }
  });

  return result;
}

/**
 * Halaman final tenant Kedai Segar Kampus (/tenant/minuman).
 * Prinsip IMK: Hukum Hick (4 sub-kategori), Hukum Fitts (target >= 44px),
 * Visibility of System Status (badge keranjang & harga live), dan Error Prevention
 * (opsi wajib default, opsi es tersembunyi saat Hot, state habis/tutup/error).
 */
export default function MinumanPage() {
  const navigate = useNavigate();
  const { items: cartItems, addItem } = useCart();
  const { showToast } = useToast();

  const [tenant, setTenant] = useState(null);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [subcategory, setSubcategory] = useState('semua');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedMenu, setSelectedMenu] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [notes, setNotes] = useState('');
  const [qty, setQty] = useState(1);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [tenantsData, menuData] = await Promise.all([
        getTenants(),
        getMenu(TENANT_ID),
      ]);
      setTenant(tenantsData.find((t) => t.id === TENANT_ID) || null);
      setMenus(menuData);
    } catch {
      setError('Gagal memuat daftar minuman. Periksa koneksi lalu coba lagi.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Jumlah gelas per menuItemId yang sudah masuk keranjang (semua variasi opsi).
  const qtyInCartByMenuId = useMemo(() => {
    const map = {};
    cartItems.forEach((item) => {
      if (item.tenantId !== TENANT_ID) return;
      map[item.menuItemId] = (map[item.menuItemId] || 0) + item.qty;
    });
    return map;
  }, [cartItems]);

  const filteredMenus = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menus.filter((menu) => {
      const matchSub =
        subcategory === 'semua' || getDrinkSubcategory(menu) === subcategory;
      const matchQuery =
        !q ||
        menu.name.toLowerCase().includes(q) ||
        (menu.description || '').toLowerCase().includes(q);
      return matchSub && matchQuery;
    });
  }, [menus, subcategory, searchQuery]);

  // Saat "Semua" aktif dan tanpa kata kunci, kelompokkan per jenis agar mudah dipindai.
  const groupedMenus = useMemo(() => {
    if (subcategory !== 'semua' || searchQuery.trim()) return null;
    return SUBCATEGORY_ORDER.map((key) => ({
      key,
      title: SUBCATEGORY_TITLE[key],
      items: filteredMenus.filter((m) => getDrinkSubcategory(m) === key),
    })).filter((section) => section.items.length > 0);
  }, [filteredMenus, subcategory, searchQuery]);

  const openOptionSheet = (menu) => {
    if (!menu.isAvailable || !tenant?.isOpen) return;
    setSelectedMenu(menu);
    setSelectedOptions(buildDefaultOptions(menu));
    setNotes('');
    setQty(1);
  };

  const handleSelectSingle = (groupName, choice) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [groupName]: choice,
    }));
  };

  const handleToggleMulti = (groupName, choice) => {
    setSelectedOptions((prev) => {
      const current = Array.isArray(prev[groupName]) ? prev[groupName] : [];
      const exists = current.some((c) => c.label === choice.label);
      return {
        ...prev,
        [groupName]: exists
          ? current.filter((c) => c.label !== choice.label)
          : [...current, choice],
      };
    });
  };

  const isHot = useMemo(
    () => isHotSelected(selectedMenu, selectedOptions),
    [selectedMenu, selectedOptions]
  );

  const flattenedOptions = useMemo(
    () => flattenSelectedOptions(selectedMenu, selectedOptions),
    [selectedMenu, selectedOptions]
  );

  const extraPricePerCup = useMemo(
    () => flattenedOptions.reduce((sum, opt) => sum + (opt.extraPrice || 0), 0),
    [flattenedOptions]
  );

  const unitPrice = (selectedMenu?.price || 0) + extraPricePerCup;
  const lineTotal = unitPrice * qty;

  const handleConfirmAdd = () => {
    if (!selectedMenu || !selectedMenu.isAvailable || !tenant?.isOpen) return;

    addItem({
      menuItemId: selectedMenu.id,
      tenantId: selectedMenu.tenantId,
      tenantName: tenant?.name || selectedMenu.tenantName,
      name: selectedMenu.name,
      price: selectedMenu.price,
      qty,
      selectedOptions: flattenedOptions,
      notes: notes.trim(),
    });

    showToast(
      qty > 1
        ? `${qty} ${selectedMenu.name} masuk keranjang`
        : `${selectedMenu.name} masuk keranjang`
    );
    setSelectedMenu(null);
  };

  const renderDrinkCard = (item) => {
    const qtyInCart = qtyInCartByMenuId[item.id] || 0;
    const canOrder = item.isAvailable && tenant?.isOpen;

    return (
      <Card
        key={item.id}
        className={`flex items-stretch justify-between gap-3 transition-colors ${
          canOrder ? 'hover:border-primary/35' : 'opacity-80'
        }`}
      >
        <button
          type="button"
          disabled={!canOrder}
          onClick={() => openOptionSheet(item)}
          className="flex items-start gap-3 min-w-0 flex-1 text-left cursor-pointer disabled:cursor-not-allowed rounded-chip"
        >
          <MenuImageSlot
            imageUrl={item.imageUrl}
            alt={item.name}
            tenantId={item.tenantId}
            ratio="square"
            className="w-20 h-20"
            iconSize="w-8 h-8"
          />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-bold text-ink leading-snug">{item.name}</h3>
              {!item.isAvailable && <Badge tone="closed">Habis</Badge>}
              {item.isAvailable && item.isFavorite && (
                <Badge tone="primary">Favorit</Badge>
              )}
            </div>

            <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed">
              {item.description}
            </p>

            <div className="flex items-center gap-2 flex-wrap pt-0.5">
              <span className="text-sm font-extrabold text-primary-hover">
                {formatRupiah(item.price)}
              </span>

              {qtyInCart > 0 && (
                <Badge tone="blue">
                  <ShoppingBag className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                  {qtyInCart} di keranjang
                </Badge>
              )}
            </div>
          </div>
        </button>

        <div className="flex items-end shrink-0">
          <button
            type="button"
            disabled={!canOrder}
            onClick={() => openOptionSheet(item)}
            aria-label={
              canOrder
                ? `Atur dan tambah ${item.name}`
                : `${item.name} tidak tersedia`
            }
            className="min-h-[44px] min-w-[44px] rounded-full bg-primary-hover hover:bg-[#b52318] text-white flex items-center justify-center cursor-pointer active:scale-[0.96] transition-transform disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            <Plus className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>
      </Card>
    );
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <CardSkeleton />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Daftar minuman belum bisa dimuat"
        description={error}
        actionLabel="Coba Lagi"
        onAction={loadData}
      />
    );
  }

  if (!tenant) {
    return (
      <EmptyState
        icon={Search}
        title="Kedai minuman tidak ditemukan"
        description="Data stan minuman belum terdaftar di sistem kantin."
        actionLabel="Kembali ke Beranda"
        onAction={() => navigate('/')}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-primary-hover min-h-[44px] cursor-pointer rounded-chip pr-2"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          Kembali
        </button>

        <button
          type="button"
          onClick={loadData}
          aria-label="Muat ulang daftar minuman"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-muted hover:text-ink min-h-[44px] px-3 rounded-full bg-surface border border-subtle cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          Muat Ulang
        </button>
      </div>

      {/* Ringkasan Tenant */}
      <Card className="flex items-center gap-4">
        <MenuImageSlot
          imageUrl={tenant.imageUrl}
          alt={tenant.name}
          tenantId={tenant.id}
          ratio="square"
          className="w-16 h-16 sm:w-20 sm:h-20"
          iconSize="w-8 h-8"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-extrabold text-ink">
              {tenant.name}
            </h1>
            <Badge tone={tenant.isOpen ? 'open' : 'closed'}>
              {tenant.isOpen ? 'Buka' : 'Tutup'}
            </Badge>
          </div>
          <p className="text-sm text-ink-muted mt-1">{tenant.description}</p>
          <div className="flex items-center gap-4 mt-2 text-xs font-semibold text-ink-muted flex-wrap">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
              Sekitar {tenant.estimatedMinutes} menit
            </span>
            <span className="inline-flex items-center gap-1 text-ink font-bold">
              <Star className="w-3.5 h-3.5 text-primary fill-primary" strokeWidth={1.75} aria-hidden="true" />
              {tenant.rating}
            </span>
          </div>
        </div>
      </Card>

      {!tenant.isOpen && (
        <div
          role="status"
          className="flex items-start gap-2.5 bg-surface border border-subtle rounded-card p-3.5 text-sm text-ink"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-primary-hover" strokeWidth={1.75} aria-hidden="true" />
          <p>
            <strong>Kedai sedang tutup.</strong> Kamu tetap bisa melihat menu, namun pemesanan baru dinonaktifkan sementara.
          </p>
        </div>
      )}

      {/* Pencarian & Filter Sub-kategori */}
      <section className="space-y-3" aria-label="Pencarian dan filter minuman">
        <Input
          aria-label="Cari minuman"
          placeholder="Cari es teh, kopi susu, matcha, atau jus..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />}
          rightElement={
            searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-canvas text-ink-muted cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )
          }
        />

        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="group"
          aria-label="Filter jenis minuman"
        >
          {SUBCATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = subcategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSubcategory(cat.key)}
                className={`min-h-[44px] px-4 rounded-chip text-sm font-bold whitespace-nowrap inline-flex items-center gap-2 transition-colors active:scale-[0.96] shrink-0 border cursor-pointer ${
                  isActive
                    ? 'bg-primary-soft text-primary-hover border-primary/35'
                    : 'bg-surface text-ink border-subtle hover:border-primary/30'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daftar Menu */}
      {menus.length === 0 ? (
        <EmptyState
          icon={Coffee}
          title="Belum ada menu minuman"
          description="Menu dari Kedai Segar Kampus belum tersedia saat ini."
        />
      ) : filteredMenus.length === 0 ? (
        <EmptyState
          icon={Search}
          title="Minuman tidak ditemukan"
          description="Coba kata kunci lain atau pilih filter Semua."
          actionLabel="Reset Filter"
          onAction={() => {
            setSearchQuery('');
            setSubcategory('semua');
          }}
        />
      ) : groupedMenus ? (
        <div className="space-y-6">
          {groupedMenus.map((section) => (
            <section key={section.key} className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-ink">{section.title}</h2>
                <span className="text-xs font-semibold text-ink-muted">
                  {section.items.length} menu
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {section.items.map(renderDrinkCard)}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-ink">
              {subcategory === 'semua'
                ? 'Hasil Pencarian'
                : SUBCATEGORY_TITLE[subcategory]}
            </h2>
            <span className="text-xs font-semibold text-ink-muted">
              {filteredMenus.length} menu
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredMenus.map(renderDrinkCard)}
          </div>
        </section>
      )}

      {/* Panel Kustomisasi Minuman */}
      <BottomSheet
        open={Boolean(selectedMenu)}
        onClose={() => setSelectedMenu(null)}
        title={selectedMenu?.name || 'Detail Minuman'}
      >
        {selectedMenu && (
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <MenuImageSlot
                imageUrl={selectedMenu.imageUrl}
                alt={selectedMenu.name}
                tenantId={selectedMenu.tenantId}
                ratio="square"
                className="w-16 h-16"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-ink-muted leading-relaxed">
                  {selectedMenu.description}
                </p>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className="text-base font-extrabold text-primary-hover">
                    {formatRupiah(unitPrice)}
                  </span>
                  {extraPricePerCup > 0 && (
                    <span className="text-xs text-ink-muted line-through">
                      {formatRupiah(selectedMenu.price)}
                    </span>
                  )}
                  <span className="text-xs text-ink-muted">per gelas</span>
                </div>
              </div>
            </div>

            {selectedMenu.options?.map((group) => {
              const multi = isMultiSelectGroup(group.group);
              const iceGroup = isIceGroup(group.group);

              // Error prevention: opsi es disembunyikan ketika minuman panas dipilih.
              if (iceGroup && isHot) {
                return (
                  <p
                    key={group.group}
                    className="text-xs text-ink-muted bg-canvas border border-subtle rounded-chip px-3 py-2"
                  >
                    Opsi es disembunyikan karena kamu memilih penyajian panas.
                  </p>
                );
              }

              return (
                <div key={group.group} className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-ink">{group.group}</p>
                    <span className="text-xs text-ink-muted">
                      {multi ? 'Boleh pilih lebih dari 1' : 'Pilih 1'}
                    </span>
                  </div>

                  <div
                    className="flex flex-wrap gap-2"
                    role={multi ? 'group' : 'radiogroup'}
                    aria-label={group.group}
                  >
                    {group.choices.map((choice) => {
                      const currentVal = selectedOptions[group.group];
                      const isSelected = multi
                        ? Array.isArray(currentVal) &&
                          currentVal.some((c) => c.label === choice.label)
                        : currentVal?.label === choice.label;

                      return (
                        <button
                          key={choice.label}
                          type="button"
                          role={multi ? undefined : 'radio'}
                          aria-checked={multi ? undefined : isSelected}
                          aria-pressed={multi ? isSelected : undefined}
                          onClick={() =>
                            multi
                              ? handleToggleMulti(group.group, choice)
                              : handleSelectSingle(group.group, choice)
                          }
                          className={`min-h-[44px] px-3.5 py-2 rounded-chip text-xs font-bold border inline-flex items-center gap-1.5 transition-colors cursor-pointer active:scale-[0.97] ${
                            isSelected
                              ? 'bg-primary-soft border-primary/45 text-primary-hover'
                              : 'bg-surface border-subtle text-ink hover:bg-canvas'
                          }`}
                        >
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                          )}
                          <span>{choice.label}</span>
                          {choice.extraPrice > 0 && (
                            <span>(+{formatRupiah(choice.extraPrice)})</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Input catatan bebas */}
            <Input
              label="Catatan untuk penjual (opsional)"
              placeholder="Contoh: pisahkan es, kurangi gula"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            {/* Jumlah & Ringkasan */}
            <div className="flex items-center justify-between pt-2 border-t border-subtle">
              <span className="text-sm font-bold text-ink">Jumlah gelas</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={qty <= 1}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="min-h-[44px] min-w-[44px] rounded-full border border-subtle bg-canvas flex items-center justify-center cursor-pointer hover:border-primary/40 active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Minus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>
                <span className="w-8 text-center text-sm font-extrabold text-ink">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Tambah jumlah"
                  className="min-h-[44px] min-w-[44px] rounded-full bg-primary-hover text-white flex items-center justify-center cursor-pointer active:scale-[0.96]"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                </button>
              </div>
            </div>

            {flattenedOptions.length > 0 && (
              <p className="text-xs text-ink-muted bg-canvas border border-subtle rounded-chip px-3 py-2">
                <strong className="text-ink">Pilihan: </strong>
                {flattenedOptions.map((o) => o.label).join(', ')}
              </p>
            )}

            <Button fullWidth size="lg" onClick={handleConfirmAdd}>
              Masukkan Keranjang ({formatRupiah(lineTotal)})
            </Button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
