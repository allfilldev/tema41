import { getImageProps } from 'next/image'
import { site } from '@/content/site'
import { HeroVideo } from './HeroVideo'

/**
 * Foto hero dengan dua komposisi: `lebar` untuk >= 768 px, `tegak` untuk HP.
 * Memakai <picture> supaya HP tidak mengunduh keduanya.
 * Bila `site.hero.video` diisi, video dimuat di atas foto setelah halaman siap (PRD 9.3).
 */
export function HeroMedia() {
  const { alt, lebar, tegak, video } = site.hero
  const umum = { alt, fill: true, priority: true, quality: 70, sizes: '100vw' } as const

  const {
    props: { srcSet: srcLebar },
  } = getImageProps({ ...umum, src: lebar })
  const {
    props: { srcSet: srcTegak, ...img },
  } = getImageProps({ ...umum, src: tegak })

  return (
    <div className="relative h-[440px] overflow-hidden bg-kecap md:absolute md:inset-0 md:h-auto">
      <picture>
        <source media="(min-width: 768px)" srcSet={srcLebar} />
        <source media="(max-width: 767.98px)" srcSet={srcTegak} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt ada di dalam `img` dari getImageProps */}
        <img {...img} fetchPriority="high" loading="eager" className="object-cover object-[50%_40%] md:object-center" />
      </picture>
      {video && <HeroVideo lebar={video.lebar} tegak={video.tegak} />}
    </div>
  )
}
