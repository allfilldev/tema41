import type { Porsi } from '@/lib/types'
import { teks } from './teks'

/**
 * Menu satu porsi di Beranda, dikirim hangat dalam box styrofoam.
 * Nama, isi, harga, dan alt foto diedit di `beranda.json` (menu.daftar). Foto: /images/porsi/<slug>.webp.
 */
export const porsi: Porsi[] = teks.menu.daftar.map((p) => ({
  slug: p.slug as Porsi['slug'],
  nama: p.nama,
  isi: p.isi,
  harga: p.harga,
  foto: `/images/porsi/${p.slug}.webp`,
  alt: p.altFoto,
}))
