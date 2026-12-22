/**
 * Peta ilustrasi lokasi dapur. Sengaja tanpa nama jalan: lokasi sebenarnya lewat link Google Maps.
 * Warna abu dan kecap saja, satu pin.
 */
export function Peta() {
  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-labelledby="peta-judul"
        className="block aspect-video w-full rounded-[20px] bg-abu"
      >
        <title id="peta-judul">Peta ilustrasi lokasi dapur Kukus di Banyumanik, Semarang</title>
        {/* Blok bangunan */}
        <g fill="#E3E4E8">
          <rect x="36" y="34" width="132" height="86" rx="10" />
          <rect x="36" y="150" width="96" height="70" rx="10" />
          <rect x="36" y="250" width="132" height="80" rx="10" />
          <rect x="214" y="34" width="150" height="62" rx="10" />
          <rect x="400" y="34" width="96" height="104" rx="10" />
          <rect x="528" y="34" width="80" height="104" rx="10" />
          <rect x="214" y="250" width="70" height="80" rx="10" />
          <rect x="420" y="250" width="188" height="80" rx="10" />
          <rect x="530" y="168" width="78" height="52" rx="10" />
        </g>
        {/* Area hijau, tetap dalam palet abu */}
        <path d="M168 150 h0 q40 -6 30 40 t-30 34 h-12 v-74 z" fill="#DDDFE4" />
        {/* Jalan */}
        <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 135 H640" strokeWidth="18" />
          <path d="M190 0 V360" strokeWidth="18" />
          <path d="M190 235 H640" strokeWidth="12" />
          <path d="M384 0 V235" strokeWidth="12" />
          <path d="M0 235 H190" strokeWidth="8" />
          <path d="M512 0 V135" strokeWidth="8" />
          <path d="M300 235 Q330 300 400 360" strokeWidth="8" />
        </g>
        {/* Pin */}
        <g transform="translate(300 182)">
          <g data-muncul="pin">
          <ellipse cx="0" cy="22" rx="14" ry="5" fill="#241310" opacity="0.18" />
          <path d="M0 22 C-6 10 -20 0 -20 -14 a20 20 0 0 1 40 0 C20 0 6 10 0 22 Z" fill="#241310" />
          <circle cx="0" cy="-14" r="7" fill="#FFFFFF" />
          <g transform="translate(28 -40)">
            <rect width="196" height="44" rx="22" fill="#241310" />
            <text x="98" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="inherit">
              Kukus, Banyumanik
            </text>
          </g>
          </g>
        </g>
      </svg>
      <figcaption className="mt-2 text-base text-redup">Peta ilustrasi</figcaption>
    </figure>
  )
}
