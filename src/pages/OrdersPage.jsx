import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, CreditCard, MapPin, Receipt, RefreshCw, RotateCcw } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardSkeleton,
  EmptyState,
  Stepper,
} from '../components/ui';
import { getOrders, subscribeOrderStatus } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatRupiah, formatTime } from '../utils/format';

const ORDER_STEPS = [
  { key: 'received', label: 'Diterima' },
  { key: 'preparing', label: 'Diproses' },
  { key: 'ready', label: 'Siap Diambil' },
  { key: 'completed', label: 'Selesai' },
];

const STATUS_LABEL = {
  received: { text: 'Menunggu Dapur', tone: 'blue' },
  preparing: { text: 'Sedang Dimasak', tone: 'primary' },
  ready: { text: 'Siap Diambil', tone: 'open' },
  completed: { text: 'Selesai', tone: 'closed' },
};

export default function OrdersPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await getOrders(user?.id);
        if (active) setOrders(res);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user?.id]);

  const activeOrders = useMemo(
    () => orders.filter((o) => o.status !== 'completed'),
    [orders]
  );

  const historyOrders = useMemo(
    () => orders.filter((o) => o.status === 'completed'),
    [orders]
  );

  useEffect(() => {
    if (activeOrders.length === 0) return;

    const unsubscribers = activeOrders.map((order) =>
      subscribeOrderStatus(order.id, (newStatus) => {
        setOrders((prev) =>
          prev.map((o) => (o.id === order.id ? { ...o, status: newStatus } : o))
        );
        if (newStatus === 'ready') {
          showToast(`Pesanan ${order.queueNumber} sudah siap diambil!`);
        }
      })
    );

    return () => {
      unsubscribers.forEach((unsub) => unsub?.());
    };
  }, [activeOrders.map((o) => `${o.id}:${o.status}`).join(','), showToast]);

  const handleReorder = (order) => {
    order.items.forEach((item) => {
      addItem({
        menuItemId: item.menuItemId,
        tenantId: item.tenantId,
        tenantName: item.tenantName,
        name: item.name,
        price: item.price,
        qty: item.qty,
        selectedOptions: item.selectedOptions || [],
        notes: item.notes || '',
      });
    });
    showToast(`${order.items.length} menu ditambahkan ulang ke keranjang`);
    navigate('/keranjang');
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">Pesanan</h1>
        <p className="text-sm text-ink-muted">
          Pantau status pesanan secara realtime & riwayat jajanmu
        </p>
      </div>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-extrabold text-ink">Pesanan Berjalan</h2>
          {activeOrders.length > 0 && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-hover">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" strokeWidth={2} />
              Live
            </span>
          )}
        </div>

        {activeOrders.length === 0 ? (
          <EmptyState
            icon={Clock}
            title="Belum ada pesanan aktif"
            description="Pesanan yang sedang diproses akan muncul di sini beserta nomor antreannya."
            actionLabel="Pesan Sekarang"
            onAction={() => navigate('/')}
          />
        ) : (
          <div className="space-y-4">
            {activeOrders.map((order) => {
              const badge = STATUS_LABEL[order.status] || STATUS_LABEL.received;
              return (
                <Card key={order.id} className="space-y-5">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <p className="text-xs font-semibold text-ink-muted">
                        Nomor Antrean
                      </p>
                      <p className="text-3xl font-extrabold text-primary-hover tracking-tight">
                        {order.queueNumber}
                      </p>
                      <p className="text-xs text-ink-muted mt-0.5">
                        {order.id} • {formatTime(order.createdAt)}
                      </p>
                    </div>
                    <Badge tone={badge.tone}>{badge.text}</Badge>
                  </div>

                  <Stepper steps={ORDER_STEPS} currentKey={order.status} />

                  <div className="bg-canvas rounded-chip p-3 space-y-1.5 text-xs border border-subtle">
                    <p className="font-bold text-ink flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary" strokeWidth={1.75} />
                      {order.deliveryLocation}
                    </p>
                    <p className="text-ink-muted flex items-center gap-3 flex-wrap">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                        {order.pickupSchedule}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5" strokeWidth={1.75} />
                        {order.paymentMethod}
                      </span>
                    </p>
                  </div>

                  <div className="space-y-1.5 border-t border-subtle pt-3">
                    {order.items.map((item) => (
                      <div
                        key={item.cartItemId}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-ink">
                          {item.qty}× {item.name}
                        </span>
                        <span className="font-bold">
                          {formatRupiah(item.price * item.qty)}
                        </span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-2 border-t border-subtle font-extrabold text-ink">
                      <span>Total</span>
                      <span className="text-primary-hover">
                        {formatRupiah(order.totalPrice)}
                      </span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-ink">Riwayat Pesanan</h2>

        {historyOrders.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title="Riwayat pesanan masih kosong"
            description="Pesanan yang sudah selesai akan tersimpan di sini agar mudah dipesan ulang."
          />
        ) : (
          <div className="space-y-3">
            {historyOrders.map((order) => (
              <Card key={order.id} className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-ink text-sm">
                      Antrean {order.queueNumber} • {formatRupiah(order.totalPrice)}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {order.deliveryLocation} • {order.paymentMethod}
                    </p>
                  </div>
                  <Badge tone="closed">Selesai</Badge>
                </div>

                <p className="text-xs text-ink-muted">
                  {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                </p>

                <div className="pt-1 flex justify-end">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleReorder(order)}
                  >
                    <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
                    Pesan Lagi
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
