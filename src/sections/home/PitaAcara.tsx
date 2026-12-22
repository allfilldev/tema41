import Image from 'next/image'
import Link from 'next/link'
import { Kontainer } from '@/components/Section'
import { paket } from '@/content/paket'
import { teks } from '@/content/teks'
import { hargaTermurah, isi, rupiah } from '@/lib/format'

const t = teks.pitaAcara

/** Foto hidangan acara (tampah dan box styrofoam). Dekoratif: isi pesannya ada di teks. */
function FotoAcara({ sizes, className }: { sizes: string; className: string }) {
  return <Image src="/images/acara/latar.webp" alt="" width={2400} height={1350} sizes={sizes} className={className} />
}

/** Pesanan banyak orang dialihkan ke katalog /paket. Angka dihitung dari paket.ts. */
export function PitaAcara() {
  const orang = paket.map((p) => p.orang)
  const ringkas = isi(t.ringkasan, { orangMin: Math.min(...orang), orangMaks: Math.max(...orang), hargaMulai: rupiah(hargaTermurah(paket)) })
  return (
    <section aria-labelledby="pita-acara" className="gelap relative isolate overflow-hidden bg-kecap pt-section text-white xl:pb-section">
      {/* Desktop lebar: foto di kanan, tepi kiri memudar ke warna pita. Meja di foto lebih terang dari
          warna pita, jadi seluruh foto juga sedikit digelapkan. */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] xl:block">
        <FotoAcara sizes="58vw" className="h-full w-full object-cover object-right" />
        <div className="absolute inset-0 bg-linear-to-r from-kecap via-kecap/40 via-35% to-kecap/10" />
      </div>

      <Kontainer>
        <div className="flex flex-col gap-8 xl:max-w-[580px]" data-muncul="naik">
          <div className="flex flex-col gap-4">
            <h2 id="pita-acara" className="t-h2">
              {t.judul}
            </h2>
            <p className="t-pengantar text-redup-gelap">{ringkas}</p>
            <ul className="mt-1 flex list-none flex-wrap gap-2 p-0">
              {paket.map((p) => (
                <li key={p.slug}>
                  <Link
                    href="/paket#acara"
                    className="inline-flex min-h-11 items-center rounded-full border border-garis-gelap bg-kecap/60 px-4 text-base text-white no-underline hover:border-white hover:text-white"
                  >
                    {isi(t.chip, { paket: p.nama.replace('Paket ', ''), orang: p.orang })}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Link
              href="/paket"
              className="flex min-h-11 w-full items-center justify-center rounded-full bg-udang px-[30px] py-[15px] text-lg font-bold text-kecap no-underline hover:bg-udang-tua hover:text-kecap md:inline-flex md:w-auto"
            >
              {t.tombol}
            </Link>
          </div>
        </div>
      </Kontainer>

      {/* HP dan tablet: foto sebagai pita gambar di bawah konten, tepi atas memudar ke warna pita. */}
      <div aria-hidden="true" className="relative mt-10 h-[240px] md:h-[340px] xl:hidden">
        <FotoAcara sizes="100vw" className="h-full w-full object-cover object-[78%_50%]" />
        <div className="absolute inset-0 bg-linear-to-b from-kecap via-kecap/10 via-40% to-kecap/20" />
      </div>
    </section>
  )
}
