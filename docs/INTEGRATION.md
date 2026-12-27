# Panduan Integrasi Tim — KantinKu (`/docs/INTEGRATION.md`)

Panduan singkat ini ditujukan untuk **Tim Tenant (3 orang)** dan **Tim Backend (Supabase)**.

---

## A. Untuk Tim Tenant (Mie Ayam, Ayam Geprek, Minuman)

### 1. Lokasi File Kalian
Masing-masing anggota tim cukup mengerjakan file di dalam folder berikut:
- **Mie Ayam**: `src/features/tenants/mie-ayam/MiAyamPage.jsx`
- **Ayam Geprek**: `src/features/tenants/ayam-geprek/AyamGeprekPage.jsx`
- **Minuman**: `src/features/tenants/minuman/MinumanPage.jsx`

> **Tips:** Tidak perlu mengedit `App.jsx`, `CartContext.jsx`, atau halaman lain agar tidak terjadi konflik merge di Git.

### 2. Wajib Pakai Design System Bersama
Impor komponen UI dari `src/components/ui` agar tampilan konsisten dan memenuhi standar IMK (area sentuh minimal 44px, kontras WCAG AA, sudut `rounded-2xl`):

```jsx
import { Badge, BottomSheet, Button, Card, EmptyState, Input } from '../../../components/ui';
```

### 3. Cara Mengambil Data Menu Tenant
Gunakan fungsi `getMenu(tenantId)` dari `src/services/api.js`:

```jsx
import { getMenu } from '../../../services/api';

const menus = await getMenu('mie-ayam'); // atau 'ayam-geprek' / 'minuman'
```

### 4. Cara Menambah Item ke Keranjang (`useCart`)
```jsx
import { useCart } from '../../../context/CartContext';
import { useToast } from '../../../context/ToastContext';

const { addItem } = useCart();
const { showToast } = useToast();

const handleAdd = (menu) => {
  addItem({
    menuItemId: menu.id,
    tenantId: menu.tenantId,
    tenantName: 'Mie Ayam Mas Budi',
    name: menu.name,
    emoji: menu.emoji,
    price: menu.price,
    qty: 1,
    selectedOptions: [{ group: 'Level', label: 'Pedas Mantap', extraPrice: 0 }],
    notes: 'Tanpa daun bawang',
  });
  showToast(`${menu.name} masuk keranjang!`);
};
```

### 5. Cara Menambah Tenant Baru di Masa Depan
1. Buat folder baru di `src/features/tenants/<nama-tenant>/NamaPage.jsx`.
2. Daftarkan 1 baris entri baru di `src/features/tenants/registry.js`.

---

## B. Untuk Tim Backend (Supabase)

Seluruh komunikasi data aplikasi terpusat di satu file: **`src/services/api.js`**.
Komponen UI **tidak** memanggil Supabase secara langsung.

### Langkah Switch dari Mock ke Supabase
1. Pasang `@supabase/supabase-js` dan buat client Supabase (misal `src/services/supabaseClient.js`).
2. Buka `src/services/api.js`, ubah flag:
   ```js
   export const USE_MOCK = false;
   ```
3. Implementasikan 5 fungsi berikut sesuai kontrak di `/docs/CONTRACT.md`:
   - `getTenants()` → `Promise<Tenant[]>`
   - `getMenu(tenantId)` → `Promise<MenuItem[]>`
   - `createOrder(orderPayload)` → `Promise<Order>`
   - `getOrders(userId)` → `Promise<Order[]>`
   - `subscribeOrderStatus(orderId, onStatusChange)` → mengembalikan fungsi `unsubscribe()` menggunakan Supabase Realtime (`supabase.channel`).
