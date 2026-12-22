import type { TanyaJawab } from '@/lib/types'

export const dapur = {
  utama: { foto: '/images/dapur/utama.webp', alt: 'Tim melipat dimsum di dapur Kukus' },
  langkah: [
    { judul: 'Dilipat satu per satu', foto: '/images/dapur/lipat.webp', alt: 'Tangan melipat kulit dimsum' },
    { judul: 'Dikukus sebelum berangkat', foto: '/images/dapur/kukus.webp', alt: 'Tutup kukusan dibuka, uap naik' },
    { judul: 'Ditata dan dicek', foto: '/images/dapur/kemas.webp', alt: 'Tim menata dimsum di kotak' },
  ],
}

export const mitra = {
  judul: 'Kami yang masak, Anda yang jual.',
  teks: 'Untuk reseller, mulai 10 pak. Untuk kafe dan kantin, mulai 20 pak.',
  foto: '/images/mitra.webp',
  alt: 'Mitra mengambil kotak dimsum dari boks pendingin',
}

export const tanyaJawab: TanyaJawab[] = [
  {
    tanya: 'Paling lambat pesan kapan?',
    jawab:
      'Sehari sebelum acara, jam 15.00. Di atas 200 pcs, 3 hari sebelumnya. Kalau batasnya jatuh hari Minggu atau Senin, pesan paling lambat Sabtu jam 15.00.',
  },
  {
    tanya: 'Berapa ongkirnya?',
    jawab: 'Mulai Rp15.000 di sekitar Banyumanik. Untuk daerah lain, admin yang menghitung. Bisa juga diambil sendiri.',
  },
  {
    tanya: 'Bagaimana cara bayarnya?',
    jawab: 'Admin mengirim cara pembayaran setelah kuota dan harga final dipastikan.',
  },
]
