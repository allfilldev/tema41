import Image from 'next/image'
import { Section } from '@/components/Section'
import { legalitas } from '@/content/legalitas'
import { dapur } from '@/content/tentang'

/** Baris legalitas: teks saja, tanpa logo. Selama legalitas.ts kosong, tidak ada klaim apa pun. */
function BarisLegalitas() {
  const baris = [
    legalitas.halal && `Halal: ${legalitas.halal.nomor} (${legalitas.halal.penerbit})`,
    legalitas.pirt && `PIRT: ${legalitas.pirt.nomor}`,
    legalitas.bpom && `BPOM: ${legalitas.bpom.nomor}`,
  ].filter(Boolean)

  return (
    <p className="text-base text-redup">
      {baris.length > 0 ? baris.join(' · ') : 'Keterangan izin dan sertifikasi diisi pemilik usaha.'}
    </p>
  )
}

export function Dapur() {
  return (
    <Section tanpaAtas aria-label="Dapur Kukus">
      <div className="flex flex-col gap-6">
        <Image
          src={dapur.utama.foto}
          alt={dapur.utama.alt}
          width={2400}
          height={1350}
          sizes="(min-width: 1440px) 1312px, 100vw"
          data-muncul="foto"
          className="aspect-[4/3] w-full rounded-[20px] bg-abu object-cover object-[55%_50%] md:aspect-[2/1]"
        />
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
          {dapur.langkah.map((l, i) => (
            <figure key={l.judul} className="m-0" data-muncul="naik" style={{ ['--i' as string]: i }}>
              <Image
                src={l.foto}
                alt={l.alt}
                width={1600}
                height={1200}
                sizes="(min-width: 1440px) 421px, (min-width: 768px) 33vw, 100vw"
                className="aspect-[4/3] w-full rounded-[20px] bg-abu object-cover"
              />
              <figcaption className="mt-3 text-xl font-bold">{l.judul}</figcaption>
            </figure>
          ))}
        </div>
        <BarisLegalitas />
      </div>
    </Section>
  )
}
