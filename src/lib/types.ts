export type Paket = {
  slug: 'arisan' | 'kantor' | 'ultah' | 'syukuran' | 'cicip'
  /** 'Paket Arisan' */
  nama: string
  pcs: number
  orang: number
  /** Angka penuh, misalnya 240000 */
  harga: number
  isi: string
  foto: string
  diBeranda: boolean
}

export type PaketBeku = {
  slug: 'siomay' | 'campur' | 'bakpao' | 'keluarga'
  /** 'Siomay Ayam' */
  nama: string
  pcs: number
  /** '500 g' */
  berat: string
  adaUdang: boolean
  harga: number
  foto: string
}

/** Menu satu porsi (satu box), dijual per orang di Beranda. */
export type Porsi = {
  slug: 'campur' | 'siomay' | 'hakau' | 'mentai' | 'kulit-tahu' | 'mercon' | 'ceker' | 'bakpao'
  /** 'Dimsum Campur' */
  nama: string
  /** '6 pcs: 2 siomay ayam, 2 hakau, ...' */
  isi: string
  /** Harga per box, angka penuh */
  harga: number
  /** Foto box styrofoam berlatar transparan */
  foto: string
  alt: string
}

/** Satu baris di pesanan Beranda. */
export type BarisPesanan = { nama: string; jumlah: number; harga: number }

export type Varian = { nama: string; label: string; foto: string }
export type TanyaJawab = { tanya: string; jawab: string }

/** Ulasan pelanggan di Beranda. Bawaan tema adalah contoh; ganti dengan ulasan asli. */
export type Ulasan = { nama: string; waktu: string; bintang: 1 | 2 | 3 | 4 | 5; teks: string; menu?: string }

export type Legalitas = {
  halal?: { nomor: string; penerbit: string }
  pirt?: { nomor: string }
  bpom?: { nomor: string }
}

export type Site = {
  nama: string
  tagline: string
  /** 'https://temaN.allfilldev.com' */
  url: string
  kontak: {
    /** '62895326422692' */
    whatsapp: string
    /** '+62 895-3264-22692' */
    whatsappTampil: string
    alamat: string
    maps: string
  }
  jam: { admin: string[]; dapur: string[] }
  hero: {
    alt: string
    lebar: string
    tegak: string
    video?: { lebar: string; tegak: string }
  }
}
