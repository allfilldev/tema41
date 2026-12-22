import { PaketCard } from '@/components/PaketCard'
import { Section } from '@/components/Section'
import { paket, sudahTermasuk } from '@/content/paket'

export function PaketAcara() {
  return (
    <Section id="acara" tanpaAtas aria-labelledby="judul-acara">
      <div className="flex flex-col gap-6 lg:gap-10">
        <h2 id="judul-acara" className="t-h2" data-muncul="naik">
          Paket Acara
        </h2>
        <div className="grid grid-cols-1 items-start gap-9 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {paket.map((p, i) => (
            <PaketCard
              key={p.slug}
              jenis="acara"
              paket={p}
              denganIsi
              urutan={i % 3}
              sizes="(min-width: 1440px) 411px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
          ))}
          <div className="flex flex-col gap-3 rounded-[20px] bg-abu p-6 lg:p-8" data-muncul="naik" style={{ ['--i' as string]: 2 }}>
            <h3 className="t-paket">Sudah termasuk</h3>
            {sudahTermasuk.map((t) => (
              <p key={t} className="t-isi text-redup">
                {t}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
