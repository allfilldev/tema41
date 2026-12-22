import { Kontainer } from '@/components/Section'
import { teks } from '@/content/teks'
import { contohUlasan, ulasan } from '@/content/ulasan'
import { isi } from '@/lib/format'
import type { Ulasan } from '@/lib/types'

/** Warna avatar inisial, dari palet Kukus (semua lolos kontras dengan teks putih). */
const warnaAvatar = ['#5A2A1C', '#241310', '#5F5350', '#7A3B2A', '#5B4743']

function Bintang({ n }: { n: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-4" fill={i <= n ? '#E8A200' : '#E3E4E8'}>
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  )
}

function Kartu({ u, i }: { u: Ulasan; i: number }) {
  return (
    <figure className="m-0 flex h-full w-[280px] shrink-0 flex-col gap-3 rounded-2xl border border-garis bg-white p-5 md:w-[340px]">
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-base font-bold text-white"
          style={{ backgroundColor: warnaAvatar[i % warnaAvatar.length] }}
        >
          {u.nama.charAt(0)}
        </span>
        <span className="flex flex-col">
          <span className="text-base leading-tight font-bold">{u.nama}</span>
          <span className="text-base leading-tight text-redup">{u.waktu}</span>
        </span>
      </figcaption>
      <div className="flex items-center gap-2">
        <Bintang n={u.bintang} />
        <span className="sr-only">{isi(teks.ulasan.labelBintang, { bintang: u.bintang })}</span>
        {u.menu && <span className="text-base text-redup">· {u.menu}</span>}
      </div>
      <blockquote className="m-0 line-clamp-5 text-base leading-relaxed text-kecap">{u.teks}</blockquote>
    </figure>
  )
}

/**
 * Ulasan pelanggan berjalan dari kanan ke kiri (CSS), berhenti saat di-hover (di HP: saat kartu disentuh)
 * atau saat ada fokus keyboard di dalamnya. Dengan reduced motion: deret yang digeser manual.
 * Daftar digandakan untuk putaran tanpa jeda; salinan kedua aria-hidden.
 */
export function UlasanPelanggan() {
  const durasi = `${ulasan.length * 7}s`
  return (
    <section id="ulasan" aria-labelledby="judul-ulasan" className="ulasan py-section overflow-hidden bg-white">
      <Kontainer>
        <div data-muncul="naik">
          <div className="flex max-w-[720px] flex-col gap-3">
            <h2 id="judul-ulasan" className="t-h2">
              {teks.ulasan.judul}
            </h2>
            <p className="t-pengantar text-redup">
              {teks.ulasan.pengantar}
              {contohUlasan && <span className="mt-1 block text-base">{teks.ulasan.keteranganContoh}</span>}
            </p>
          </div>
        </div>
      </Kontainer>

      <div className="ulasan-bingkai mt-8 md:mt-10" style={{ ['--durasi' as string]: durasi }}>
        <ul className="ulasan-jalur flex w-max list-none items-stretch gap-4 p-0 md:gap-5" aria-label="Ulasan pelanggan">
          {ulasan.map((u, i) => (
            <li key={u.nama + i} className="flex">
              <Kartu u={u} i={i} />
            </li>
          ))}
          {ulasan.map((u, i) => (
            <li key={'salinan-' + u.nama + i} className="ulasan-salinan flex" aria-hidden="true">
              <Kartu u={u} i={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
