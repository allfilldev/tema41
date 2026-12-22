import { Header } from '@/components/Header'
import { kirimPorsi } from '@/content/beranda'
import { BatasPesan } from '@/sections/BatasPesan'
import { Hero } from '@/sections/home/Hero'
import { Menu } from '@/sections/home/Menu'
import { PitaAcara } from '@/sections/home/PitaAcara'
import { UlasanPelanggan } from '@/sections/home/UlasanPelanggan'

export default function Beranda() {
  return (
    <>
      <Header tone="foto" />
      <main id="isi">
        <Hero />
        <Menu />
        <PitaAcara />
        <UlasanPelanggan />
        <BatasPesan judul={kirimPorsi.judul} teks={kirimPorsi.teks} tombol={kirimPorsi.tombol} />
      </main>
    </>
  )
}
