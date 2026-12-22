import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { BatasPesan } from '@/sections/BatasPesan'
import { KepalaHalaman } from '@/sections/KepalaHalaman'
import { PaketAcara } from '@/sections/paket/PaketAcara'
import { PaketBeku } from '@/sections/paket/PaketBeku'
import { Varian } from '@/sections/paket/Varian'

export const metadata: Metadata = {
  title: 'Paket untuk acara',
  description: 'Paket dimsum untuk arisan, kantor, ulang tahun, dan syukuran, serta Paket Beku dan tujuh varian, lengkap dengan harga dan isinya.',
}

export default function HalamanPaket() {
  return (
    <>
      <Header active="paket" />
      <main id="isi">
        <KepalaHalaman judul="Paket untuk acara.">
          Untuk 5 sampai 25 orang. Pesan paling lambat sehari sebelumnya, jam 15.00. Admin memastikan kuota, harga
          final, dan ongkir. Untuk satu orang, pilih dari menu di Beranda.
        </KepalaHalaman>
        <PaketAcara />
        <PaketBeku />
        <Varian />
        <BatasPesan />
      </main>
    </>
  )
}
