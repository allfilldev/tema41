import type { ReactNode } from 'react'
import { site } from '@/content/site'
import { teks } from '@/content/teks'
import { pesanUmum, waUrl } from '@/lib/whatsapp'
import { AfdLogo } from './AfdLogo'

function Kolom({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-base font-bold md:text-lg">{judul}</p>
      <div className="text-base text-redup-gelap md:text-[17px]">{children}</div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="gelap bg-kecap pt-10 pb-[calc(88px+env(safe-area-inset-bottom))] text-white md:pt-14 lg:pb-9">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 md:gap-10 lg:grid-cols-[1fr_1fr_0.9fr_1.3fr]">
          <Kolom judul={teks.footer.judulAdmin}>
            {site.jam.admin[0]}
            <br />
            {site.jam.admin[1]}
          </Kolom>
          <Kolom judul={teks.footer.judulDapur}>
            {site.jam.dapur[0]}
            <br />
            {site.jam.dapur[1]}
          </Kolom>
          <Kolom judul={teks.footer.judulWhatsapp}>
            <a
              href={waUrl(pesanUmum())}
              target="_blank"
              rel="noopener"
              className="text-redup-gelap underline-offset-4 hover:text-white hover:underline"
            >
              {site.kontak.whatsappTampil}
            </a>
          </Kolom>
          <Kolom judul={teks.footer.judulAlamat}>
            <address className="not-italic">{site.kontak.alamat}</address>
          </Kolom>
        </div>
        <div className="mt-8 flex flex-col items-start gap-[18px] border-t border-garis-gelap pt-6 md:mt-12 md:flex-row md:items-center md:justify-between">
          <p className="text-base text-redup-gelap">{teks.footer.catatan}</p>
          <AfdLogo className="h-9 w-[52px] text-white" />
        </div>
      </div>
    </footer>
  )
}
