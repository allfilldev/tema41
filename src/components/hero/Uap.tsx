/** Posisi tiap gumpalan relatif terhadap kukusan: kiri, atas, lebar (persen). */
const gumpal = [
  { left: 22, top: 18, size: 38 },
  { left: 44, top: 8, size: 42 },
  { left: 34, top: 30, size: 34 },
  { left: 56, top: 22, size: 36 },
]

/**
 * Gumpalan uap yang naik sekali dari atas makanan lalu hilang (selesai sebelum 5 detik).
 * Lingkaran radial-gradient, bukan filter blur: tidak terpotong dan ringan.
 * Hanya transform dan opacity yang dianimasikan (lihat .uap di globals.css).
 * Tidak tampil bila prefers-reduced-motion aktif. Dekoratif: aria-hidden.
 */
export function Uap() {
  return (
    <div aria-hidden="true" className="uap pointer-events-none absolute inset-0">
      {gumpal.map((g, i) => (
        <span
          key={i}
          className="uap-gumpal absolute aspect-square rounded-full"
          style={{
            left: `${g.left}%`,
            top: `${g.top}%`,
            width: `${g.size}%`,
            ['--i' as string]: i,
          }}
        />
      ))}
    </div>
  )
}
