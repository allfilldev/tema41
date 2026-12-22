import type { Ulasan } from '@/lib/types'
import { teks } from './teks'

/**
 * Ulasan pelanggan di Beranda, diedit di `beranda.json` (ulasan.daftar).
 * Bawaan tema adalah CONTOH. Setelah diganti ulasan asli, set ulasan.tampilkanKeteranganContoh ke false.
 */
export const contohUlasan = teks.ulasan.tampilkanKeteranganContoh

export const ulasan: Ulasan[] = teks.ulasan.daftar.map((u) => ({
  ...u,
  bintang: Math.min(5, Math.max(1, Math.round(u.bintang))) as Ulasan['bintang'],
}))
