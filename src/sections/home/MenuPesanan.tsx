'use client'

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import { teks } from '@/content/teks'
import { isi, rupiah } from '@/lib/format'
import type { BarisPesanan, Porsi } from '@/lib/types'
import { pesanKeranjang, pesanPorsi, waUrl } from '@/lib/whatsapp'

type Item = { kunci: string; nama: string; isi: string; harga: number; foto: string; alt: string; waCadangan: string }
type Jumlah = Record<string, number>

const tk = teks.menu.kartu
const tp = teks.menu.panel
const tb = teks.menu.barHp

/**
 * Menu per porsi dengan keranjang mini (docs/design-plan.md, "Rombak Beranda"). Beranda hanya untuk
 * pesanan satu orang; Paket Beku dan Paket Acara ada di /paket.
 * Pilih beberapa menu, atur jumlahnya, lalu satu pesan WhatsApp berisi daftar dan total.
 * Tanpa JavaScript, tiap kartu tetap punya link WhatsApp untuk menu itu saja (.tanpa-js).
 */
export function MenuPesanan({ porsi }: { porsi: Porsi[] }) {
  const semua: Item[] = porsi.map((p) => ({
    kunci: `porsi:${p.slug}`,
    nama: p.nama,
    isi: p.isi,
    harga: p.harga,
    foto: p.foto,
    alt: p.alt,
    waCadangan: waUrl(pesanPorsi(p.nama)),
  }))

  const [jumlah, setJumlah] = useState<Jumlah>({})
  const ubah = (kunci: string, delta: number) =>
    setJumlah((j) => {
      const n = Math.max(0, Math.min(99, (j[kunci] ?? 0) + delta))
      const baru = { ...j }
      if (n === 0) delete baru[kunci]
      else baru[kunci] = n
      return baru
    })

  const baris = semua.filter((i) => jumlah[i.kunci])
  const totalItem = baris.reduce((n, i) => n + jumlah[i.kunci], 0)
  const totalHarga = baris.reduce((n, i) => n + jumlah[i.kunci] * i.harga, 0)
  const pesan = useMemo(
    () => pesanKeranjang(baris.map<BarisPesanan>((i) => ({ nama: i.nama, jumlah: jumlah[i.kunci], harga: i.harga }))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [jumlah],
  )

  // Panel HP: <dialog> asli (fokus terkunci, Esc menutup).
  const dialog = useRef<HTMLDialogElement>(null)
  const bukaPanel = () => dialog.current?.showModal()
  const tutupPanel = () => dialog.current?.close()
  useEffect(() => {
    if (totalItem === 0) tutupPanel()
  }, [totalItem])

  const panel = (diDialog: boolean) => (
    <Panel
      baris={baris}
      jumlah={jumlah}
      ubah={ubah}
      totalHarga={totalHarga}
      waHref={waUrl(pesan)}
      tutup={diDialog ? tutupPanel : undefined}
    />
  )

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
      <ul className="grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 md:gap-5">
        {semua.map((item, i) => (
          <li key={item.kunci} data-muncul="naik" style={{ ['--i' as string]: i % 3 }}>
            <Kartu item={item} n={jumlah[item.kunci] ?? 0} ubah={ubah} />
          </li>
        ))}
      </ul>

      {/* Desktop: panel menempel di kanan. */}
      <aside aria-label={tp.judul} className="dengan-js sticky top-6 hidden lg:block">
        {panel(false)}
      </aside>

      {/* HP dan tablet: bar bawah, panel naik dari bawah. */}
      <div
        className="bar-pesanan dengan-js fixed inset-x-0 bottom-0 z-40 border-t border-garis bg-white px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(36_19_16/0.08)] lg:hidden"
        data-tampil={totalItem > 0}
        aria-hidden={totalItem === 0}
        inert={totalItem === 0 || undefined}
      >
        <div className="mx-auto flex max-w-[640px] items-center justify-between gap-4">
          <p className="text-base">
            <span key={totalItem} className="angka-pop inline-block font-bold">
              {isi(tb.jumlahItem, { jumlah: totalItem })}
            </span>
            <span className="text-redup"> · </span>
            <span className="font-bold">{rupiah(totalHarga)}</span>
          </p>
          <button
            type="button"
            onClick={bukaPanel}
            className="inline-flex min-h-11 items-center rounded-full bg-udang px-6 font-bold text-kecap transition-colors duration-150 hover:bg-udang-tua"
          >
            {tb.tombol}
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={tp.judul}
        className="panel-hp m-0 mt-auto max-h-[85dvh] w-full max-w-none rounded-t-[20px] bg-white p-0 text-kecap backdrop:bg-kecap/50 lg:hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) tutupPanel()
        }}
      >
        <div className="px-5 pt-5 pb-[calc(20px+env(safe-area-inset-bottom))]">{panel(true)}</div>
      </dialog>
    </div>
  )
}

function Kartu({ item, n, ubah }: { item: Item; n: number; ubah: (kunci: string, delta: number) => void }) {
  return (
    <article className={`flex h-full flex-col rounded-[20px] bg-white p-3 transition-shadow duration-150 md:p-4 ${n > 0 ? 'ring-2 ring-kecap' : ''}`}>
      <Image
        src={item.foto}
        alt={item.alt}
        width={1200}
        height={1200}
        sizes="(min-width: 1024px) 280px, (min-width: 768px) 30vw, 46vw"
        className="aspect-square w-full object-contain"
      />
      <h4 className="mt-3 text-[17px] leading-tight font-bold tracking-[-0.01em] md:text-lg">{item.nama}</h4>
      <p className="mt-1 text-base leading-snug text-redup">{item.isi}</p>
      <p className="mt-auto pt-3 text-lg font-bold">{rupiah(item.harga)}</p>

      <div className="mt-2">
        {/* Tanpa JavaScript: link WhatsApp untuk menu ini saja. */}
        <a
          href={item.waCadangan}
          target="_blank"
          rel="noopener"
          aria-label={isi(tk.labelPesanTanpaJs, { menu: item.nama })}
          className="tanpa-js min-h-11 w-full items-center justify-center rounded-full border border-kecap font-semibold text-kecap no-underline"
        >
          {tk.tombolPesanTanpaJs}
        </a>
        <div className="dengan-js">
          {n === 0 ? (
            <button
              type="button"
              onClick={() => ubah(item.kunci, 1)}
              aria-label={isi(tk.labelTambah, { menu: item.nama })}
              className="flex min-h-11 w-full items-center justify-center rounded-full border border-kecap font-semibold text-kecap transition-colors duration-150 hover:bg-kecap hover:text-white"
            >
              {tk.tombolTambah}
            </button>
          ) : (
            <Stepper nama={item.nama} n={n} kurang={() => ubah(item.kunci, -1)} tambah={() => ubah(item.kunci, 1)} />
          )}
        </div>
      </div>
    </article>
  )
}

function Stepper({ nama, n, kurang, tambah }: { nama: string; n: number; kurang: () => void; tambah: () => void }) {
  const tombol =
    'flex size-11 shrink-0 items-center justify-center rounded-full text-xl font-bold transition-colors duration-150'
  return (
    <div className="flex items-center justify-between gap-2 rounded-full bg-abu p-0">
      <button type="button" onClick={kurang} aria-label={isi(tk.labelKurangiSatu, { menu: nama })} className={`${tombol} text-kecap hover:bg-garis`}>
        <span aria-hidden="true">−</span>
      </button>
      <span className="min-w-6 text-center text-lg font-bold" aria-live="polite" aria-label={`${n} ${nama}`}>
        <span key={n} className="angka-pop inline-block">
          {n}
        </span>
      </span>
      <button type="button" onClick={tambah} aria-label={isi(tk.labelTambahSatu, { menu: nama })} className={`${tombol} bg-kecap text-white hover:bg-tautan`}>
        <span aria-hidden="true">+</span>
      </button>
    </div>
  )
}

function Panel({
  baris,
  jumlah,
  ubah,
  totalHarga,
  waHref,
  tutup,
}: {
  baris: Item[]
  jumlah: Jumlah
  ubah: (kunci: string, delta: number) => void
  totalHarga: number
  waHref: string
  tutup?: () => void
}) {
  const kosong = baris.length === 0
  return (
    <div className="flex flex-col gap-4 rounded-[20px] bg-white lg:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="t-paket">{tp.judul}</h3>
        {tutup && (
          <button
            type="button"
            onClick={tutup}
            className="inline-flex min-h-11 items-center rounded-full px-3 font-semibold text-tautan underline underline-offset-4"
          >
            {tp.tutup}
          </button>
        )}
      </div>

      {kosong ? (
        <p className="text-base text-redup">{tp.kosong}</p>
      ) : (
        <ul className="flex max-h-[50dvh] list-none flex-col gap-3 overflow-y-auto p-0 lg:max-h-[46vh]">
          {baris.map((i) => (
            <li key={i.kunci} className="baris-masuk flex flex-col gap-2 border-b border-garis pb-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-base leading-snug font-semibold">{i.nama}</span>
                <span className="text-base font-bold whitespace-nowrap">{rupiah(jumlah[i.kunci] * i.harga)}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-base text-redup">{isi(tp.hargaSatuan, { harga: rupiah(i.harga) })}</span>
                <div className="w-[136px]">
                  <Stepper nama={i.nama} n={jumlah[i.kunci]} kurang={() => ubah(i.kunci, -1)} tambah={() => ubah(i.kunci, 1)} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-baseline justify-between gap-3 border-t border-garis pt-4">
        <span className="text-base font-semibold">{tp.total}</span>
        <span className="text-2xl font-bold">{rupiah(totalHarga)}</span>
      </div>
      <p className="-mt-2 text-right text-base text-redup">{tp.ongkir}</p>

      {kosong ? (
        <span
          aria-disabled="true"
          className="flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-abu px-6 text-lg font-bold text-redup"
        >
          {tp.tombolKirim}
        </span>
      ) : (
        <a
          href={waHref}
          target="_blank"
          rel="noopener"
          className="flex min-h-12 w-full items-center justify-center rounded-full bg-udang px-6 text-lg font-bold text-kecap no-underline transition-colors duration-150 hover:bg-udang-tua hover:text-kecap"
        >
          {tp.tombolKirim}
        </a>
      )}
      <p className="text-base text-redup">{tp.catatan}</p>
    </div>
  )
}
