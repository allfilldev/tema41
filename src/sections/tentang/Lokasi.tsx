import { Peta } from '@/components/Peta'
import { TautanTeks } from '@/components/TautanTeks'
import { site } from '@/content/site'

export function Lokasi() {
  return (
    <div className="flex flex-col gap-4">
      <h2 id="ambil-di-dapur" className="t-h2" data-muncul="naik">
        Ambil di dapur
      </h2>
      <Peta />
      <address className="t-isi text-redup not-italic">{site.kontak.alamat}</address>
      <div>
        <TautanTeks href={site.kontak.maps} luar>
          Buka di Google Maps
        </TautanTeks>
      </div>
    </div>
  )
}
