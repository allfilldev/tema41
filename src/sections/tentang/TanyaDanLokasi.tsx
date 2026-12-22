import { Section } from '@/components/Section'
import { Lokasi } from './Lokasi'
import { SebelumPesan } from './SebelumPesan'

/** "Sebelum pesan" dan "Ambil di dapur" bersebelahan di desktop, bertumpuk di HP. */
export function TanyaDanLokasi() {
  return (
    <Section aria-label="Sebelum pesan dan lokasi dapur">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <SebelumPesan />
        <Lokasi />
      </div>
    </Section>
  )
}
