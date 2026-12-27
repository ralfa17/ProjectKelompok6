import React, { useEffect, useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Info, Minus, Plus, Search, Star } from 'lucide-react';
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

/**
 * Halaman Tenant: Mie Ayam Mas Budi (`/tenant/mi-ayam`)
 * ---------------------------------------------------
 * FITUR OPSI MENU:
 * 1. Pilihan tingkat kepedasan (Tidak Pedas, Sedikit, Sedang, Pedas).
 * 2. Tambahan pedas berbayar (0–5 porsi cabai rawit) khusus level Pedas.
 * 3. Catatan untuk penjual (maks. 100 karakter, di-trim).
 * 4. Porsi pesanan (1–20 porsi).
 *
 * CATATAN INTEGRASI & ARSITEKTUR:
 * - Batasan Quick Add:
 *   Tombol "+" pada `HomePage.jsx` dan `MenuPage.jsx` saat ini melakukan
 *   quick add langsung ke `CartContext.addItem()` tanpa membuka BottomSheet opsi.
 *   Oleh karena itu, penyesuaian level pedas dan catatan hanya berlaku ketika
 *   user masuk ke halaman tenant ini (`/tenant/mi-ayam`).
 * - Saran untuk Pemegang App Shell:
 *   Agar user tidak melewatkan level pedas dari halaman luar, tombol quick add
 *   di `MenuPage`/`HomePage` sebaiknya diarahkan untuk membuka opsi atau dialihkan
 *   ke `/tenant/:tenantId` jika menu memiliki opsi berbayar atau grup 'Level Pedas'.
 * - Alasan Biaya Tambahan Pedas Dikirim via `selectedOptions`:
 *   `CartContext.addItem()` secara otomatis menghitung `unitPrice` dari
 *   `item.price + sum(selectedOptions[].extraPrice)`. Jika biaya tambahan pedas
 *   dimasukkan ke `price`, maka harga akan terhitung ganda. Oleh sebab itu,
 *   biaya tambahan dikirim sebagai satu entri `selectedOptions` dengan
 *   `group: 'Tambahan Pedas'` dan `extraPrice = extraSpicyQty * SPICY_EXTRA_PRICE_PER_PORTION`.
 */

const TENANT_ID = 'mi-ayam';
const SPICY_LEVEL_GROUP = 'Level Pedas';
const SPICY_EXTRA_GROUP = 'Tambahan Pedas';
const SPICY_LEVELS = ['Tidak Pedas', 'Sedikit', 'Sedang', 'Pedas'];
const DEFAULT_SPICY_LEVEL = 'Tidak Pedas';
const SPICY_EXTRA_PRICE_PER_PORTION = 1000;
const MAX_SPICY_EXTRA_PORTIONS = 5;
const MIN_QTY = 1;
const MAX_QTY = 20;
const NOTES_MAX_LENGTH = 100;

function OptionChip({ selected, onClick, children, ariaLabel, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={ariaLabel}
      className={`min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-chip text-xs font-bold border transition-colors active:scale-[0.97] ${
        selected
          ? 'bg-primary-soft border-primary/40 text-primary-hover'
          : 'bg-surface border-subtle text-ink hover:bg-canvas'
      } ${className}`}
    >
      {children}
    </button>
  );
}

function SpicyExtraPicker({ value, onChange }) {
  const extraOptions = Array.from(
    { length: MAX_SPICY_EXTRA_PORTIONS + 1 },
    (_, index) => index
  );
  const extraCost = value * SPICY_EXTRA_PRICE_PER_PORTION;

  return (
    <div className="space-y-3 rounded-chip border border-primary/40 bg-primary-soft p-3.5">
      <div>
        <p className="text-sm font-bold text-ink">Tambahan Pedas</p>
        <p className="text-xs text-ink">
          {formatRupiah(SPICY_EXTRA_PRICE_PER_PORTION)} per porsi cabai rawit
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Jumlah tambahan pedas"
      >
        {extraOptions.map((amount) => (
          <OptionChip
            key={amount}
            selected={value === amount}
            onClick={() => onChange(amount)}
            ariaLabel={
              amount === 0
                ? 'Tanpa tambahan pedas'
                : `${amount} porsi tambahan pedas`
            }
          >
            {amount === 0 ? 'Tanpa' : `+${amount}`}
          </OptionChip>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-subtle pt-2.5">
        <span className="text-xs font-semibold text-ink">
          Biaya tambahan pedas
        </span>
        <span
          className="text-sm font-extrabold text-primary-hover"
          aria-live="polite"
        >
          +{formatRupiah(extraCost)}
        </span>
      </div>
    </div>
  );
}

function PortionStepper({ value, onChange }) {
  const labelId = useId();

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p id={labelId} className="text-sm font-bold text-ink">
          Jumlah Porsi
        </p>
        <div
          role="group"
          aria-labelledby={labelId}
          className="flex items-center gap-2"
        >
          <Button
            variant="secondary"
            size="sm"
            disabled={value <= MIN_QTY}
            onClick={() => onChange(Math.max(MIN_QTY, value - 1))}
            aria-label="Kurangi jumlah porsi"
          >
            <Minus className="w-4 h-4" strokeWidth={1.75} />
          </Button>
          <span
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="min-w-[64px] text-center text-sm font-extrabold text-ink"
          >
            {value} porsi
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={value >= MAX_QTY}
            onClick={() => onChange(Math.min(MAX_QTY, value + 1))}
            aria-label="Tambah jumlah porsi"
          >
            <Plus className="w-4 h-4" strokeWidth={1.75} />
          </Button>
        </div>
      </div>
      <p className="text-xs text-ink-muted">
        Minimal {MIN_QTY}, maksimal {MAX_QTY} porsi per pesanan.
      </p>
    </div>
  );
}

export default function MiAyamPage() {
  const navigate = useNavigate();
  const notesCounterId = useId();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [tenant, setTenant] = useState(null);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedMenu, setSelectedMenu] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [spicyLevel, setSpicyLevel] = useState(DEFAULT_SPICY_LEVEL);
  const [extraSpicyQty, setExtraSpicyQty] = useState(0);
  const [notes, setNotes] = useState('');
  const [qty, setQty] = useState(MIN_QTY);

  const openOptionSheet = (menu) => {
    if (!menu.isAvailable || !tenant?.isOpen) return;

    setSelectedOptions({});
    setSpicyLevel(DEFAULT_SPICY_LEVEL);
    setExtraSpicyQty(0);
    setNotes('');
    setQty(MIN_QTY);
    setSelectedMenu(menu);
  };

  const handleSpicyLevelChange = (level) => {
    setSpicyLevel(level);
    if (level !== 'Pedas') setExtraSpicyQty(0);
  };

  const menuOptions = selectedMenu?.options ?? [];
  const hasSpicyGroup = menuOptions.some(
    (group) => group.group === SPICY_LEVEL_GROUP
  );
  const otherOptionGroups = menuOptions.filter(
    (group) => group.group !== SPICY_LEVEL_GROUP
  );
  const showSpicyExtra = hasSpicyGroup && spicyLevel === 'Pedas';
  const spicyExtraCost = showSpicyExtra
    ? extraSpicyQty * SPICY_EXTRA_PRICE_PER_PORTION
    : 0;
  const selectedOtherCost = otherOptionGroups.reduce((sum, group) => {
    const choice = selectedOptions[group.group];
    return sum + (choice?.extraPrice || 0);
  }, 0);
  const unitPrice =
    (selectedMenu?.price || 0) + selectedOtherCost + spicyExtraCost;
  const totalPrice = unitPrice * qty;

  const handleConfirmAdd = () => {
    if (!selectedMenu || !selectedMenu.isAvailable || !tenant?.isOpen) return;

    const optionList = [];

    if (hasSpicyGroup) {
      optionList.push({
        group: SPICY_LEVEL_GROUP,
        label: spicyLevel,
        extraPrice: 0,
      });
    }

    otherOptionGroups.forEach((group) => {
      const choice = selectedOptions[group.group];
      if (choice) {
        optionList.push({
          group: group.group,
          label: choice.label,
          extraPrice: choice.extraPrice || 0,
        });
      }
    });

    if (showSpicyExtra && extraSpicyQty > 0) {
      optionList.push({
        group: SPICY_EXTRA_GROUP,
        label: `${extraSpicyQty} porsi cabai rawit`,
        extraPrice: extraSpicyQty * SPICY_EXTRA_PRICE_PER_PORTION,
      });
    }

    addItem({
      menuItemId: selectedMenu.id,
      tenantId: selectedMenu.tenantId,
      tenantName: tenant?.name || selectedMenu.tenantName,
      name: selectedMenu.name,
      price: selectedMenu.price,
      qty,
      selectedOptions: optionList,
      notes: notes.trim(),
    });

    showToast(`${selectedMenu.name} masuk keranjang`);
    setSelectedMenu(null);
  };

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      try {
        const [tenantsData, menuData] = await Promise.all([
          getTenants(),
          getMenu(TENANT_ID),
        ]);
        if (!active) return;
        setTenant(tenantsData.find((t) => t.id === TENANT_ID) || null);
        setMenus(menuData);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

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
              <Star
                className="w-3.5 h-3.5 text-primary fill-primary"
                strokeWidth={1.75}
              />
              {tenant.rating}
            </span>
          </div>
        </div>
      </Card>

      {!tenant.isOpen && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-card border border-subtle bg-surface p-3.5 text-xs text-ink-muted shadow-card"
        >
          <Info
            className="w-4 h-4 shrink-0 mt-0.5 text-primary"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p>
            <strong className="font-bold text-ink">Stan sedang tutup.</strong>{' '}
            Menu belum dapat dipesan sampai stan buka kembali.
          </p>
        </div>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-ink">Daftar Menu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {menus.map((item) => (
            <Card
              key={item.id}
              className="flex items-center justify-between gap-3"
            >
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
                aria-label={
                  !tenant.isOpen
                    ? `${item.name} tidak dapat ditambahkan karena stan sedang tutup`
                    : !item.isAvailable
                    ? `${item.name} sedang habis`
                    : `Tambah ${item.name}`
                }
                className="min-h-[44px] min-w-[44px] rounded-full bg-primary-hover text-white flex items-center justify-center shrink-0 active:scale-[0.96] transition-transform disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Plus className="w-5 h-5" strokeWidth={1.75} />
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
                <p className="text-sm text-ink-muted">
                  {selectedMenu.description}
                </p>
                <p className="text-base font-extrabold text-primary-hover mt-1">
                  {formatRupiah(selectedMenu.price)}
                </p>
              </div>
            </div>

            {hasSpicyGroup && (
              <div className="space-y-2">
                <p className="text-sm font-bold text-ink">
                  Tingkat Kepedasan
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Tingkat kepedasan"
                >
                  {SPICY_LEVELS.map((level) => (
                    <OptionChip
                      key={level}
                      selected={spicyLevel === level}
                      onClick={() => handleSpicyLevelChange(level)}
                    >
                      {level}
                    </OptionChip>
                  ))}
                </div>
              </div>
            )}

            {showSpicyExtra && (
              <SpicyExtraPicker
                value={extraSpicyQty}
                onChange={setExtraSpicyQty}
              />
            )}

            {otherOptionGroups.map((group) => (
              <div key={group.group} className="space-y-2">
                <p className="text-sm font-bold text-ink">{group.group}</p>
                <div className="flex flex-wrap gap-2">
                  {group.choices.map((choice) => {
                    const isSelected =
                      selectedOptions[group.group]?.label === choice.label;

                    return (
                      <OptionChip
                        key={choice.label}
                        selected={isSelected}
                        onClick={() =>
                          setSelectedOptions((prev) => ({
                            ...prev,
                            [group.group]: choice,
                          }))
                        }
                      >
                        {choice.label}
                        {choice.extraPrice > 0 &&
                          ` (+${formatRupiah(choice.extraPrice)})`}
                      </OptionChip>
                    );
                  })}
                </div>
              </div>
            ))}

            <div>
              <Input
                label="Catatan untuk penjual (opsional)"
                placeholder="Contoh: tanpa bawang goreng, sambal dipisah"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={NOTES_MAX_LENGTH}
                aria-describedby={notesCounterId}
              />
              <p
                id={notesCounterId}
                className="mt-1.5 text-right text-xs text-ink-muted"
              >
                {notes.length}/{NOTES_MAX_LENGTH} karakter
              </p>
            </div>

            <PortionStepper value={qty} onChange={setQty} />

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>Harga per porsi</span>
                <span>{formatRupiah(unitPrice)}</span>
              </div>
              <div className="flex items-center justify-between text-sm font-extrabold text-ink">
                <span>Total ({qty} porsi)</span>
                <span className="text-primary-hover">
                  {formatRupiah(totalPrice)}
                </span>
              </div>
            </div>

            <Button fullWidth size="lg" onClick={handleConfirmAdd}>
              <span className="flex flex-col items-center leading-tight">
                <span>Masukkan Keranjang</span>
                <span className="text-sm font-extrabold">
                  {formatRupiah(totalPrice)}
                </span>
              </span>
            </Button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
