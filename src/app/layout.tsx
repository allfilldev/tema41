import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Footer } from '@/components/Footer'
import { GerakMuncul } from '@/components/GerakMuncul'
import { ShowcaseCTA } from '@/components/ShowcaseCTA'
import { site } from '@/content/site'
import { teks } from '@/content/teks'
import { redditSans } from '@/fonts'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: teks.meta.judul, template: '%s · Kukus' },
  description: teks.meta.deskripsi,
  // Usaha fiktif untuk demo tema: jangan diindeks.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: site.nama,
    images: [{ url: site.hero.lebar, width: 1920, height: 1080, alt: site.hero.alt }],
  },
}

export const viewport: Viewport = {
  themeColor: '#241310',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={redditSans.variable} suppressHydrationWarning>
      <head>
        {/* Penanda JavaScript aktif: kontrol pesanan tampil, link cadangan disembunyikan (.dengan-js / .tanpa-js). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh antialiased">
        <a
          href="#isi"
          className="sr-only z-50 rounded-full bg-kecap px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:outline-white"
        >
          Lewati ke isi
        </a>
        {children}
        <Footer />
        <ShowcaseCTA />
        <GerakMuncul />
      </body>
    </html>
  )
}
