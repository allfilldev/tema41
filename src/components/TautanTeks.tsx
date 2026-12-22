import Link from 'next/link'
import type { ReactNode } from 'react'

/** Link teks bergaris bawah ("Lihat semua paket" dan sejenisnya). */
export function TautanTeks({ href, children, luar }: { href: string; children: ReactNode; luar?: boolean }) {
  const kelas = 'inline-block py-2.5 font-semibold text-tautan underline underline-offset-[5px] hover:text-kecap'
  if (luar) {
    return (
      <a href={href} target="_blank" rel="noopener" className={kelas}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={kelas}>
      {children}
    </Link>
  )
}
