# Kukus

Tema showcase All Fill Dev kategori Company Profile: website dapur dimsum rumahan di Semarang dengan brand fiktif **Kukus**. Tiga halaman statis, semua pemesanan lewat WhatsApp dengan pesan yang sudah terisi.

Acuan: `docs/PRD.md` (sumber kebenaran), artboard canvas di `docs/canvas/`, tangkapan layar di `docs/screenshots/`.

## Stack

- Next.js 15.5 (App Router), semua halaman dibuat statis saat build
- React 19, TypeScript 5.9 (jangan TypeScript 7)
- Tailwind CSS 4, token warna di blok `@theme` pada `src/app/globals.css`
- Reddit Sans variable, self-host lewat `next/font/local` (`src/fonts`)
- `next/image` untuk semua foto
- pnpm 10, produksi dengan `next start` di pm2

Tanpa library UI, animasi, ikon, atau state.

## Jalankan

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # wajib lolos tanpa error dan peringatan
pnpm start -p 3000
```

## Halaman

| Route      | Isi                                                                      |
| ---------- | ------------------------------------------------------------------------ |
| `/`        | Hero, menu per porsi dengan keranjang mini (`#menu`), pita Paket Acara, ulasan pelanggan berjalan, penutup |
| `/paket`   | Paket Acara (`#acara`), Paket Beku (`#beku`), Isi kukusannya (`#varian`) |
| `/tentang` | Dapur, Mitra (`#mitra`), Sebelum pesan, Ambil di dapur                   |
| 404        | "Kukusan yang ini kosong."                                               |

Situs demo memakai `noindex` (metadata dan `robots.txt`).

## Ubah konten

Semua teks yang bisa berubah ada di `src/content/`. Mengubah satu nilai langsung mengubah semua tempat yang menampilkannya.

**Teks Beranda ada di satu file: `src/content/beranda.json`.** Isinya hero, menu dan harga porsi, panel pesanan, pita acara, ulasan, penutup, label header dan footer, serta teks pesan WhatsApp keranjang. Kata dalam kurung kurawal seperti `{menu}` atau `{harga}` diisi otomatis, jadi biarkan tetap ada. Petunjuk singkat ada di bagian `_petunjuk` file itu. Setelah mengedit, jalankan `pnpm build` untuk memastikan JSON-nya valid.

| File           | Isi                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------- |
| `porsi.ts`     | Membaca menu porsi dari `beranda.json`; foto di `/images/porsi/<slug>.webp`                   |
| `beranda.ts`   | Membaca teks penutup (aturan kirim porsi) dari `beranda.json`                               |
| `ulasan.ts`    | Membaca ulasan dari `beranda.json`. Bawaannya **contoh**: ganti dengan ulasan asli, lalu set `ulasan.tampilkanKeteranganContoh` ke `false` |
| `site.ts`      | Nomor WhatsApp, alamat, link Maps, jam admin dan dapur, foto hero, video hero (opsional)    |
| `paket.ts`     | Paket Acara di `/paket`. Ringkasan di pita Beranda (jumlah orang, harga termurah) dihitung dari sini |
| `beku.ts`      | Paket Beku dan teks cara simpan/memanaskan, hanya di `/paket#beku`                          |
| `varian.ts`    | Tujuh varian dan teks alergi (jangan dihapus atau dipersingkat)                             |
| `tentang.ts`   | Foto dapur, teks mitra, tanya jawab                                                         |
| `legalitas.ts` | Halal, PIRT, BPOM. Bawaannya kosong; isi hanya dengan data asli pemilik usaha, tampil teks |

Harga ditulis sebagai angka penuh (`240000`) dan diformat `Rp240.000` oleh `src/lib/format.ts`.
Teks pesan WhatsApp ada di `src/lib/whatsapp.ts` dan harus sama persis dengan PRD 9.1.

Aturan isi: sapaan "Anda", tanpa em dash dan tanpa tanda seru, tanpa logo pihak lain, warna udang hanya untuk isian tombol utama.

### Keranjang mini

`src/sections/home/MenuPesanan.tsx` (client) menyimpan jumlah per menu, menampilkan panel "Pesananmu" (desktop) atau bar dan dialog (HP), lalu membuat pesan WhatsApp lewat `pesanKeranjang` di `src/lib/whatsapp.ts`. Pesanan tidak disimpan. Tanpa JavaScript, tiap kartu memakai link WhatsApp per menu (kelas `.tanpa-js`; penanda `js` dipasang di `<html>` oleh skrip kecil di layout).

### Animasi hero

Hero Beranda (H1 "Dimsum hangat, mulai satu porsi.") memakai foto transparan `kukusan.webp` dengan satu momen gerak saat halaman dimuat: baris judul naik, kukusan diletakkan sambil berputar, lalu uap naik sekali. Semuanya CSS (blok "Hero" di `src/app/globals.css`, komponen `src/sections/home/Hero.tsx` dan `src/components/hero/Uap.tsx`), tanpa JavaScript dan tanpa library. Baris judul diatur di `site.hero.judulBaris`. Dengan `prefers-reduced-motion`, hero langsung tampil diam. Rencana dan alasannya: `docs/design-plan.md`.

### Gerak ringan di section lain

Elemen bergerak pelan saat masuk layar lewat atribut `data-muncul` di JSX: `naik` (judul, teks, kartu), `foto` (foto besar), `pop` (foto varian), `putar` (kukusan "Buka tutupnya"), `pin` (pin peta). Untuk stagger dalam grid, isi `--i` dengan indeks kolom (kartu paket memakai prop `urutan`). Pemicunya `src/components/GerakMuncul.tsx` (menandai elemen dengan kelas `tampil` saat masuk layar), geraknya transisi CSS di akhir `globals.css`. Tanpa JavaScript atau dengan reduced motion, konten tampil diam.

### Video hero (cadangan, tidak aktif)

`HeroMedia` (foto `hero/lebar` dan `hero/tegak` plus video) tetap ada tetapi tidak dipakai Beranda selama hero animasi aktif. Untuk memakainya, ganti isi `Hero.tsx` dengan `HeroMedia`, lalu isi `site.hero.video` dengan `{ lebar: '/video/hero-lebar.mp4', tegak: '/video/hero-tegak.mp4' }` dan taruh file di `public/video/`. Foto tetap tampil dulu, video dimuat setelah halaman siap, diputar sekali maksimal 5 detik, dan tidak dimuat bila pengunjung memilih kurangi gerak atau mode hemat data. Target: H.264 MP4, maksimal 2,5 MB desktop dan 1,2 MB HP.

## Gambar

Foto ada di `public/images/` (sumber: `kukus-assets.zip`, peta file di PRD Lampiran A). Hero memakai dua komposisi: `hero/lebar.webp` untuk layar 768 px ke atas dan `hero/tegak.webp` untuk HP. `kukusan.webp` berlatar transparan, jangan diubah ke JPG. Latar foto produk disamakan dengan `--color-abu` (`#F3F4F6`).

Foto menu per porsi ada di `public/images/porsi/` (box styrofoam, latar transparan, 1200 × 1200). Kemasan semua foto: styrofoam atau mika plastik, karena target tema ini UMKM kecil. Prompt foto: `docs/Prompt-Generate-Gambar-Porsi.md`.

Belum final, harus diganti sebelum tayang (nama file tetap):

- Foto Paket Beku (`beku/*`) dan Paket Acara (`paket/*`) masih kotak kraft; ganti dengan Prompt 3 dan 4 supaya kemasannya sama dengan Beranda

- `hero/lebar.webp`: masih render 3D sementara, kini hanya dipakai untuk gambar Open Graph
- `paket/ultah.webp`: terlihat sekitar 65 pcs, paketnya 80
- `paket/syukuran.webp`: terlihat sekitar 70 pcs, paketnya 100

## Deploy

Pola sama dengan tema lain (aaPanel dan pm2):

1. Tentukan nomor tema N dan port 30NN. Cek port kosong: `ss -ltnp | grep ':30NN'`.
2. Isi `site.url` di `src/content/site.ts` dengan `https://temaN.allfilldev.com`.
3. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
4. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`. Cek `curl -I http://127.0.0.1:30NN` hasilnya 200.
5. Backup conf nginx situs. Tambah `location /` ke port itu (salin dari conf tema7). Komentari blok cache statis aaPanel, kalau tidak CSS dan JS akan 404. Jalankan `nginx -t && nginx -s reload`.
6. Pasang SSL Let's Encrypt di aaPanel.

Jangan me-restart app lain dan jangan menjalankan `pm2 update`.
