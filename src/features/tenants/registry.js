import { lazy } from 'react';

/**
 * REGISTRY HALAMAN TENANT (Single Source of Truth)
 * ------------------------------------------------
 * Untuk menambahkan tenant baru ke KantinKu:
 * 1. Buat folder baru di `src/features/tenants/<nama-tenant>/`
 * 2. Daftarkan `tenantId` beserta komponennya di objek `TENANT_REGISTRY` di bawah ini.
 * Route `/tenant/:tenantId` akan otomatis memuat halaman tersebut secara dinamis.
 */
export const TENANT_REGISTRY = {
  'mi-ayam': {
    name: 'Mie Ayam Mas Budi',
    component: lazy(() => import('./mi-ayam/MiAyamPage')),
  },
  'ayam-geprek': {
    name: 'Ayam Geprek Juara',
    component: lazy(() => import('./ayam-geprek/AyamGeprekPage')),
  },
  minuman: {
    name: 'Kedai Segar Kampus',
    component: lazy(() => import('./minuman/MinumanPage')),
  },
};
