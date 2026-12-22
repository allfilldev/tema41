import { site } from '@/content/site'
import { teks } from '@/content/teks'
import { isi, rupiah } from '@/lib/format'
import type { BarisPesanan } from '@/lib/types'

/** Link wa.me ke nomor Kukus dengan teks terisi. */
export function waUrl(teks: string): string {
  return `https://wa.me/${site.kontak.whatsapp}?text=${encodeURIComponent(teks)}`
}

export function pesanUmum(): string {
  return ['Halo Kukus, saya mau pesan dimsum.', '', 'Paket:', 'Tanggal dan jam acara:', 'Alamat kirim:'].join('\n')
}

/** nama: 'Paket Arisan' */
export function pesanPaket(nama: string): string {
  return [`Halo Kukus, saya mau pesan ${nama}.`, '', 'Tanggal dan jam acara:', 'Alamat kirim:', 'Kartu ucapan (boleh kosong):'].join('\n')
}

/** nama: 'Siomay Ayam' */
export function pesanBeku(nama: string): string {
  return [`Halo Kukus, saya mau pesan Paket Beku ${nama}.`, '', 'Jumlah pak:', 'Tanggal kirim:', 'Alamat kirim:'].join('\n')
}

/** Cadangan tanpa JavaScript: pesan satu menu porsi. Teks di beranda.json (pesanWhatsApp.satuMenu). */
export function pesanPorsi(nama: string): string {
  const t = teks.pesanWhatsApp.satuMenu
  return [isi(t.pembuka, { menu: nama }), '', ...t.isian].join('\n')
}

/** Pesanan dari Beranda: beberapa menu sekaligus, dengan total. Teks di beranda.json (pesanWhatsApp.keranjang). */
export function pesanKeranjang(baris: BarisPesanan[]): string {
  const t = teks.pesanWhatsApp.keranjang
  const total = baris.reduce((n, b) => n + b.jumlah * b.harga, 0)
  return [
    t.pembuka,
    '',
    ...baris.map((b) => isi(t.barisMenu, { jumlah: b.jumlah, menu: b.nama, harga: rupiah(b.jumlah * b.harga) })),
    '',
    isi(t.total, { total: rupiah(total) }),
    '',
    ...t.isian,
  ].join('\n')
}

export function pesanMitra(): string {
  return ['Halo Kukus, saya tertarik jadi mitra.', '', 'Nama:', 'Jenis usaha:', 'Lokasi:'].join('\n')
}

/** Pesan tema All Fill Dev, sama dengan allfilldev.com dan tema showcase lain. */
export const studio = {
  whatsapp: '62895326422692',
  pesan:
    'Halo All Fill Dev, saya sudah melihat katalog tema dan ingin konsultasi memilih tema yang cocok untuk usaha saya.',
}

export function waStudioUrl(): string {
  return `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(studio.pesan)}`
}
