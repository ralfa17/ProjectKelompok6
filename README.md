# KantinKu — Aplikasi Pemesanan Kantin Kampus Online

**KantinKu** adalah aplikasi web mobile-first untuk pemesanan makanan dan minuman di kantin kampus (mahasiswa, dosen, dan staf), dibangun sebagai tugas mata kuliah **Interaksi Manusia & Komputer (IMK)**.

## Design Tokens & Karakter Visual
Seluruh warna dan radius didefinisikan sebagai CSS variables di `src/index.css` dan `tailwind.config.js`:
- **Background**: Krem `#FFF4EA` (`--bg-canvas`)
- **Permukaan Kartu**: Krem muda `#FFFBF6` (`--bg-surface`), border `#F0E2D3`, radius `20px`, shadow tunggal lembut
- **Aksi Utama**: Merah-oranye `#E63B2E` (varian tombol solid `#C92A1E` agar teks putih memenuhi WCAG AA >= 4.5:1)
- **Aksen Hero Banner**: Biru tua `#1F4FA3` dengan teks putih
- **Teks**: Utama `#2A1F1A`, Sekunder `#7A6A5F`
- **Status**: Buka/Siap `#2E9E5B`, Tutup/Habis `#B8ADA3`
- **Ikonografi**: 100% ikon garis **Lucide** dengan stroke seragam (tanpa emoji UI).

---

## Pemetaan Prinsip IMK ke Fitur Aplikasi

| Prinsip IMK | Teori / Sumber | Penerapan Nyata di KantinKu |
| :--- | :--- | :--- |
| **Visibility of System Status** | 10 Heuristik Nielsen & Shneiderman Rule #3 | Stepper status pesanan (`Diterima → Diproses → Siap Diambil → Selesai`), badge status stan (`Buka`/`Tutup`), `Skeleton` saat memuat data, `Toast` konfirmasi, dan animasi *bounce* pada badge keranjang. |
| **Match Between System and the Real World** | 10 Heuristik Nielsen | Istilah kantin kampus yang natural ("Ambil di Kantin Gedung A, UM Cirebon", "Lapar di jam kuliah? Pesan dulu."), format harga `Rp15.000`, dan ikon kategori yang akrab. |
| **User Control & Freedom** | 10 Heuristik Nielsen & Shneiderman Rule #6 | `BottomSheet` mudah ditutup lewat tombol X, klik area luar, atau tombol `Escape`; mode "Ambil di" / "Antar ke" dan lokasi kampus bisa diubah kapan saja. |
| **Consistency and Standards** | 10 Heuristik Nielsen & Shneiderman Rule #1 | Satu design system (`/src/components/ui` dan `/src/components/shared`) dipakai bersama oleh App Shell dan seluruh modul tenant. |
| **Error Prevention** | 10 Heuristik Nielsen & Shneiderman Rule #5 | Menu habis dinonaktifkan (`disabled`) dengan badge `Habis`; `ConfirmDialog` muncul sebelum menghapus item atau mengosongkan keranjang; validasi input ruangan saat checkout antar kampus. |
| **Recognition Rather Than Recall** | 10 Heuristik Nielsen | Riwayat pesanan dilengkapi tombol **Pesan Lagi** 1-klik; kategori menu, gedung kampus, dan jadwal ambil ditampilkan sebagai pilihan terlihat. |
| **Hukum Fitts (Fitts's Law)** | Ergonomi Interaksi | Seluruh tombol `+`, chip, dan CTA berukuran minimal `44×44px`; pada mobile, tombol **Keranjang bulat besar** diletakkan di tengah bottom nav tepat di zona jempol. |
| **Hukum Hick (Hick's Law)** | Psikologi Kognitif | Kategori utama dibatasi 4 pilihan (`Semua`, `Mie Ayam`, `Ayam Geprek`, `Minuman`); jadwal ambil dan metode bayar masing-masing dibatasi 3 pilihan jelas. |
| **Aksesibilitas Dasar (WCAG AA)** | Standar Aksesibilitas Web | Rasio kontras teks utama `#2A1F1A` di atas `#FFF4EA`/`#FFFBF6` dan teks putih di atas `#C92A1E`/`#1F4FA3` memenuhi >= 4.5:1; atribut `aria-label`, `role="alert"`, dan `:focus-visible`. |

---

## Cara Menjalankan & Build

```bash
npm install
npm run dev
npm run build
```

## Dokumentasi Terkait
- Kontrak tipe data bersama: [docs/CONTRACT.md](docs/CONTRACT.md)
- Panduan integrasi tim Tenant & Backend Supabase: [docs/INTEGRATION.md](docs/INTEGRATION.md)
