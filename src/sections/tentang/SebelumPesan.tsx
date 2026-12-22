import { tanyaJawab } from '@/content/tentang'

/** Tiga tanya jawab yang langsung terbuka (tanpa buka tutup). */
export function SebelumPesan() {
  return (
    <div className="flex flex-col gap-3">
      <h2 id="sebelum-pesan" className="t-h2" data-muncul="naik">
        Sebelum pesan
      </h2>
      <div>
        {tanyaJawab.map((t) => (
          <div key={t.tanya} className="border-b border-garis py-[18px]" data-muncul="naik">
            <h3 className="mb-1 text-lg font-bold md:text-xl">{t.tanya}</h3>
            <p className="t-isi text-redup">{t.jawab}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
