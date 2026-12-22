import type { ReactNode } from 'react'

type WaButtonProps = {
  href: string
  children: ReactNode
  /** utama: isian udang. garis: garis 1 px, untuk tombol yang berulang. */
  varian?: 'utama' | 'garis'
  /** Selebar kontainer di HP (tombol utama di hero dan penutup). */
  penuhDiHp?: boolean
  'aria-label'?: string
  className?: string
}

const kelas = {
  utama:
    'bg-udang px-[30px] py-[15px] text-lg font-bold text-kecap hover:bg-udang-tua hover:text-kecap',
  garis:
    'border border-kecap px-[26px] py-[11px] font-semibold text-kecap hover:bg-kecap hover:text-white',
}

/** Link WhatsApp biasa, dibuka di tab baru. Tidak butuh JavaScript. */
export function WaButton({ href, children, varian = 'utama', penuhDiHp, className = '', ...rest }: WaButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`${penuhDiHp ? 'flex w-full md:inline-flex md:w-auto' : 'inline-flex'} min-h-11 items-center justify-center rounded-full text-center leading-normal no-underline ${kelas[varian]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
