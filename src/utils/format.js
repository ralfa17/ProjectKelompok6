/**
 * Memformat angka menjadi Rupiah tanpa spasi agar ringkas: "Rp15.000".
 * @param {number} amount
 * @returns {string}
 */
export function formatRupiah(amount) {
  const formatted = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount || 0);
  return `Rp${formatted}`;
}

/**
 * Mengembalikan sapaan berdasarkan jam lokal saat ini.
 */
export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat pagi';
  if (hour < 15) return 'Selamat siang';
  if (hour < 18) return 'Selamat sore';
  return 'Selamat malam';
}

/**
 * Memformat ISO timestamp menjadi jam:menit.
 */
export function formatTime(isoString) {
  if (!isoString) return '-';
  return new Date(isoString).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
