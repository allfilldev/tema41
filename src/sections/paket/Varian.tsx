import Image from 'next/image'
import { Section } from '@/components/Section'
import { alergi, varian } from '@/content/varian'

export function Varian() {
  return (
    <Section id="varian" aria-labelledby="judul-varian">
      <div className="flex flex-col gap-7 lg:gap-9">
        <h2 id="judul-varian" className="t-h2" data-muncul="naik">
          Isi kukusannya
        </h2>
        <ul className="grid list-none grid-cols-2 gap-x-3.5 gap-y-[22px] p-0 md:grid-cols-4 md:gap-6 lg:grid-cols-7">
          {varian.map((v, i) => (
            <li key={v.nama} data-muncul="pop" style={{ ['--i' as string]: i % 7 }}>
              <Image
                src={v.foto}
                alt={v.nama}
                width={1000}
                height={1000}
                sizes="(min-width: 1440px) 167px, (min-width: 1024px) 14vw, (min-width: 768px) 25vw, 50vw"
                className="aspect-square w-full rounded-2xl bg-abu object-cover"
              />
              <strong className="mt-2.5 block text-[17px] leading-tight lg:text-lg">{v.nama}</strong>
              <span className="text-base text-redup">{v.label}</span>
            </li>
          ))}
        </ul>
        {/* Kotak alergi: wajib ada dan tidak boleh dipersingkat (PRD 7.3). */}
        <p data-muncul="naik" className="rounded-xl bg-udang-tipis px-4 py-3 text-base text-kecap">
          <strong>Alergi?</strong> {alergi}
        </p>
      </div>
    </Section>
  )
}
