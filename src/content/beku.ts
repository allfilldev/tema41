import type { PaketBeku } from '@/lib/types'

export const beku: PaketBeku[] = [
  { slug: 'siomay', nama: 'Siomay Ayam', pcs: 20, berat: '500 g', adaUdang: false, harga: 70000, foto: '/images/beku/siomay.webp' },
  { slug: 'campur', nama: 'Campur', pcs: 20, berat: '480 g', adaUdang: true, harga: 80000, foto: '/images/beku/campur.webp' },
  { slug: 'bakpao', nama: 'Bakpao Ayam', pcs: 10, berat: '500 g', adaUdang: false, harga: 65000, foto: '/images/beku/bakpao.webp' },
  { slug: 'keluarga', nama: 'Stok Keluarga', pcs: 50, berat: '1,2 kg', adaUdang: true, harga: 185000, foto: '/images/beku/keluarga.webp' },
]

export const bekuSimpan = 'Sudah matang, lalu dibekukan. Simpan di −18°C, tahan 1 bulan.'

export const bekuPanaskan =
  'kukus 12 sampai 15 menit langsung dari beku, atau microwave 2 sampai 3 menit untuk 6 pcs, beri percikan air dan tutup bercelah. Panaskan sampai bagian tengahnya mengepul. Setelah cair, jangan dibekukan lagi. Waktu adalah contoh.'
