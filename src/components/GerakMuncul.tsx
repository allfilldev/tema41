'use client'

import { usePathname } from 'next/navigation'
import { useLayoutEffect } from 'react'

/**
 * Gerak ringan saat elemen [data-muncul] masuk layar (sekali saja). Jalan di semua browser.
 * Tanpa JavaScript, atau dengan prefers-reduced-motion, semua konten tampil diam.
 *
 * Urutan di sini menjaga LCP: elemen yang sudah terlihat ditandai `tampil` lebih dulu,
 * baru kelas `gerak` dipasang di <html> sehingga hanya elemen di bawah layar yang disembunyikan.
 * Dijalankan ulang tiap pindah halaman (navigasi client).
 */
export function GerakMuncul() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('gerak')
      return
    }

    // Yang sudah terlihat langsung tampil (tanpa gerak), sebelum kelas `gerak` dipasang.
    let sisa = Array.from(document.querySelectorAll<HTMLElement | SVGElement>('[data-muncul]:not(.tampil)')).filter((el) => {
      const terlihat = el.getBoundingClientRect().top < window.innerHeight
      if (terlihat) el.classList.add('tampil')
      return !terlihat
    })
    root.classList.add('gerak')

    // Cek posisi sekali per frame saat scroll. Elemen yang terlewat karena gulir cepat
    // atau loncat lewat link # juga ikut ditandai, jadi tidak ada yang tertinggal tersembunyi.
    let frame = 0
    const cek = () => {
      frame = 0
      const batas = window.innerHeight * 0.9
      sisa = sisa.filter((el) => {
        if (el.getBoundingClientRect().top < batas) {
          el.classList.add('tampil')
          return false
        }
        return true
      })
      if (sisa.length === 0) lepas()
    }
    const jadwal = () => {
      if (!frame) frame = requestAnimationFrame(cek)
    }
    const lepas = () => {
      window.removeEventListener('scroll', jadwal)
      window.removeEventListener('resize', jadwal)
    }
    window.addEventListener('scroll', jadwal, { passive: true })
    window.addEventListener('resize', jadwal, { passive: true })
    jadwal()

    return () => {
      lepas()
      cancelAnimationFrame(frame)
    }
  }, [pathname])

  return null
}
