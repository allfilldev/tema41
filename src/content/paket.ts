import type { Paket } from '@/lib/types'

/** Urutan di sini juga urutan tampil. */
export const paket: Paket[] = [
  {
    slug: 'arisan',
    nama: 'Paket Arisan',
    pcs: 60,
    orang: 15,
    harga: 240000,
    isi: '24 siomay ayam, 12 hakau, 12 lumpia kulit tahu, 12 siomay mentai',
    foto: '/images/paket/arisan.webp',
    diBeranda: true,
  },
  {
    slug: 'kantor',
    nama: 'Paket Kantor',
    pcs: 40,
    orang: 10,
    harga: 190000,
    isi: '10 kotak. Tiap kotak: siomay ayam, hakau, lumpia kulit tahu, siomay mentai',
    foto: '/images/paket/kantor.webp',
    diBeranda: true,
  },
  {
    slug: 'ultah',
    nama: 'Paket Ulang Tahun',
    pcs: 80,
    orang: 20,
    harga: 330000,
    isi: '32 siomay ayam, 24 siomay mentai, 12 hakau, 12 bakpao ayam',
    foto: '/images/paket/ultah.webp',
    diBeranda: true,
  },
  {
    slug: 'syukuran',
    nama: 'Paket Syukuran',
    pcs: 100,
    orang: 25,
    harga: 390000,
    isi: '40 siomay ayam, 20 hakau, 20 lumpia kulit tahu, 10 bakpao ayam, 10 siomay mercon',
    foto: '/images/paket/syukuran.webp',
    diBeranda: true,
  },
  {
    slug: 'cicip',
    nama: 'Paket Cicip',
    pcs: 20,
    orang: 5,
    harga: 85000,
    isi: '8 siomay ayam, 6 hakau, 6 lumpia kulit tahu',
    foto: '/images/paket/cicip.webp',
    diBeranda: false,
  },
]

export const sudahTermasuk = [
  'Saus sambal, saus kecap, tusuk bambu, dan satu kartu ucapan. Tulis ucapannya di WhatsApp.',
  'Isi paket bisa diganti. Tanyakan ke admin.',
]
