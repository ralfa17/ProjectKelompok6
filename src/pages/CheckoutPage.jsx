import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Clock,
  CreditCard,
  MapPin,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { Button, Card, EmptyState, Input } from '../components/ui';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { createOrder } from '../services/api';
import { formatRupiah } from '../utils/format';

const CAMPUS_BUILDINGS = [
  'Gedung A (Rektorat)',
  'Gedung B (Fakultas Teknik)',
  'Gedung C (Ruang Kuliah)',
  'Perpustakaan Pusat',
  'Lab Komputer Terpadu',
];

const PICKUP_SCHEDULES = [
  'Sekarang (secepatnya)',
  'Istirahat Siang (12:00 WIB)',
  'Sesi Sore (15:00 WIB)',
];

const PAYMENT_METHODS = [
  { id: 'QRIS', label: 'QRIS Kampus', desc: 'Scan QR instan (simulasi)' },
  { id: 'Tunai di Kasir', label: 'Tunai di Kasir', desc: 'Bayar saat ambil' },
  { id: 'E-Wallet Kampus', label: 'Saldo KantinKu', desc: 'Potong saldo simulasi' },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [deliveryMethod, setDeliveryMethod] = useState('pickup');
  const [selectedBuilding, setSelectedBuilding] = useState(CAMPUS_BUILDINGS[0]);
  const [roomDetail, setRoomDetail] = useState('');
  const [pickupSchedule, setPickupSchedule] = useState(PICKUP_SCHEDULES[0]);
  const [paymentMethod, setPaymentMethod] = useState('QRIS');
  const [roomError, setRoomError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Belum ada pesanan untuk di-checkout"
        description="Pilih dulu menu favoritmu dari beranda kantin."
        actionLabel="Kembali ke Beranda"
        onAction={() => navigate('/')}
      />
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (deliveryMethod === 'campus_delivery' && !roomDetail.trim()) {
      setRoomError('Mohon isi nomor ruangan atau titik temu pengantaran.');
      return;
    }
    setRoomError('');

    setSubmitting(true);
    try {
      const locationText =
        deliveryMethod === 'pickup'
          ? 'Kantin Gedung A, UM Cirebon'
          : `${selectedBuilding} — ${roomDetail.trim()}`;

      const order = await createOrder({
        userId: user?.id || 'guest',
        items,
        totalPrice: total,
        deliveryMethod,
        deliveryLocation: locationText,
        pickupSchedule,
        paymentMethod,
      });

      clearCart();
      showToast(`Pesanan ${order.queueNumber} berhasil dibuat!`);
      navigate('/pesanan');
    } catch (err) {
      showToast(err.message || 'Gagal membuat pesanan', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-primary-hover min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
        Kembali ke Keranjang
      </button>

      <h1 className="text-2xl font-extrabold text-ink">Checkout</h1>

      <Card className="space-y-3">
        <h2 className="font-bold text-ink flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" strokeWidth={1.75} />
          Cara Pengambilan
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setDeliveryMethod('pickup')}
            className={`min-h-[56px] p-3.5 rounded-chip border text-left flex items-center gap-3 transition-all ${
              deliveryMethod === 'pickup'
                ? 'border-primary bg-primary-soft'
                : 'border-subtle bg-surface hover:bg-canvas'
            }`}
          >
            <Store className="w-5 h-5 text-primary-hover shrink-0" strokeWidth={1.75} />
            <div>
              <p className="font-bold text-sm text-ink">Ambil di Kantin</p>
              <p className="text-xs text-ink-muted">Tanpa antre, langsung ambil</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setDeliveryMethod('campus_delivery')}
            className={`min-h-[56px] p-3.5 rounded-chip border text-left flex items-center gap-3 transition-all ${
              deliveryMethod === 'campus_delivery'
                ? 'border-primary bg-primary-soft'
                : 'border-subtle bg-surface hover:bg-canvas'
            }`}
          >
            <Building2 className="w-5 h-5 text-primary-hover shrink-0" strokeWidth={1.75} />
            <div>
              <p className="font-bold text-sm text-ink">Antar ke Lokasi Kampus</p>
              <p className="text-xs text-ink-muted">Khusus area gedung kampus</p>
            </div>
          </button>
        </div>

        {deliveryMethod === 'campus_delivery' && (
          <div className="space-y-3 pt-2 border-t border-subtle">
            <div>
              <p className="text-xs font-bold text-ink mb-2">
                Pilih Gedung Tujuan
              </p>
              <div className="flex flex-wrap gap-2">
                {CAMPUS_BUILDINGS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setSelectedBuilding(b)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-chip text-xs font-bold border transition-colors ${
                      selectedBuilding === b
                        ? 'bg-primary-soft text-primary-hover border-primary/40'
                        : 'bg-surface text-ink border-subtle hover:bg-canvas'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Detail Ruangan / Titik Temu"
              placeholder="Contoh: Ruang C.204 atau Lobi Lantai 1"
              value={roomDetail}
              onChange={(e) => {
                setRoomDetail(e.target.value);
                if (roomError) setRoomError('');
              }}
              error={roomError}
            />
          </div>
        )}
      </Card>

      <Card className="space-y-3">
        <h2 className="font-bold text-ink flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" strokeWidth={1.75} />
          Jadwal Pengambilan
        </h2>
        <div className="flex flex-wrap gap-2">
          {PICKUP_SCHEDULES.map((sch) => (
            <button
              key={sch}
              type="button"
              onClick={() => setPickupSchedule(sch)}
              className={`min-h-[44px] px-4 py-2 rounded-chip text-xs font-bold border transition-colors ${
                pickupSchedule === sch
                  ? 'bg-primary-soft text-primary-hover border-primary/40'
                  : 'bg-surface text-ink border-subtle hover:bg-canvas'
              }`}
            >
              {sch}
            </button>
          ))}
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className="font-bold text-ink flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-primary" strokeWidth={1.75} />
          Metode Pembayaran (Simulasi)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PAYMENT_METHODS.map((pm) => (
            <button
              key={pm.id}
              type="button"
              onClick={() => setPaymentMethod(pm.id)}
              className={`min-h-[56px] p-3.5 rounded-chip border text-left transition-all ${
                paymentMethod === pm.id
                  ? 'border-primary bg-primary-soft'
                  : 'border-subtle bg-surface hover:bg-canvas'
              }`}
            >
              <p className="font-bold text-sm text-ink">{pm.label}</p>
              <p className="text-xs text-ink-muted">{pm.desc}</p>
            </button>
          ))}
        </div>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-bold text-ink">Total Bayar</span>
          <span className="text-xl font-extrabold text-primary-hover">
            {formatRupiah(total)}
          </span>
        </div>
        <Button type="submit" fullWidth size="lg" loading={submitting}>
          Bayar & Pesan Sekarang
        </Button>
      </Card>
    </form>
  );
}
