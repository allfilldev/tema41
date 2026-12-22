const rupiahFormat = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 })

/** 240000 menjadi 'Rp240.000'. Satu-satunya tempat format harga. */
export function rupiah(harga: number): string {
  return `Rp${rupiahFormat.format(harga)}`
}

/** Harga terkecil dari daftar, untuk teks 'Mulai Rp...'. */
export function hargaTermurah(daftar: { harga: number }[]): number {
  return Math.min(...daftar.map((d) => d.harga))
}

/** Isi penanda {nama} di teks dari beranda.json. Penanda tanpa nilai dibiarkan apa adanya. */
export function isi(teks: string, nilai: Record<string, string | number>): string {
  return teks.replace(/\{(\w+)\}/g, (asli, kunci: string) => (kunci in nilai ? String(nilai[kunci]) : asli))
}
