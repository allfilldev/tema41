# PRD: Kukus

> **Teks Beranda:** sumber kebenarannya `src/content/beranda.json` (diedit Alan, 22 Desember 2026). Contoh teks di PRD ini bisa berbeda dengan isi file itu; yang tampil di situs selalu isi JSON.
>
> **Pembaruan 22 Desember 2026:** Beranda dirombak menjadi "jual per porsi" (rencana: `docs/design-plan.md`, bagian "Rombak Beranda"). Bagian PRD yang berubah ditandai "(rombak)". Bila ada yang bertentangan, bagian bertanda itu dan design plan yang berlaku.

22 Desember 2026 · Alan

Tema showcase All Fill Dev kategori Company Profile: website dapur dimsum rumahan di Semarang dengan brand fiktif **Kukus**, tagline **"Hangat dari kukusan, sampai di meja tamu."** Targetnya UMKM lokal, jadi situsnya sengaja singkat: tiga halaman, dan semua pemesanan lewat WhatsApp.

Siapa pun yang mengerjakan (Claude Code atau developer tim) harus bisa membangun situs hanya dari PRD ini dan canvas. Storyboard dipakai untuk memahami alasan dan aturan bisnisnya.

## 1. Ringkasan

| Hal           | Isi                                                                                                       |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| Yang dibangun | 3 halaman statis: `/`, `/paket`, `/tentang`, ditambah 404                                                 |
| Pengunjung    | Ibu arisan, admin kantor, keluarga, calon mitra. Kebanyakan membuka dari HP lewat Instagram atau WhatsApp |
| Tujuan utama  | Pengunjung memilih menu per porsi (keranjang mini), lalu mengirim satu pesan WhatsApp berisi daftar dan total. Paket untuk banyak orang ada di `/paket` |
| Arsitektur    | Next.js App Router, statis, tanpa backend                                                                 |
| Status mockup | Versi simpel selesai, **belum di-acc Alan**. Build dimulai setelah acc                                    |

## 2. Sumber kebenaran

Bila antar sumber berbeda, ikuti urutan ini:

| Prioritas | Sumber                        | Dipakai untuk                                                                                               | Lokasi                                                                      |
| --------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1         | PRD ini                       | Arsitektur, route, konten, perilaku, kriteria selesai                                                       | `kukus/PRD-Kukus.md` di project Menyala                                     |
| 2         | Canvas, page `kukus` dan `hp` | Tata letak, teks, ukuran, warna, foto                                                                       | https://claude.ai/artifact/NAwb5WmC4X4ko5GXkZY21o (versi `1797922354-dfe2`) |
| 3         | Dokumen storyboard            | Aturan bisnis, data harga, batas jujur, keputusan Alan. **Bagian 0 mengalahkan bagian lain di dokumen itu** | `kukus/Storyboard-Kukus.md`                                                 |
| 4         | Canvas, page `storyboard`     | Alur dan alasan desain. Sebagian sudah tidak berlaku (lihat 3.5)                                            | Canvas yang sama                                                            |
| 5         | Dokumen prompt gambar         | Nama file, rasio, gaya foto                                                                                 | `kukus/Prompt-Generate-Gambar-Kukus.md`                                     |

Page `awal` dan `arsip` di canvas **tidak dibangun**. Isinya opsi lama dan versi lengkap (formulir pesan, detail paket, kemitraan, dan lain-lain).

Berkas pendamping:

- `kukus-assets.zip`: 25 foto webp dengan nama dan folder yang siap disalin ke `public/images/`.
- `kukus-canvas-src.zip`: salinan file canvas untuk dibaca tanpa internet.

## 3. Cara membaca canvas dan storyboard

### 3.1 Akses

**Lewat browser:** buka link canvas, lalu pilih page `kukus` (desktop, 1440 px) atau `hp` (390 px). Tombol Play menjalankan halaman dengan link antar halaman.

**Lewat Claude Code dengan MCP artifacts:**

1. `list_files` dengan slug `ab733f1e-acc1-47aa-8196-dc975335690a`.
2. `read_file` dengan slug itu dan `path`, misalnya `project/Beranda.dc.html`.
3. `project/canvas.json` berisi page, judul, posisi, dan ukuran tiap artboard. Kunci `page` menunjukkan artboard itu milik page mana.

Bila versi canvas sudah lebih baru dari yang tertulis di bagian 2, baca ulang file yang akan dikerjakan dan tanyakan ke Alan bila isinya bertentangan dengan PRD ini.

**Tanpa MCP:** pakai `kukus-canvas-src.zip`. File yang dipakai build ada di folder `bangun/`, storyboard di folder `storyboard/`.

**Dokumen storyboard dan prompt:** ada di project Menyala. Di sesi yang tidak terhubung ke project itu, minta Alan melampirkan file md-nya.

### 3.2 Peta artboard ke kode

| Artboard desktop  | Artboard HP          | Route atau komponen                    |
| ----------------- | -------------------- | -------------------------------------- |
| `Beranda.dc.html` | `Beranda-HP.dc.html` | `/`, `src/app/page.tsx`                |
| `Paket.dc.html`   | `Paket-HP.dc.html`   | `/paket`, `src/app/paket/page.tsx`     |
| `Tentang.dc.html` | `Tentang-HP.dc.html` | `/tentang`, `src/app/tentang/page.tsx` |
| `Kepala.dc.html`  | `Kepala-HP.dc.html`  | `src/components/Header.tsx`            |
| `Kaki.dc.html`    | `Kaki-HP.dc.html`    | `src/components/Footer.tsx`            |

Desktop dan HP adalah dua file terpisah di canvas, tetapi di kode cukup **satu komponen responsif**. Teksnya sama.

Nama artboard bisa menipu. `Main`, `BerandaDesktop`, `PaketBeku`, dan `Mitra` adalah papan storyboard, bukan halaman.

### 3.3 Format file `.dc.html`

- Markup ada di dalam `<x-dc>` dengan gaya inline. Terjemahkan ke Tailwind dan token bagian 6. Jangan menyalin gaya inline mentah.
- `<dc-import name="Kepala" tone="foto" active="">` adalah pemakaian komponen dengan props. `tone="foto"` berarti teks putih di atas foto hero. `active` menandai menu yang sedang dibuka.
- `{{ nama }}` adalah nilai dari `renderVals()` di bagian `<script type="text/x-dc">`.
- `./img/nama.webp` adalah foto. Padanannya di repo ada di Lampiran A.
- `href="Paket.dc.html"` adalah link antar halaman. Ganti dengan route Next.js.
- `data-picture-slot` adalah tempat gambar yang belum ada. Tersisa satu: peta di halaman Tentang.
- Tinggi artboard hanya mengikuti isi. Yang mengikat adalah jarak, ukuran font, dan rasio foto.

### 3.4 Yang tidak ada di canvas

Halaman 404, tampilan tablet, keadaan hover, peta, video hero, dan ShowcaseCTA melayang. Semua ditentukan di PRD ini.

### 3.5 Papan storyboard: yang masih berlaku

Storyboard dibuat sebelum situs disederhanakan. Pakai sesuai tabel ini.

| Papan (file)                             | Status   | Yang diambil                                                                  |
| ---------------------------------------- | -------- | ----------------------------------------------------------------------------- |
| 1 Beranda HP (`Main`)                    | Diganti  | Tidak ada. Pakai `Beranda-HP`                                                 |
| 2 Beranda desktop (`BerandaDesktop`)     | Diganti  | Tidak ada. Pakai `Beranda`                                                    |
| 3 Alur arisan (`AlurArisan`)             | Sebagian | Alur dasarnya: pilih paket, lalu WhatsApp. Penghitung dan formulirnya dihapus |
| 4 Tanggal terlalu dekat (`TanggalDekat`) | Sebagian | Aturan batas pesan. Situs hanya menuliskannya, tidak mengecek tanggal         |
| 5 Pesanan besar (`PesananBesar`)         | Sebagian | Aturan H-3 di atas 200 pcs, sebagai teks                                      |
| 6 Paket Beku (`PaketBeku`)               | Sebagian | Matang lalu dibekukan, cara simpan, cara mengukus dan microwave               |
| 7 Calon mitra (`Mitra`)                  | Sebagian | Minimal ambil. Formulirnya diganti tombol WhatsApp                            |
| 8 Kosong dan error (`Kosong`)            | Sebagian | Hanya 404                                                                     |
| 9 Palet dan font (`Palet`)               | Berlaku  | Palet A dan Reddit Sans. Nilai final ada di bagian 6                          |

Di dokumen storyboard, bagian 4 (penghitung) dan bagian 6 (pesan WhatsApp panjang) tidak dibangun. Bagian 5 hanya dipakai sebagai teks aturan. Kasus ujinya tidak berlaku.

## 4. Ruang lingkup

**Termasuk**

- 3 halaman dan 404, responsif dari 360 sampai 1920 px.
- Tombol WhatsApp dengan pesan terisi untuk setiap paket, mitra, dan pesan umum.
- Semua teks, harga, jam, dan isi paket diatur dari file konten.
- Kolom sertifikasi yang bisa diisi pemilik asli.
- Dukungan video hero yang bisa dinyalakan dari file konten (bagian 9.3).
- ShowcaseCTA dan README.

**Tidak termasuk**

- Pembayaran, formulir pesan, pengecekan tanggal, penyimpanan pesanan (rombak: keranjang mini di Beranda kini **termasuk**, lihat 9.4).
- Backend, database, CMS, login, email.
- Halaman detail per paket, blog, analytics, multi-bahasa.
- Testimoni asli. (rombak) Beranda menampilkan **contoh** ulasan bergaya kartu ulasan peta (`ulasan.ts`), diberi keterangan "Ulasan di bawah adalah contoh.", tanpa logo atau nama Google dan tanpa angka rating gabungan. Pemilik usaha menggantinya dengan ulasan asli.

## 5. Arsitektur

### 5.1 Stack

| Bagian          | Pilihan                                | Catatan                                                            |
| --------------- | -------------------------------------- | ------------------------------------------------------------------ |
| Framework       | Next.js 15.5, App Router               | Semua halaman dibuat statis saat build                             |
| UI              | React 19, TypeScript ~5.9              | Jangan TypeScript 7, belum kompatibel                              |
| Styling         | Tailwind CSS 4                         | Token di blok `@theme`                                             |
| Font            | `next/font/local`, file di `src/fonts` | Reddit Sans, variable, self-host                                   |
| Gambar          | `next/image`                           | Sumber webp di `public/images`                                     |
| Package manager | pnpm 10                                | Lockfile ikut commit                                               |
| Produksi        | `next start` di pm2                    | Bukan `output: 'export'`, supaya pola deploy sama dengan tema lain |

Tanpa library UI, animasi, ikon, atau state. Situs sekecil ini tidak membutuhkannya. Animasi hero (9.3) dibuat dengan CSS keyframes.

### 5.2 Struktur folder

Folder kerja: `D:\Documents\1 Production\Assets\Brata\local-theme\Company-Profile\kukus`

```text
kukus/
  public/
    brand/allfilldev-logo.png
    images/                    lihat Lampiran A
  src/
    app/
      layout.tsx               font, metadata, Footer, ShowcaseCTA
      globals.css              @theme, fokus, reduced motion, wa-ring
      page.tsx
      paket/page.tsx
      tentang/page.tsx
      not-found.tsx
      robots.ts
    components/
      Header.tsx               props: tone, active
      Footer.tsx
      WaButton.tsx             tombol utama dan garis
      PaketCard.tsx            Paket Acara dan Paket Beku
      Section.tsx              jarak dan lebar kontainer
      Peta.tsx                 SVG
      HeroMedia.tsx            foto, dan video bila diisi
      AfdLogo.tsx
      ShowcaseCTA.tsx
    sections/
      home/                    Hero, PilihPaket, IsiKukusan, BekuTeaser, DapurTeaser
      paket/                   PaketAcara, PaketBeku, Varian
      tentang/                 Dapur, Mitra, SebelumPesan, Lokasi
      BatasPesan.tsx           penutup gelap di semua halaman
    content/
      site.ts  paket.ts  beku.ts  varian.ts  tentang.ts  legalitas.ts
    lib/
      whatsapp.ts  format.ts  types.ts
    fonts/
```

### 5.3 Server dan client component

Semua Server Component, kecuali:

| Komponen      | Alasan                                                         |
| ------------- | -------------------------------------------------------------- |
| `HeroMedia`   | Hanya bila video hero diisi: memuat video setelah halaman siap |
| `ShowcaseCTA` | Mengikuti komponen asalnya                                     |
| `MenuPesanan` | (rombak) Keranjang mini di Beranda: jumlah per menu, panel Pesananmu, bar dan dialog HP |
| `GerakMuncul` | Memicu gerak ringan `data-muncul` saat elemen masuk layar      |

Header HP tidak punya menu buka tutup. Dua link-nya langsung terlihat, jadi tidak perlu JavaScript. Header dirender per halaman, bukan di layout, karena `tone` dan `active` berbeda.

## 6. Design system

### 6.1 Warna

| Token                 | Nilai     | Pemakaian                                                                                                    |
| --------------------- | --------- | ------------------------------------------------------------------------------------------------------------ |
| `--color-kecap`       | `#241310` | Teks utama, hero, penutup, footer                                                                            |
| `--color-udang`       | `#FF9895` | **Hanya isian tombol utama**, teks di atasnya kecap (8,66:1). Tidak pernah untuk teks: di putih hanya 2,06:1 |
| `--color-udang-tipis` | `#FFEFEE` | Hanya kotak pesan penting yang kecil. Bukan latar section                                                    |
| `--color-tautan`      | `#5A2A1C` | Link di latar terang (11,78:1 di putih)                                                                      |
| `--color-redup`       | `#5F5350` | Teks keterangan (7,40:1 di putih, 6,72:1 di abu)                                                             |
| `--color-redup-gelap` | `#D9CFCC` | Teks keterangan di latar kecap (11,69:1)                                                                     |
| `--color-abu`         | `#F3F4F6` | Section abu, latar kartu foto                                                                                |
| `--color-garis`       | `#E3E4E8` | Garis di latar terang                                                                                        |
| `--color-garis-gelap` | `#5B4743` | Garis di footer                                                                                              |

Warna `--color-abu` harus persis `#F3F4F6`, karena latar foto produk sudah disamakan dengan warna itu.

**Beda dengan canvas:** garis fokus di canvas selalu `#5A2A1C`. Di latar kecap kontrasnya hanya 1,52:1 dan hampir tidak terlihat. Di build, garis fokus memakai `#5A2A1C` di latar terang dan putih di latar gelap atau di atas foto (3 px, offset 3 px).

### 6.2 Tipografi

Reddit Sans untuk semua. Angka memakai `tabular-nums`. Judul memakai `text-wrap: balance`.

| Peran                       | Desktop | HP                 | Lainnya                             |
| --------------------------- | ------- | ------------------ | ----------------------------------- |
| H1                          | 76 px   | 42 px              | 700, tinggi 1.02, tracking -0.035em |
| H2                          | 52 px   | 32 px              | 700, tinggi 1.08, tracking -0.025em |
| H2 "Buka tutupnya"          | 64 px   | 36 px              | Sama dengan H2                      |
| H2 penutup                  | 44 px   | 30 px              | Sama dengan H2                      |
| Nama paket                  | 24 px   | 22 px (Beku 18 px) | 700, tracking -0.02em               |
| Harga                       | 22 px   | 20 px (Beku 18 px) | 700                                 |
| Isi                         | 18 px   | 16 px              | 400, tinggi 1.5                     |
| Pengantar halaman           | 20 px   | 17 px              | 400                                 |
| Isi paket dan catatan kecil | 16 px   | 16 px              | Tidak ada teks di bawah 16 px       |

Ukuran di antaranya memakai `clamp()`.

### 6.3 Tata letak

- Kontainer maksimal 1312 px. Jarak sisi 64 px di desktop, 20 px di HP.
- Jarak atas bawah section: 88 px di desktop, 64 px di HP.
- Radius: foto 20 px, foto varian 16 px, tombol bulat penuh, tombol tema 10 px.
- Tombol utama: isian udang, tebal 700, padding 15 × 30 px. Di HP selebar kontainer.
- Tombol "Pesan" di kartu: garis 1 px kecap, padding 11 × 26 px. Sengaja tidak udang supaya tombol utama tetap menonjol.
- Tinggi sentuh minimal 44 px.

| Bagian                            | HP (< 768)   | Tablet (768 sampai 1023) | Desktop (≥ 1024) |
| --------------------------------- | ------------ | ------------------------ | ---------------- |
| Paket di Beranda                  | 1 kolom      | 2                        | 2                |
| Paket Acara di `/paket`           | 1            | 2                        | 3                |
| Paket Beku                        | 2            | 2                        | 4                |
| Varian                            | 2            | 4                        | 7                |
| Dua kolom foto dan teks           | Foto di atas | 2                        | 2                |
| Header HP (tanpa tombol WhatsApp) | Ya           | Tidak                    | Tidak            |

### 6.4 Logo

- Header: tulisan "Kukus" (Reddit Sans 800, 30 px desktop, 26 px HP, tracking -0.04em), sesuai canvas.
- Logo All Fill Dev satu warna di baris bawah footer. Salin `src/components/Logo.tsx` dan blok `.afd-logo-mark` dari `E-Commerce/kirana-parfum`, simpan sebagai `AfdLogo.tsx`, warna putih. Lihat pertanyaan terbuka 4.

## 7. Model konten

### 7.1 Tipe

```ts
// src/lib/types.ts
export type Paket = {
  slug: "arisan" | "kantor" | "ultah" | "syukuran" | "cicip";
  nama: string; // 'Paket Arisan'
  pcs: number; // 60
  orang: number; // 15
  harga: number; // 240000, angka penuh
  isi: string; // '24 siomay ayam, 12 hakau, ...'
  foto: string; // '/images/paket/arisan.webp'
  diBeranda: boolean;
};

export type PaketBeku = {
  slug: "siomay" | "campur" | "bakpao" | "keluarga";
  nama: string; // 'Siomay Ayam'
  pcs: number;
  berat: string; // '500 g'
  adaUdang: boolean;
  harga: number;
  foto: string;
};

export type Varian = { nama: string; label: string; foto: string };
export type TanyaJawab = { tanya: string; jawab: string };

export type Legalitas = {
  halal?: { nomor: string; penerbit: string };
  pirt?: { nomor: string };
  bpom?: { nomor: string };
};

export type Site = {
  nama: string;
  tagline: string;
  url: string; // 'https://temaN.allfilldev.com'
  kontak: {
    whatsapp: string; // '62895326422692'
    whatsappTampil: string; // '+62 895-3264-22692'
    alamat: string; // 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang'
    maps: string; // 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7'
  };
  jam: { admin: string[]; dapur: string[] };
  hero: {
    alt: string;
    lebar: string;
    tegak: string;
    video?: { lebar: string; tegak: string };
  };
};
```

### 7.2 Data

**Paket Acara** (`paket.ts`), urutan ini juga urutan tampil:

| Nama              | Pcs | Orang | Harga  | Isi                                                                              | Di Beranda |
| ----------------- | --- | ----- | ------ | -------------------------------------------------------------------------------- | ---------- |
| Paket Arisan      | 60  | 15    | 240000 | 24 siomay ayam, 12 hakau, 12 lumpia kulit tahu, 12 siomay mentai                 | Ya         |
| Paket Kantor      | 40  | 10    | 190000 | 10 kotak. Tiap kotak: siomay ayam, hakau, lumpia kulit tahu, siomay mentai       | Ya         |
| Paket Ulang Tahun | 80  | 20    | 330000 | 32 siomay ayam, 24 siomay mentai, 12 hakau, 12 bakpao ayam                       | Ya         |
| Paket Syukuran    | 100 | 25    | 390000 | 40 siomay ayam, 20 hakau, 20 lumpia kulit tahu, 10 bakpao ayam, 10 siomay mercon | Ya         |
| Paket Cicip       | 20  | 5     | 85000  | 8 siomay ayam, 6 hakau, 6 lumpia kulit tahu                                      | Tidak      |

**Menu per porsi** (`porsi.ts`, rombak), satu box styrofoam untuk satu orang, urutan tampil:

| Nama              | Isi                                                                 | Harga |
| ----------------- | ------------------------------------------------------------------- | ----- |
| Dimsum Campur     | 6 pcs: 2 siomay ayam, 2 hakau, 1 lumpia kulit tahu, 1 siomay mentai | 32000 |
| Siomay Ayam       | 5 pcs                                                               | 22000 |
| Hakau Udang       | 4 pcs                                                               | 26000 |
| Siomay Mentai     | 4 pcs                                                               | 25000 |
| Lumpia Kulit Tahu | 4 pcs                                                               | 22000 |
| Siomay Mercon     | 4 pcs, pedas                                                        | 24000 |
| Ceker Pedas       | 1 mangkuk                                                           | 20000 |
| Bakpao Ayam       | 2 pcs                                                               | 16000 |

Tipe `Porsi` dan `BarisPesanan` ada di `lib/types.ts`. Aturan kirim porsi dan tanya jawab Beranda ada di `beranda.ts`.

**Paket Beku** (`beku.ts`):

| Nama          | Pcs | Berat  | Ada udang | Harga  |
| ------------- | --- | ------ | --------- | ------ |
| Siomay Ayam   | 20  | 500 g  | Tidak     | 70000  |
| Campur        | 20  | 480 g  | Ya        | 80000  |
| Bakpao Ayam   | 10  | 500 g  | Tidak     | 65000  |
| Stok Keluarga | 50  | 1,2 kg | Ya        | 185000 |

**Varian** (`varian.ts`): Hakau (Udang), Siomay ayam (Ayam), Lumpia kulit tahu (Ayam, udang), Ceker (Pedas), Bakpao ayam (Ayam), Siomay mentai (Ada ikan), Siomay mercon (Pedas).

**Jam** (`site.ts`), selalu ditulis terpisah:

- Admin: Senin sampai Sabtu, 07.00 sampai 22.00 WIB.
- Dapur dan antar: Selasa sampai Minggu, 07.00 sampai 17.00 WIB.

Harga diformat `Rp240.000` lewat satu fungsi di `lib/format.ts`. "Mulai Rp65.000" di Beranda dihitung dari harga terkecil di `beku.ts`, tidak ditulis tangan.

### 7.3 Aturan isi

Semua ini permintaan Alan dan wajib dijaga:

- **Halal, PIRT, BPOM:** tidak ada klaim, logo, atau nomor. `legalitas.ts` bawaannya kosong. Selama kosong, tampil "Keterangan izin dan sertifikasi diisi pemilik usaha." Bila diisi, tampil sebagai teks tanpa logo.
- **Kuota dan harga:** admin yang memastikan. Situs tidak pernah menulis sisa kuota atau "pesanan diterima".
- **Logo pihak lain:** tidak ada logo GoFood, GrabFood, ShopeeFood, atau media.
- **Contoh:** footer selalu menulis "Brand dan harga di situs ini adalah contoh."
- **Alergi:** kotak alergi di `/paket` tidak boleh dihapus atau dipersingkat maknanya.
- Sapaan "Anda". Tanpa em dash dan tanpa tanda seru.

## 8. Spesifikasi halaman

Teks di bawah adalah teks final dari canvas.

### 8.1 Header

- Kiri: Kukus, ke `/`. Kanan: Menu (`/#menu`), Paket, Tentang, dan tombol garis "WhatsApp" (tidak tampil di HP). (rombak: Menu ditambahkan)
- Menu aktif bergaris bawah 2 px dan memakai `aria-current="page"`.
- Di Beranda menumpang di atas foto hero dengan teks putih. Di HP ada gradasi gelap di belakangnya supaya terbaca.
- Tidak menempel saat digulir.

### 8.2 Beranda (`/`) (rombak)

| No  | Section                                | Isi |
| --- | -------------------------------------- | --- |
| 1   | Hero                                   | Kukusan berputar dan uap (9.3). Latar pola doodle dimsum SVG (`hero/pola.svg`), dipudarkan di area judul. H1 "Dimsum hangat, mulai satu porsi." Teks "Pilih menunya, atur jumlahnya, lalu kirim pesanan ke WhatsApp." Tombol "Pilih menu" ke `#menu` |
| 2   | Pilih menunya, `id="menu"`             | Latar abu. 8 porsi siap santap (foto box transparan). Paket Beku tidak di Beranda, hanya di `/paket#beku` (permintaan Alan). Kartu: foto, nama, isi, harga, tombol "Tambah" lalu stepper. Panel "Pesananmu" (lihat 9.4) |
| 3   | Pita Paket Acara                       | Latar kecap dengan foto `acara/latar.webp` (tampah dan box styrofoam, Prompt 5 opsi A): ≥ 1280 px di kanan dengan gradasi kecap dari kiri; di bawah 1280 px sebagai pita gambar di bawah tombol. Foto dekoratif (`alt=""`). Ringkasan dihitung dari `paket.ts` ("Paket untuk 5 sampai 25 orang, mulai Rp85.000."), chip per paket ke `/paket#acara`, tombol "Lihat paket acara" ke `/paket` |
| 4   | Kata pelanggan, `id="ulasan"`          | 8 contoh ulasan (avatar inisial, nama, waktu, bintang, menu, teks) berjalan dari kanan ke kiri. Berhenti saat hover (di HP saat kartu disentuh) atau saat fokus keyboard di dalamnya. Tanpa tombol jeda (permintaan Alan; catatan: WCAG 2.2.2 menyarankan tombol jeda untuk gerak otomatis lebih dari 5 detik). Reduced motion: deret digeser manual |
| 5   | `BatasPesan`                           | Teks porsi: "Pesan sebelum 14.00, diantar hari ini." "Untuk sekitar Banyumanik. Dapur libur hari Senin." |

"Pilih paketnya", "Buka tutupnya", teaser Paket Beku, dan "Dilipat pagi, dikukus sebelum diantar." (permintaan Alan) dihapus dari Beranda. Cerita dapur tetap ada di `/tentang`. **Hero tetap hanya memamerkan produk:** satu judul, satu kalimat, satu tombol ke menu.

### 8.3 Paket (`/paket`)

| No  | Section                       | Isi                                                                                                                                                                                                                                                                                                                                                  |
| --- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Kepala                        | (rombak) H1 "Paket untuk acara." Teks "Untuk 5 sampai 25 orang. Pesan paling lambat sehari sebelumnya, jam 15.00. Admin memastikan kuota, harga final, dan ongkir. Untuk satu orang, pilih dari menu di Beranda."                                                                                                                                                                                                                                                          |
| 2   | Paket Acara, `id="acara"`     | 5 `PaketCard` dengan baris isi, lalu satu kotak abu "Sudah termasuk": "Saus sambal, saus kecap, tusuk bambu, dan satu kartu ucapan. Tulis ucapannya di WhatsApp." dan "Isi paket bisa diganti. Tanyakan ke admin."                                                                                                                                   |
| 3   | Paket Beku, `id="beku"`       | Latar abu. "Sudah matang, lalu dibekukan. Simpan di −18°C, tahan 1 bulan." 4 kartu. Lalu "**Cara memanaskan:** kukus 12 sampai 15 menit langsung dari beku, atau microwave 2 sampai 3 menit untuk 6 pcs, beri percikan air dan tutup bercelah. Panaskan sampai bagian tengahnya mengepul. Setelah cair, jangan dibekukan lagi. Waktu adalah contoh." |
| 4   | Isi kukusannya, `id="varian"` | 7 foto persegi dengan nama dan label. Lalu kotak udang tipis: "**Alergi?** Semua varian diolah di dapur yang sama dengan udang dan ikan, dan kulitnya mengandung gandum. Untuk alergi berat, sebaiknya jangan memesan."                                                                                                                              |
| 5   | `BatasPesan`                  | Lihat 8.5                                                                                                                                                                                                                                                                                                                                            |

### 8.4 Tentang (`/tentang`)

| No  | Section                                       | Isi                                                                                                                                                                           |
| --- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Kepala                                        | H1 "Dilipat pagi, dikukus sebelum diantar." Teks "Kukus dimulai dari satu kompor di rumah, Banyumanik, Semarang. Sampai sekarang, setiap dimsum masih dilipat dengan tangan." |
| 2   | Dapur                                         | Foto lebar 2:1 (4:3 di HP), lalu 3 foto 4:3: "Dilipat satu per satu", "Dikukus sebelum berangkat", "Ditata dan dicek". Lalu baris legalitas (7.3)                             |
| 3   | Kami yang masak, Anda yang jual. `id="mitra"` | Latar abu. "Untuk reseller, mulai 10 pak. Untuk kafe dan kantin, mulai 20 pak." Tombol garis "Tanya harga mitra"                                                              |
| 4   | Sebelum pesan                                 | 3 tanya jawab yang langsung terbuka, lihat di bawah                                                                                                                           |
| 5   | Ambil di dapur                                | Peta, alamat, link "Buka di Google Maps"                                                                                                                                      |
| 6   | `BatasPesan`                                  | Lihat 8.5                                                                                                                                                                     |

Tanya jawab:

1. **Paling lambat pesan kapan?** Sehari sebelum acara, jam 15.00. Di atas 200 pcs, 3 hari sebelumnya. Kalau batasnya jatuh hari Minggu atau Senin, pesan paling lambat Sabtu jam 15.00.
2. **Berapa ongkirnya?** Mulai Rp15.000 di sekitar Banyumanik. Untuk daerah lain, admin yang menghitung. Bisa juga diambil sendiri.
3. **Bagaimana cara bayarnya?** Admin mengirim cara pembayaran setelah kuota dan harga final dipastikan.

**Peta:** SVG sederhana buatan sendiri, rasio 16:9, warna abu dan kecap dengan satu pin bertuliskan "Kukus, Banyumanik". Jangan menulis nama jalan karangan. Beri keterangan "Peta ilustrasi". Lokasi sebenarnya lewat link Google Maps.

### 8.5 Penutup, footer, 404

- **`BatasPesan`** (latar kecap, menyatu dengan footer): "Pesan paling lambat sehari sebelumnya, jam 15.00." "Di atas 200 pcs, 3 hari sebelumnya. Dapur libur hari Senin." Tombol "Pesan lewat WhatsApp".
- **Footer:** 4 kolom (Admin, Dapur dan antar, WhatsApp, Alamat). Baris bawah: "Brand dan harga di situs ini adalah contoh.", dan logo All Fill Dev. (rombak: tombol "Pesan tema ini di All Fill Dev" di footer dihapus atas permintaan Alan; pesan tema tetap lewat ShowcaseCTA melayang.) Nomor WhatsApp bisa diklik.
- **404:** "Kukusan yang ini kosong." "Halaman yang Anda cari sudah pindah atau tidak ada." Link "Lihat paket" dan "Ke beranda".

## 9. Perilaku

### 9.1 Pesan WhatsApp (`lib/whatsapp.ts`)

Semua tombol adalah `<a href>` biasa ke `https://wa.me/62895326422692?text=...`, dibuka di tab baru dengan `rel="noopener"`. Teks di-encode dengan `encodeURIComponent`. Tidak ada JavaScript yang diperlukan.

```ts
export function waUrl(teks: string): string;
export function pesanUmum(): string;
export function pesanPaket(nama: string): string; // 'Paket Arisan'
export function pesanBeku(nama: string): string; // 'Siomay Ayam'
export function pesanMitra(): string;
```

Isi pesan harus persis:

```text
[umum]
Halo Kukus, saya mau pesan dimsum.

Paket:
Tanggal dan jam acara:
Alamat kirim:

[paket]
Halo Kukus, saya mau pesan Paket Arisan.

Tanggal dan jam acara:
Alamat kirim:
Kartu ucapan (boleh kosong):

[beku]
Halo Kukus, saya mau pesan Paket Beku Siomay Ayam.

Jumlah pak:
Tanggal kirim:
Alamat kirim:

[mitra]
Halo Kukus, saya tertarik jadi mitra.

Nama:
Jenis usaha:
Lokasi:
```

Baris dalam kurung siku hanya judul contoh, tidak ikut dikirim.

| Tombol                                      | Pesan |
| ------------------------------------------- | ----- |
| Header, `BatasPesan`, nomor di footer       | umum  |
| "Pesan" di kartu Paket Acara                | paket |
| "Pesan" di kartu Paket Beku                 | beku  |
| "Tanya harga mitra"                         | mitra |

Tombol "Pesan" yang berulang memakai `aria-label` lengkap, misalnya "Pesan Paket Arisan lewat WhatsApp".

### 9.4 Keranjang mini di Beranda (rombak)

- "Tambah" menambah 1 box. Stepper `−`/`+` mengubah jumlah (0 menghapus baris, maksimal 99). Hanya menu porsi; Paket Beku dipesan dari `/paket`.
- Desktop: panel "Pesananmu" menempel di kanan. HP dan tablet: bar bawah "n item · total" dengan tombol "Lihat pesanan" yang membuka `<dialog>` dari bawah. ShowcaseCTA naik di atas bar.
- "Kirim lewat WhatsApp" membuka pesan berikut (fungsi `pesanKeranjang`):

```text
Halo Kukus, saya mau pesan:

- 2 Dimsum Campur (Rp64.000)
- 1 Bakpao Ayam (Rp16.000)

Total: Rp80.000 (belum termasuk ongkir)

Nama:
Alamat kirim:
Jam antar:
```

- Tanpa JavaScript, tiap kartu menampilkan link "Pesan" untuk menu itu saja (`pesanPorsi`):

```text
Halo Kukus, saya mau pesan 1 Dimsum Campur.

Nama:
Alamat kirim:
Jam antar:
```

- Pesanan tidak disimpan (tanpa localStorage, akun, atau pembayaran).

### 9.2 ShowcaseCTA

- Salin dari `E-Commerce/bingkis-hampers/src/components/ShowcaseCTA.tsx`, render setelah footer, tambahkan keyframes `wa-ring`. Pesan prefill sama dengan allfilldev.com.
- Nomornya sama dengan pesanan dimsum, jadi mudah tertukar. Labelnya **wajib menyebut tema**, bukan hanya ikon WhatsApp.
- Posisi di tengah bawah, sama dengan tema lain. Tidak ada tombol WhatsApp melayang lain. Pastikan tidak menutupi tombol "Pesan" di HP.

### 9.3 Gerak dan video hero

Momen gerak utama ada di hero Beranda, rinciannya di `docs/design-plan.md` (disetujui Alan, 22 Desember 2026): baris judul naik dari balik tirai, kukusan diletakkan sambil berputar, lalu uap naik sekali. Semua CSS, selesai sebelum 5 detik, dan langsung di keadaan akhir bila `prefers-reduced-motion` aktif. Di luar itu geraknya ringan:

- Hover tombol dan link: perubahan warna 150 ms.
- Gulir halus untuk link `#`.
- Gerak ringan saat masuk layar di section lain (permintaan Alan, 22 Desember 2026): atribut `data-muncul` (`naik`, `foto`, `pop`, `putar`, `pin`), dipicu `GerakMuncul` saat elemen masuk layar, sekali saja. Tanpa JavaScript konten tampil diam. Rincian di `docs/design-plan.md`, bagian "Tambahan". Tidak untuk H1, pengantar halaman, footer, dan tombol.

Hero Beranda kini memakai foto transparan `kukusan.webp` di bidang kecap. `HeroMedia` (foto `hero/lebar` dan `hero/tegak`, ditambah video) tetap ada di kode, tetapi tidak dipakai Beranda selama hero animasi aktif.

**Video hero** (opsi cadangan, tidak aktif). Kode disiapkan supaya bisa dipasang tanpa mengubah komponen:

- Bila `site.hero.video` kosong, `HeroMedia` hanya menampilkan foto. Ini keadaan awal.
- Bila diisi, foto tetap tampil lebih dulu. Video dimuat setelah halaman selesai, tanpa suara, `playsInline`, lalu menggantikan foto dengan perpindahan halus.
- Video diputar **sekali, maksimal 5 detik**, lalu berhenti di gambar terakhir. Gerakan otomatis yang lebih lama wajib punya tombol jeda (WCAG 2.2.2), padahal hero tidak boleh berisi aksi tambahan.
- Video tidak dimuat bila `prefers-reduced-motion` aktif atau pengunjung memakai mode hemat data.
- Target: 60fps, H.264 MP4, maksimal 2,5 MB untuk desktop dan 1,2 MB untuk HP.

## 10. Gambar

- Salin isi `kukus-assets.zip` ke `public/images/`. Peta file ada di Lampiran A.
- Semua lewat `next/image` dengan `sizes` yang benar. Foto hero memakai `priority`, sisanya lazy.
- Hero memakai dua komposisi: `lebar` untuk ≥ 768 px dan `tegak` untuk HP. Pakai `<picture>` atau `getImageProps` supaya HP tidak mengunduh keduanya.
- `kukusan.webp` berlatar transparan. Jangan diubah ke JPG.
- File mentah dari Flow disimpan di `Company-Profile/_assets/kukus/`, di luar repo.

**Yang belum final:**

| Foto                       | Masalah                                                  | Tindakan                                                   |
| -------------------------- | -------------------------------------------------------- | ---------------------------------------------------------- |
| `hero/lebar`, `hero/tegak` | Masih render 3D sementara. Kini hanya untuk Open Graph   | Ganti foto untuk Open Graph, atau pakai foto kukusan       |
| `paket/ultah`              | Terlihat sekitar 65 pcs, paketnya 80                     | Generate ulang, atau tulis "Foto ilustrasi" di bawah kartu |
| `paket/syukuran`           | Terlihat sekitar 70 pcs, paketnya 100                    | Sama                                                       |

Build boleh berjalan dengan foto yang ada, tetapi situs belum boleh tayang sebelum tiga baris ini selesai.

## 11. SEO, aksesibilitas, performa

**SEO**

- `lang="id"`. Judul: "Kukus, paket dimsum di Semarang", "Paket · Kukus", "Tentang · Kukus". Deskripsi satu kalimat per halaman.
- Demo `noindex` di metadata dan `robots.ts`, karena usahanya fiktif. Tanpa sitemap dan JSON-LD.
- Gambar Open Graph dari foto hero.

**Aksesibilitas**

- Kontras teks minimal 4.5:1. Token bagian 6 sudah memenuhi.
- Satu H1 per halaman, urutan heading benar, ada link "Lewati ke isi".
- Semua link bisa dipakai dengan keyboard dan garis fokusnya terlihat di semua latar.
- Alt teks memakai yang ada di canvas.

**Performa**, target Lighthouse mobile: Performance 90 atau lebih, Accessibility 95 atau lebih, LCP di bawah 2,5 detik, CLS di bawah 0,1.

## 12. Kriteria selesai

1. `pnpm build` lolos tanpa error dan peringatan TypeScript.
2. `/`, `/paket`, `/tentang`, dan 404 dibuat statis.
3. Tampilan 1440 px cocok dengan artboard page `kukus`, dan 390 px cocok dengan page `hp`: urutan section, teks, warna, dan rasio foto. Perbedaan hanya dari aturan di PRD ini.
4. Tidak ada gulir ke samping di 360, 390, 768, 1024, 1440, dan 1920 px.
5. Semua tombol WhatsApp membuka nomor yang benar, dan teksnya sama persis dengan 9.1. Diuji untuk 5 Paket Acara, 4 Paket Beku, mitra, dan umum.
6. `/paket#beku` dan `/paket#varian` membuka bagian yang tepat.
7. Mengubah harga atau isi paket di file konten langsung mengubah semua tempat yang menampilkannya.
8. Dengan `legalitas.ts` kosong, kata "halal" dan "BPOM" tidak muncul di halaman mana pun.
9. Semua halaman terbaca dan semua tombol pesan berfungsi tanpa JavaScript.
10. Udang tidak dipakai sebagai warna teks di mana pun.
11. Tidak ada em dash atau tanda seru di teks situs. Cek dengan pencarian di `src/`.
12. ShowcaseCTA tampil, labelnya menyebut tema, dan tidak menutupi tombol lain di 360 px.
13. Target Lighthouse di bagian 11 tercapai.
14. Tangkapan layar 1440 dan 390 px untuk semua halaman dilampirkan saat serah.
15. README berisi Stack, Jalankan, Halaman, Ubah konten, Gambar, dan Deploy.
16. (rombak) Keranjang: menambah, mengurangi, dan menghapus menu memperbarui total; pesan WhatsApp sama persis dengan 9.4. Tanpa JavaScript, 8 link "Pesan" per menu berfungsi.
17. (rombak) Di HP, bar pesanan dan ShowcaseCTA tidak saling menutupi, dan footer tidak tertutup bar di ujung halaman.

## 13. Urutan pengerjaan

| No  | Pekerjaan                                                        | Hasil yang dicek                               |
| --- | ---------------------------------------------------------------- | ---------------------------------------------- |
| 1   | Baca PRD, lalu artboard page `kukus` dan `hp`                    | Daftar pertentangan, bila ada, dikirim ke Alan |
| 2   | Scaffold, token, font, file konten, `whatsapp.ts`, `format.ts`   | Build lolos, teks pesan sesuai 9.1             |
| 3   | Header, Footer, `Section`, `WaButton`, `PaketCard`, `BatasPesan` | Cocok dengan `Kepala` dan `Kaki`               |
| 4   | Beranda                                                          | Cocok dengan `Beranda` dan `Beranda-HP`        |
| 5   | Paket                                                            | Cocok dengan `Paket` dan `Paket-HP`            |
| 6   | Tentang dan peta                                                 | Cocok dengan `Tentang` dan `Tentang-HP`        |
| 7   | 404, metadata, `robots.ts`, ShowcaseCTA, README                  | Kriteria 8 sampai 15                           |
| 8   | Foto final, lalu deploy                                          | Tiga foto di bagian 10 selesai                 |

## 14. Deploy

Pola sama dengan tema lain (aaPanel dan pm2):

1. Tentukan nomor tema N dan port 30NN. Cek port kosong: `ss -ltnp | grep ':30NN'`.
2. Isi `site.url` dengan `https://temaN.allfilldev.com`.
3. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
4. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`. Cek `curl -I http://127.0.0.1:30NN` hasilnya 200.
5. Backup conf nginx situs. Tambah `location /` ke port itu (salin dari conf tema7). Komentari blok cache statis aaPanel, kalau tidak CSS dan JS akan 404. Jalankan `nginx -t && nginx -s reload`.
6. Pasang SSL Let's Encrypt di aaPanel.

Jangan me-restart app lain dan jangan menjalankan `pm2 update`.

## 15. Pertanyaan terbuka

Kolom "Bawaan" dipakai bila Alan tidak menjawab.

| No  | Pertanyaan                                                            | Bawaan                                               |
| --- | --------------------------------------------------------------------- | ---------------------------------------------------- |
| 1   | Versi simpel sudah di-acc?                                            | Belum. Build menunggu acc                            |
| 2   | Hero: foto Flow, video dari foto Flow, atau animasi 3D?               | Dijawab: animasi CSS dengan foto kukusan (9.3)       |
| 3   | Nomor tema dan port?                                                  | Belum ada, wajib diisi sebelum deploy                |
| 4   | Logo di header: tulisan Kukus atau logo All Fill Dev?                 | Tulisan Kukus di header, logo All Fill Dev di footer |
| 5   | Foto Ulang Tahun dan Syukuran: generate ulang atau diberi keterangan? | Generate ulang                                       |
| 6   | Situs demo disembunyikan dari Google?                                 | Ya, `noindex`                                        |

## Lampiran A. Peta gambar

| File di canvas (`project/img/`) | File di repo (`public/images/`) | Ukuran      | Dipakai di                            |
| ------------------------------- | ------------------------------- | ----------- | ------------------------------------- |
| `hero-lebar.webp`               | `hero/lebar.webp`               | 1920 × 1080 | Hero desktop (sementara)              |
| `hero-tegak.webp`               | `hero/tegak.webp`               | 900 × 1080  | Hero HP (sementara)                   |
| `kukusan-2.webp`                | `kukusan.webp`                  | 1400 × 1400 | Beranda, "Buka tutupnya, ini isinya." |
| `paket-arisan.webp`             | `paket/arisan.webp`             | 1600 × 1200 | Beranda, Paket                        |
| `paket-kantor.webp`             | `paket/kantor.webp`             | 1600 × 1200 | Beranda, Paket                        |
| `paket-ultah.webp`              | `paket/ultah.webp`              | 1600 × 1200 | Beranda, Paket                        |
| `paket-syukuran.webp`           | `paket/syukuran.webp`           | 1600 × 1200 | Beranda, Paket                        |
| `paket-cicip.webp`              | `paket/cicip.webp`              | 1600 × 1200 | Paket                                 |
| `beku-utama.webp`               | `beku/utama.webp`               | 1800 × 1200 | Beranda                               |
| `beku-siomay.webp`              | `beku/siomay.webp`              | 1600 × 1200 | Paket                                 |
| `beku-campur.webp`              | `beku/campur.webp`              | 1600 × 1200 | Paket                                 |
| `beku-bakpao.webp`              | `beku/bakpao.webp`              | 1600 × 1200 | Paket                                 |
| `beku-keluarga.webp`            | `beku/keluarga.webp`            | 1600 × 1200 | Paket                                 |
| `menu-hakau.webp`               | `varian/hakau.webp`             | 1000 × 1000 | Paket                                 |
| `menu-siomay.webp`              | `varian/siomay.webp`            | 1000 × 1000 | Paket                                 |
| `menu-kulit-tahu.webp`          | `varian/kulit-tahu.webp`        | 1000 × 1000 | Paket                                 |
| `menu-ceker.webp`               | `varian/ceker.webp`             | 1000 × 1000 | Paket                                 |
| `menu-bakpao.webp`              | `varian/bakpao.webp`            | 1000 × 1000 | Paket                                 |
| `menu-mentai.webp`              | `varian/mentai.webp`            | 1000 × 1000 | Paket                                 |
| `menu-mercon.webp`              | `varian/mercon.webp`            | 1000 × 1000 | Paket                                 |
| `dapur-utama.webp`              | `dapur/utama.webp`              | 2400 × 1350 | Tentang. `object-position: 55% 50%`   |
| `dapur-lipat.webp`              | `dapur/lipat.webp`              | 1600 × 1200 | Beranda, Tentang                      |
| `dapur-kukus.webp`              | `dapur/kukus.webp`              | 1600 × 1200 | Tentang                               |
| `dapur-kemas.webp`              | `dapur/kemas.webp`              | 1600 × 1200 | Tentang                               |
| `mitra-utama.webp`              | `mitra.webp`                    | 1920 × 1080 | Tentang. `object-position: 78% 50%`   |

Tambahan rombak, dari `docs/Prompt-Generate-Gambar-Porsi.md` (Prompt 1), latar transparan 1200 × 1200: `porsi/campur`, `porsi/siomay`, `porsi/hakau`, `porsi/mentai`, `porsi/kulit-tahu`, `porsi/mercon`, `porsi/ceker`, `porsi/bakpao`. Latar dibuang dengan skrip (latar abu kebiruan dan bayangan dipisahkan dari styrofoam putih). Prompt 2 (kukusan hero), 3 (Paket Beku di mika), dan 4 (Paket Acara di styrofoam) belum di-generate.

`kukusan-1`, `kukusan-3`, dan `dapur-giling` ada di canvas tetapi hanya dipakai versi lengkap, jadi tidak disalin.
