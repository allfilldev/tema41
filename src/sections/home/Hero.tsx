import Image from 'next/image'
import { Uap } from '@/components/hero/Uap'
import { Kontainer } from '@/components/Section'
import Link from 'next/link'
import { teks } from '@/content/teks'

const t = teks.hero

/**
 * Hero hanya memamerkan produk: satu judul, satu kalimat, satu tombol ke menu. Jangan menambah aksi lain.
 * Satu momen gerak saat halaman dimuat (docs/design-plan.md): baris judul naik dari balik tirai,
 * kukusan diletakkan sambil berputar, lalu uap naik sekali. Semua CSS, berjalan sejak paint pertama
 * tanpa menunggu JavaScript, dan langsung di keadaan akhir bila prefers-reduced-motion aktif.
 */
export function Hero() {
  return (
    <section className="gelap relative isolate overflow-hidden bg-kecap text-white lg:h-[760px]">
      <div aria-hidden="true" className="hero-serat absolute inset-0 -z-10" />
      {/* Pola doodle dimsum (SVG), dipudarkan di area judul supaya teks tetap terbaca. */}
      <div aria-hidden="true" className="hero-pola absolute inset-0 -z-10" />

      {/* Panggung kukusan. HP dan tablet: kukusan utuh di atas teks. Desktop: di kanan, terpotong bawah. */}
      <div className="relative h-[calc(min(92vw,420px)+80px)] md:h-[560px] lg:absolute lg:inset-0 lg:h-auto">
        <Kontainer className="relative h-full">
          <div className="absolute top-16 left-1/2 w-[min(92vw,420px)] -translate-x-1/2 md:top-[88px] md:w-[440px] lg:top-[96px] lg:left-[640px] lg:w-[620px] lg:translate-x-0 xl:w-[760px]">
            <Image
              src="/images/kukusan.webp"
              alt={t.altFoto}
              width={1400}
              height={1400}
              priority
              quality={70}
              sizes="(min-width: 1280px) 760px, (min-width: 1024px) 620px, (min-width: 768px) 440px, 92vw"
              className="hero-kukusan block h-auto w-full"
            />
            <Uap />
          </div>
        </Kontainer>
      </div>

      <Kontainer className="relative lg:absolute lg:inset-x-0 lg:bottom-[60px]">
        <div className="flex flex-col gap-[18px] pt-2 pb-9 md:max-w-[600px] md:pb-14 lg:max-w-[560px] lg:p-0">
          <h1 className="t-h1">
            {t.judulBaris.map((baris, i) => (
              <span key={baris} className="-my-[0.08em] block overflow-hidden py-[0.08em]">
                <span className="hero-baris block" style={{ ['--i' as string]: i }}>
                  {baris}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-sekunder text-[17px] text-redup-gelap md:text-xl lg:text-white" style={{ ['--i' as string]: 0 }}>
            {t.pengantar}
          </p>
          <div className="hero-sekunder" style={{ ['--i' as string]: 1 }}>
            <Link
              href="/#menu"
              className="flex min-h-11 w-full items-center justify-center rounded-full bg-udang px-[30px] py-[15px] text-lg font-bold text-kecap no-underline hover:bg-udang-tua hover:text-kecap md:inline-flex md:w-auto"
            >
              {t.tombol}
            </Link>
          </div>
        </div>
      </Kontainer>
    </section>
  )
}
