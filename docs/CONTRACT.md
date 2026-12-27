# Kontrak Data KantinKu (`/docs/CONTRACT.md`)

Dokumen ini adalah acuan bersama antara **Frontend Utama (App Shell)**, **Tim Tenant (3 orang)**, dan **Tim Backend (Supabase)** agar tidak terjadi ketidakcocokan bentuk data di tengah pengerjaan.

---

## 1. `Tenant`
```ts
type Tenant = {
  id: string;               // Slug unik, misal: 'mie-ayam', 'ayam-geprek', 'minuman'
  slug: string;             // Sama dengan id untuk URL /tenant/:tenantId
  name: string;             // Nama tampil stan kantin
  emoji: string;            // Emoji atau ikon representatif
  category: string;         // 'Makanan Berat' | 'Minuman' | 'Camilan'
  isOpen: boolean;          // Status buka/tutup
  estimatedMinutes: number; // Estimasi waktu penyajian (menit)
  rating: number;           // Nilai rating (1.0 - 5.0)
  description: string;      // Deskripsi singkat stan
};
```

## 2. `MenuItem` & `MenuOption`
```ts
type MenuOptionChoice = {
  label: string;       // Misal: "Level 3 (Nendang)", "Keju Mozzarella"
  extraPrice: number;  // Tambahan harga dalam Rupiah (0 jika gratis)
};

type MenuOptionGroup = {
  group: string;                  // Misal: "Level Sambal", "Topping"
  choices: MenuOptionChoice[];
};

type MenuItem = {
  id: string;
  tenantId: string;
  tenantName: string;
  name: string;
  price: number;                 // Harga dasar (Rupiah)
  category: string;              // 'Makanan Berat' | 'Minuman' | 'Camilan'
  emoji: string;
  description: string;
  isAvailable: boolean;          // false = menu habis (tombol tambah dinonaktifkan)
  isFavorite: boolean;           // true = tampil di bagian Menu Favorit Beranda
  options: MenuOptionGroup[];    // Boleh array kosong []
};
```

## 3. `CartItem`
```ts
type CartItem = {
  cartItemId: string;   // Dibuat otomatis oleh CartContext
  menuItemId: string;
  tenantId: string;
  tenantName: string;
  name: string;
  emoji: string;
  price: number;        // Harga satuan sudah termasuk extraPrice opsi
  qty: number;
  selectedOptions: Array<{
    group?: string;
    label: string;
    extraPrice: number;
  }>;
  notes?: string;
};
```

## 4. `Order`
```ts
type OrderStatus = 'received' | 'preparing' | 'ready' | 'completed';

type Order = {
  id: string;
  queueNumber: string;           // Contoh: "A-14"
  userId: string;
  items: CartItem[];
  totalPrice: number;
  deliveryMethod: 'pickup' | 'campus_delivery';
  deliveryLocation: string;      // Contoh: "Ambil di Kantin Utama" atau "Gedung C — C.204"
  pickupSchedule: string;        // Contoh: "Sekarang (secepatnya)"
  paymentMethod: string;         // "QRIS" | "Tunai di Kasir" | "E-Wallet Kampus"
  status: OrderStatus;
  createdAt: string;             // ISO 8601 timestamp
};
```

## 5. `User`
```ts
type User = {
  id: string;
  identifier: string;  // Email kampus atau NIM
  name: string;
  role: 'mahasiswa' | 'dosen' | 'staf';
};
```
