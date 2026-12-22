import { WaButton } from '@/components/WaButton'
import { Kontainer } from '@/components/Section'
import { pesanUmum, waUrl } from '@/lib/whatsapp'

const bawaan = {
  judul: 'Pesan paling lambat sehari sebelumnya, jam 15.00.',
  teks: 'Di atas 200 pcs, 3 hari sebelumnya. Dapur libur hari Senin.',
}

/** Penutup gelap di semua halaman, menyatu dengan footer. Bawaannya aturan Paket Acara; Beranda memakai aturan porsi. */
export function BatasPesan({
  judul = bawaan.judul,
  teks = bawaan.teks,
  tombol = 'Pesan lewat WhatsApp',
}: {
  judul?: string
  teks?: string
  tombol?: string
}) {
  return (
    <section aria-labelledby="batas-pesan" className="gelap bg-kecap pt-[52px] pb-5 text-white md:pt-20 md:pb-8">
      <Kontainer>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="flex max-w-[760px] flex-col gap-3" data-muncul="naik">
            <h2 id="batas-pesan" className="t-h2-penutup">
              {judul}
            </h2>
            <p className="t-isi text-redup-gelap">{teks}</p>
          </div>
          <div className="flex-none">
            <WaButton href={waUrl(pesanUmum())} penuhDiHp>
              {tombol}
            </WaButton>
          </div>
        </div>
      </Kontainer>
    </section>
  )
}
