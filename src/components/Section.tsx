import type { ReactNode } from 'react'

type Latar = 'putih' | 'abu' | 'kecap'

const latarKelas: Record<Latar, string> = {
  putih: 'bg-white text-kecap',
  abu: 'bg-abu text-kecap',
  kecap: 'gelap bg-kecap text-white',
}

type SectionProps = {
  children: ReactNode
  latar?: Latar
  id?: string
  /** Hilangkan jarak atas, untuk section yang menyambung dari section sebelumnya. */
  tanpaAtas?: boolean
  /** Ganti seluruh kelas jarak atas bawah bila canvas memakai jarak khusus. */
  jarak?: string
  className?: string
  'aria-labelledby'?: string
}

/** Jarak section (64 px HP, 88 px desktop) dan latar. Isi dibungkus `Kontainer`. */
export function Section({ children, latar = 'putih', id, tanpaAtas, jarak, className = '', ...rest }: SectionProps) {
  return (
    <section id={id} className={`${latarKelas[latar]} ${jarak ?? (tanpaAtas ? 'pb-section' : 'py-section')} ${className}`} {...rest}>
      <Kontainer>{children}</Kontainer>
    </section>
  )
}

/** Lebar maksimal 1312 px, jarak sisi 20 px di HP dan 64 px di desktop. */
export function Kontainer({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16 ${className}`}>{children}</div>
}
