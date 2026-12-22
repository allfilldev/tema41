import { Section } from '@/components/Section'
import { porsi } from '@/content/porsi'
import { teks } from '@/content/teks'
import { MenuPesanan } from './MenuPesanan'

export function Menu() {
  return (
    <Section id="menu" latar="abu" aria-labelledby="judul-menu">
      <div className="flex flex-col gap-8 lg:gap-10">
        <div className="flex max-w-[720px] flex-col gap-3" data-muncul="naik">
          <h2 id="judul-menu" className="t-h2">
            {teks.menu.judul}
          </h2>
          <p className="t-pengantar text-redup">{teks.menu.pengantar}</p>
        </div>
        <MenuPesanan porsi={porsi} />
      </div>
    </Section>
  )
}
