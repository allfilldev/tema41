import type { Varian } from '@/lib/types'

export const varian: Varian[] = [
  { nama: 'Hakau', label: 'Udang', foto: '/images/varian/hakau.webp' },
  { nama: 'Siomay ayam', label: 'Ayam', foto: '/images/varian/siomay.webp' },
  { nama: 'Lumpia kulit tahu', label: 'Ayam, udang', foto: '/images/varian/kulit-tahu.webp' },
  { nama: 'Ceker', label: 'Pedas', foto: '/images/varian/ceker.webp' },
  { nama: 'Bakpao ayam', label: 'Ayam', foto: '/images/varian/bakpao.webp' },
  { nama: 'Siomay mentai', label: 'Ada ikan', foto: '/images/varian/mentai.webp' },
  { nama: 'Siomay mercon', label: 'Pedas', foto: '/images/varian/mercon.webp' },
]

/** Kotak alergi di /paket. Jangan dihapus atau dipersingkat maknanya (PRD 7.3). */
export const alergi =
  'Semua varian diolah di dapur yang sama dengan udang dan ikan, dan kulitnya mengandung gandum. Untuk alergi berat, sebaiknya jangan memesan.'
