import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Store, Trash2 } from 'lucide-react';
import { Button, Card, ConfirmDialog, EmptyState } from '../components/ui';
import { MenuImageSlot } from '../components/shared';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatRupiah } from '../utils/format';

export default function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    groupedByTenant,
    updateQty,
    removeItem,
    clearCart,
    total,
    itemCount,
  } = useCart();
  const { showToast } = useToast();

  const [itemToDelete, setItemToDelete] = useState(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  if (items.length === 0) {
    return (
      <div className="py-6">
        <EmptyState
          icon={ShoppingBag}
          title="Keranjangmu masih kosong"
          description="Pilih makanan atau minuman favoritmu dari stan kantin kampus."
          actionLabel="Jelajahi Kantin"
          onAction={() => navigate('/')}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">Keranjang</h1>
          <p className="text-sm text-ink-muted">
            {itemCount} item dari {groupedByTenant.length} stan kantin
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => setConfirmClearOpen(true)}
          className="text-primary-hover"
        >
          <Trash2 className="w-4 h-4" strokeWidth={1.75} />
          Kosongkan
        </Button>
      </div>

      <div className="space-y-4">
        {groupedByTenant.map((group) => (
          <Card key={group.tenantId} className="space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-subtle">
              <button
                type="button"
                onClick={() => navigate(`/tenant/${group.tenantId}`)}
                className="flex items-center gap-2 font-bold text-ink hover:text-primary-hover min-h-[44px]"
              >
                <Store className="w-4 h-4 text-primary" strokeWidth={1.75} />
                <span>{group.tenantName}</span>
              </button>
              <span className="text-xs font-bold text-ink-muted">
                Subtotal: {formatRupiah(group.subtotal)}
              </span>
            </div>

            <div className="divide-y divide-subtle">
              {group.items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <MenuImageSlot
                      tenantId={item.tenantId}
                      alt={item.name}
                      ratio="square"
                      className="w-14 h-14"
                      iconSize="w-6 h-6"
                    />
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-ink">{item.name}</h3>
                      {item.selectedOptions?.length > 0 && (
                        <p className="text-xs text-ink-muted mt-0.5">
                          {item.selectedOptions.map((o) => o.label).join(', ')}
                        </p>
                      )}
                      {item.notes && (
                        <p className="text-xs italic text-ink-muted mt-0.5">
                          Catatan: "{item.notes}"
                        </p>
                      )}
                      <p className="text-sm font-extrabold text-primary-hover mt-1">
                        {formatRupiah(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        item.qty === 1
                          ? setItemToDelete(item)
                          : updateQty(item.cartItemId, item.qty - 1)
                      }
                      aria-label={`Kurangi ${item.name}`}
                      className="min-h-[44px] min-w-[44px] rounded-full border border-subtle bg-canvas flex items-center justify-center hover:border-primary/40 active:scale-[0.96]"
                    >
                      <Minus className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    <span className="w-7 text-center text-sm font-bold">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.cartItemId, item.qty + 1)}
                      aria-label={`Tambah ${item.name}`}
                      className="min-h-[44px] min-w-[44px] rounded-full bg-primary-hover text-white flex items-center justify-center active:scale-[0.96]"
                    >
                      <Plus className="w-4 h-4" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card className="space-y-3">
        <div className="flex items-center justify-between text-sm text-ink-muted">
          <span>Total Menu ({itemCount} item)</span>
          <span>{formatRupiah(total)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-ink-muted">
          <span>Biaya Layanan Kampus</span>
          <span className="text-status-open font-bold">Gratis</span>
        </div>
        <div className="pt-3 border-t border-subtle flex items-center justify-between">
          <span className="font-bold text-ink">Total Pembayaran</span>
          <span className="text-xl font-extrabold text-primary-hover">
            {formatRupiah(total)}
          </span>
        </div>

        <Button
          fullWidth
          size="lg"
          onClick={() => navigate('/checkout')}
          className="mt-2"
        >
          Lanjut ke Checkout
          <ArrowRight className="w-5 h-5" strokeWidth={2} />
        </Button>
      </Card>

      <ConfirmDialog
        open={Boolean(itemToDelete)}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => {
          if (itemToDelete) {
            removeItem(itemToDelete.cartItemId);
            showToast(`${itemToDelete.name} dihapus dari keranjang`, 'info');
          }
        }}
        title="Hapus dari keranjang?"
        message={`Kamu yakin ingin menghapus "${itemToDelete?.name}" dari keranjang?`}
        confirmLabel="Ya, Hapus"
      />

      <ConfirmDialog
        open={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        onConfirm={() => {
          clearCart();
          showToast('Keranjang dikosongkan', 'info');
        }}
        title="Kosongkan semua isi keranjang?"
        message="Semua menu yang sudah kamu pilih akan dihapus dari keranjang."
        confirmLabel="Ya, Kosongkan"
      />
    </div>
  );
}
