import type { Site } from '@/lib/types'

export const site: Site = {
  nama: 'Kukus',
  tagline: 'Hangat dari kukusan, sampai di meja tamu.',
  // Ganti dengan https://temaN.allfilldev.com setelah nomor tema ditentukan.
  url: 'https://kukus.allfilldev.com',
  kontak: {
    whatsapp: '62895326422692',
    whatsappTampil: '+62 895-3264-22692',
    alamat: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    maps: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
  },
  // Admin dan dapur selalu ditulis terpisah.
  jam: {
    admin: ['Senin sampai Sabtu', '07.00 sampai 22.00 WIB'],
    dapur: ['Selasa sampai Minggu', '07.00 sampai 17.00 WIB'],
  },
  hero: {
    // Teks hero (judul, pengantar, tombol) ada di beranda.json. Foto di bawah dipakai untuk Open Graph.
    // Foto hero lama: dipakai untuk gambar Open Graph dan opsi video (HeroMedia).
    alt: 'Hakau dan siomay hangat di kukusan bambu',
    lebar: '/images/hero/lebar.webp',
    tegak: '/images/hero/tegak.webp',
    // Isi untuk menyalakan video hero (PRD 9.3), misalnya:
    // video: { lebar: '/video/hero-lebar.mp4', tegak: '/video/hero-tegak.mp4' },
  },
}
