import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { BatasPesan } from '@/sections/BatasPesan'
import { KepalaHalaman } from '@/sections/KepalaHalaman'
import { Dapur } from '@/sections/tentang/Dapur'
import { Mitra } from '@/sections/tentang/Mitra'
import { TanyaDanLokasi } from '@/sections/tentang/TanyaDanLokasi'

export const metadata: Metadata = {
  title: 'Tentang',
  description: 'Dapur dimsum rumahan di Banyumanik, Semarang: cara kami membuat, kemitraan, dan lokasi ambil pesanan.',
}

export default function HalamanTentang() {
  return (
    <>
      <Header active="tentang" />
      <main id="isi">
        <KepalaHalaman judul="Dilipat pagi, dikukus sebelum diantar.">
          Kukus dimulai dari satu kompor di rumah, Banyumanik, Semarang. Sampai sekarang, setiap dimsum masih dilipat
          dengan tangan.
        </KepalaHalaman>
        <Dapur />
        <Mitra />
        <TanyaDanLokasi />
        <BatasPesan />
      </main>
    </>
  )
}
