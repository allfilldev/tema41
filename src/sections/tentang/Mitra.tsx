import Image from 'next/image'
import { Section } from '@/components/Section'
import { WaButton } from '@/components/WaButton'
import { mitra } from '@/content/tentang'
import { pesanMitra, waUrl } from '@/lib/whatsapp'

export function Mitra() {
  return (
    <Section id="mitra" latar="abu" aria-labelledby="judul-mitra">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-20">
        <Image
          src={mitra.foto}
          alt={mitra.alt}
          width={1920}
          height={1080}
          sizes="(min-width: 1440px) 616px, (min-width: 768px) 50vw, 100vw"
          data-muncul="foto"
          className="aspect-[4/3] w-full rounded-[20px] bg-abu object-cover object-[78%_50%] md:aspect-video"
        />
        <div className="flex flex-col gap-4" data-muncul="naik">
          <h2 id="judul-mitra" className="t-h2">
            {mitra.judul}
          </h2>
          <p className="t-isi text-redup">{mitra.teks}</p>
          <div>
            <WaButton href={waUrl(pesanMitra())} varian="garis" aria-label="Tanya harga mitra lewat WhatsApp">
              Tanya harga mitra
            </WaButton>
          </div>
        </div>
      </div>
    </Section>
  )
}
