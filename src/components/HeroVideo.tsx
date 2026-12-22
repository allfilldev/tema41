'use client'

import { useEffect, useRef, useState } from 'react'

const BATAS_DETIK = 5

type Props = { lebar: string; tegak: string }

/**
 * Video hero opsional. Dimuat setelah halaman selesai, tanpa suara, diputar sekali
 * maksimal 5 detik lalu berhenti di gambar terakhir (tanpa tombol jeda, WCAG 2.2.2).
 * Tidak dimuat bila prefers-reduced-motion aktif atau mode hemat data.
 */
export function HeroVideo({ lebar, tegak }: Props) {
  const [src, setSrc] = useState<string | null>(null)
  const [tampil, setTampil] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hemat = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (kurangiGerak || hemat) return

    const mulai = () => setSrc(window.matchMedia('(min-width: 768px)').matches ? lebar : tegak)
    if (document.readyState === 'complete') {
      mulai()
      return
    }
    window.addEventListener('load', mulai, { once: true })
    return () => window.removeEventListener('load', mulai)
  }, [lebar, tegak])

  if (!src) return null

  return (
    <video
      ref={ref}
      src={src}
      muted
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setTampil(true)}
      onTimeUpdate={() => {
        const v = ref.current
        if (v && v.currentTime >= BATAS_DETIK) v.pause()
      }}
      className={`absolute inset-0 h-full w-full object-cover object-[50%_40%] transition-opacity duration-700 md:object-center ${
        tampil ? 'opacity-100' : 'opacity-0'
      }`}
    />
  )
}
