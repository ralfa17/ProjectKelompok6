import {
  MOCK_INITIAL_ORDERS,
  MOCK_MENUS,
  MOCK_TENANTS,
} from '../data/mockData';

/**
 * FLAG INTEGRASI BACKEND
 * Ubah ke `false` setelah tim backend mengimplementasikan koneksi Supabase
 * pada fungsi-fungsi di bawah ini. UI tidak perlu diubah.
 */
export const USE_MOCK = true;

const ORDERS_STORAGE_KEY = 'kantinku_orders_v1';

// Simulasi latensi jaringan agar Skeleton Loading terlihat natural
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

function readStoredOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Abaikan error localStorage
  }
  return MOCK_INITIAL_ORDERS;
}

function writeStoredOrders(orders) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Abaikan error localStorage
  }
}

/**
 * Mengambil daftar seluruh tenant kantin.
 * @returns {Promise<Array>}
 */
export async function getTenants() {
  if (USE_MOCK) {
    await delay(250);
    return MOCK_TENANTS;
  }
  // TODO (Tim Backend): Implementasi query `supabase.from('tenants').select('*')`
  throw new Error('Supabase belum diimplementasikan');
}

/**
 * Mengambil daftar menu. Jika tenantId diisi, hanya menu tenant tersebut.
 * @param {string} [tenantId]
 * @returns {Promise<Array>}
 */
export async function getMenu(tenantId) {
  if (USE_MOCK) {
    await delay(250);
    if (!tenantId) return MOCK_MENUS;
    return MOCK_MENUS.filter((m) => m.tenantId === tenantId);
  }
  // TODO (Tim Backend): Implementasi query `menu_items` + `menu_options` di Supabase
  throw new Error('Supabase belum diimplementasikan');
}

/**
 * Membuat pesanan baru dan menghasilkan nomor antrean.
 * @param {Object} orderPayload
 * @returns {Promise<Object>} Order yang baru dibuat
 */
export async function createOrder(orderPayload) {
  if (USE_MOCK) {
    await delay(450);
    const existing = readStoredOrders();
    const nextNum = 15 + existing.length;
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      queueNumber: `A-${nextNum}`,
      userId: orderPayload.userId || 'guest',
      items: orderPayload.items || [],
      totalPrice: orderPayload.totalPrice || 0,
      deliveryMethod: orderPayload.deliveryMethod || 'pickup',
      deliveryLocation: orderPayload.deliveryLocation || 'Ambil di Kantin Utama',
      pickupSchedule: orderPayload.pickupSchedule || 'Sekarang (secepatnya)',
      paymentMethod: orderPayload.paymentMethod || 'QRIS',
      status: 'received',
      createdAt: new Date().toISOString(),
    };
    writeStoredOrders([newOrder, ...existing]);
    return newOrder;
  }
  // TODO (Tim Backend): Insert ke tabel `orders` dan `order_items` di Supabase
  throw new Error('Supabase belum diimplementasikan');
}

/**
 * Mengambil daftar pesanan milik pengguna (aktif & riwayat).
 * @param {string} [userId]
 * @returns {Promise<Array>}
 */
export async function getOrders(userId) {
  if (USE_MOCK) {
    await delay(250);
    const orders = readStoredOrders();
    if (!userId || userId === 'guest') return orders;
    return orders.filter((o) => o.userId === userId || o.userId === 'guest');
  }
  // TODO (Tim Backend): Query `orders` dengan relasi `order_items` di Supabase
  throw new Error('Supabase belum diimplementasikan');
}

/**
 * Berlangganan perubahan status pesanan secara realtime.
 * Pada mode mock, status akan otomatis maju bertahap untuk keperluan demo IMK.
 * @param {string} orderId
 * @param {(newStatus: string) => void} onStatusChange
 * @returns {() => void} Fungsi unsubscribe
 */
export function subscribeOrderStatus(orderId, onStatusChange) {
  if (USE_MOCK) {
    const flow = ['received', 'preparing', 'ready', 'completed'];
    const timer = setInterval(() => {
      const orders = readStoredOrders();
      const target = orders.find((o) => o.id === orderId);
      if (!target) return;

      const idx = flow.indexOf(target.status);
      if (idx >= 0 && idx < flow.length - 1) {
        const nextStatus = flow[idx + 1];
        const updated = orders.map((o) =>
          o.id === orderId ? { ...o, status: nextStatus } : o
        );
        writeStoredOrders(updated);
        onStatusChange?.(nextStatus);
      }
    }, 8000);

    return () => clearInterval(timer);
  }
  // TODO (Tim Backend): Gunakan `supabase.channel(...)` pada tabel `orders`
  return () => {};
}
