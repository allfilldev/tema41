import Image from 'next/image'
import type { Paket, PaketBeku } from '@/lib/types'
import { rupiah } from '@/lib/format'
import { pesanBeku, pesanPaket, waUrl } from '@/lib/whatsapp'
import { WaButton } from './WaButton'

const fotoKelas = 'aspect-[4/3] w-full rounded-[20px] bg-abu object-cover'

type AcaraProps = {
  jenis: 'acara'
  paket: Paket
  /** Tampilkan baris isi paket (di /paket). */
  denganIsi?: boolean
  sizes: string
  /** Indeks kolom untuk stagger gerak masuk (lihat data-muncul di globals.css). */
  urutan?: number
}
type BekuProps = { jenis: 'beku'; paket: PaketBeku; sizes: string; urutan?: number }

const gerak = (urutan = 0) => ({ 'data-muncul': 'naik', style: { ['--i' as string]: urutan } })

/** Kartu Paket Acara dan Paket Beku. Tombol "Pesan" bergaris supaya tombol utama tetap menonjol. */
export function PaketCard(props: AcaraProps | BekuProps) {
  if (props.jenis === 'acara') {
    const { paket: p, denganIsi, sizes, urutan } = props
    return (
      <article className="flex flex-col gap-1.5" {...gerak(urutan)}>
        <Image src={p.foto} alt={p.nama} width={1600} height={1200} sizes={sizes} className={fotoKelas} />
        <div className="mt-2.5 flex items-baseline justify-between gap-3">
          <h3 className="t-paket">{p.nama}</h3>
          <p className="t-harga">{rupiah(p.harga)}</p>
        </div>
        <p className="t-isi text-redup">
          {p.pcs} pcs, untuk {p.orang} orang
        </p>
        {denganIsi && <p className="text-base text-redup">{p.isi}</p>}
        <div className="mt-2">
          <WaButton href={waUrl(pesanPaket(p.nama))} varian="garis" aria-label={`Pesan ${p.nama} lewat WhatsApp`}>
            Pesan
          </WaButton>
        </div>
      </article>
    )
  }

  const { paket: b, sizes, urutan } = props
  const keterangan = [`${b.pcs} pcs`, b.berat, b.adaUdang ? 'ada udang' : null].filter(Boolean).join(', ')
  return (
    <article className="flex flex-col gap-1 md:gap-1.5" {...gerak(urutan)}>
      <Image src={b.foto} alt={b.nama} width={1600} height={1200} sizes={sizes} className={fotoKelas} />
      {/* HP: nama, keterangan, harga bertumpuk. Tablet dan desktop: nama dan harga sebaris. */}
      <div className="mt-2 grid gap-1 md:mt-2.5 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline md:gap-x-3 md:gap-y-1.5">
        <h3 className="text-lg leading-tight font-bold tracking-[-0.02em] lg:text-2xl">{b.nama}</h3>
        <p className="text-base text-redup md:col-span-2 lg:text-lg">{keterangan}</p>
        <p className="text-lg font-bold whitespace-nowrap md:col-start-2 md:row-start-1 lg:text-[22px]">
          {rupiah(b.harga)}
        </p>
      </div>
      <div className="mt-2">
        <WaButton href={waUrl(pesanBeku(b.nama))} varian="garis" aria-label={`Pesan Paket Beku ${b.nama} lewat WhatsApp`}>
          Pesan
        </WaButton>
      </div>
    </article>
  )
}
