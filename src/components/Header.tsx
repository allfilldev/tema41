import Link from 'next/link'
import { teks } from '@/content/teks'
import { pesanUmum, waUrl } from '@/lib/whatsapp'

type HeaderProps = {
  /** foto: teks putih, menumpang di atas foto hero. */
  tone?: 'terang' | 'foto'
  active?: '' | 'menu' | 'paket' | 'tentang'
}

const menu = [
  { key: 'menu', label: teks.header.menu, labelHp: teks.header.menuHp, href: '/#menu' },
  { key: 'paket', label: teks.header.paket, labelHp: teks.header.paket, href: '/paket' },
  { key: 'tentang', label: teks.header.tentang, labelHp: teks.header.tentangHp, href: '/tentang' },
] as const

/** Header per halaman (bukan di layout) karena tone dan menu aktif berbeda. Tidak menempel saat digulir. */
export function Header({ tone = 'terang', active = '' }: HeaderProps) {
  const foto = tone === 'foto'
  const warna = foto ? 'text-white hover:text-white' : 'text-kecap hover:text-kecap'

  return (
    <header
      className={
        foto
          ? 'gelap absolute inset-x-0 top-0 z-10 bg-linear-to-b from-kecap/85 to-kecap/0 md:bg-none'
          : 'relative bg-white'
      }
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2 md:px-10 md:py-5 lg:px-16">
        <Link
          href="/"
          className={`text-[26px] font-extrabold tracking-[-0.04em] no-underline md:text-[30px] ${warna}`}
        >
          Kukus
        </Link>
        <nav aria-label="Utama" className="flex items-center gap-5 md:gap-10">
          {menu.map((m) => {
            const aktif = active === m.key
            return (
              <Link
                key={m.key}
                href={m.href}
                aria-current={aktif ? 'page' : undefined}
                className={`border-b-2 pt-3 pb-2 text-base font-semibold whitespace-nowrap no-underline md:py-2 md:text-lg ${warna} ${
                  aktif ? 'border-current' : 'border-transparent hover:border-current/40'
                }`}
              >
                {/* Label pendek di HP supaya header muat satu baris. */}
                <span className="md:hidden">{m.labelHp}</span>
                <span className="hidden md:inline">{m.label}</span>
              </Link>
            )
          })}
          <a
            href={waUrl(pesanUmum())}
            target="_blank"
            rel="noopener"
            className={`hidden min-h-11 items-center rounded-full border px-6 text-[17px] font-semibold no-underline md:inline-flex ${
              foto
                ? 'border-white text-white hover:bg-white hover:text-kecap'
                : 'border-kecap text-kecap hover:bg-kecap hover:text-white'
            }`}
          >
            {teks.header.whatsapp}
          </a>
        </nav>
      </div>
    </header>
  )
}
