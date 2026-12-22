import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Section } from '@/components/Section'
import { TautanTeks } from '@/components/TautanTeks'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Halaman tidak ditemukan',
}

export default function TidakAda() {
  return (
    <>
      <Header />
      <main id="isi">
        <Section jarak="pt-10 pb-20 md:pt-20 md:pb-32">
          <div className="flex max-w-[720px] flex-col gap-4">
            <h1 className="t-h1">Kukusan yang ini kosong.</h1>
            <p className="t-pengantar text-redup">Halaman yang Anda cari sudah pindah atau tidak ada.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <LinkUtama />
              <TautanTeks href="/">Ke beranda</TautanTeks>
            </div>
          </div>
        </Section>
      </main>
    </>
  )
}

/** "Lihat paket": bentuk tombol utama, tetapi link internal (bukan WhatsApp). */
function LinkUtama() {
  return (
    <Link
      href="/paket"
      className="inline-flex min-h-11 items-center justify-center rounded-full bg-udang px-[30px] py-[15px] text-lg font-bold text-kecap no-underline hover:bg-udang-tua hover:text-kecap"
    >
      Lihat paket
    </Link>
  )
}
