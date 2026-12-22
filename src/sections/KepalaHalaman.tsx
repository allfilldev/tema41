import type { ReactNode } from 'react'
import { Section } from '@/components/Section'

/** Judul halaman (H1) dan pengantar untuk /paket dan /tentang. */
export function KepalaHalaman({ judul, children, lebar }: { judul: string; children: ReactNode; lebar?: boolean }) {
  return (
    <Section jarak="pt-7 pb-9 md:pt-14 md:pb-12 lg:pb-14">
      <div className={`flex flex-col gap-3.5 ${lebar ? '' : 'max-w-[900px]'}`}>
        <h1 className="t-h1">{judul}</h1>
        <p className="t-pengantar text-redup">{children}</p>
      </div>
    </Section>
  )
}
