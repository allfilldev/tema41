import { PaketCard } from '@/components/PaketCard'
import { Section } from '@/components/Section'
import { beku, bekuPanaskan, bekuSimpan } from '@/content/beku'

export function PaketBeku() {
  return (
    <Section id="beku" latar="abu" aria-labelledby="judul-beku">
      <div className="flex flex-col gap-7">
        <h2 id="judul-beku" className="t-h2" data-muncul="naik">
          Paket Beku
        </h2>
        <p className="t-isi text-redup" data-muncul="naik">
          {bekuSimpan}
        </p>
        <div className="grid grid-cols-2 items-start gap-x-3.5 gap-y-7 md:gap-7 lg:grid-cols-4">
          {beku.map((b, i) => (
            <PaketCard key={b.slug} jenis="beku" paket={b} urutan={i % 4} sizes="(min-width: 1440px) 307px, (min-width: 1024px) 25vw, 50vw" />
          ))}
        </div>
        <p className="t-isi text-redup" data-muncul="naik">
          <strong className="text-kecap">Cara memanaskan:</strong> {bekuPanaskan}
        </p>
      </div>
    </Section>
  )
}
