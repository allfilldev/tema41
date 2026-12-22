# Design plan: animasi hero Kukus

22 Desember 2026 · disetujui Alan, sudah dibangun

## Konteks

Situs Kukus sudah dibangun sesuai PRD. Hero saat ini memakai render 3D sementara (`hero/lebar`, `hero/tegak`) yang menurut PRD 10 belum serasi dengan foto lain, dan PRD 15 no. 2 masih membuka pilihan "foto Flow, video, atau animasi 3D". Permintaan baru: hero diberi animasi.

Yang **tidak** berubah: palet, tipografi, dan isi hero (H1, satu kalimat, satu tombol "Pesan lewat WhatsApp"). Animasi hanya mengubah cara hero tampil, bukan menambah aksi (PRD 8.2).

Yang **berubah dari PRD** dan perlu persetujuan:

- PRD 5.1 "tanpa library animasi": **tetap dipatuhi.** Rencana awal memakai paket `motion`; saat dibangun diganti CSS keyframes (lihat "Catatan implementasi").
- PRD 9.3 "gerak minim": hero mendapat satu momen orkestrasi. Section lain tetap tanpa animasi muncul saat digulir.

## Palette (tetap, dari PRD 6.1)

| Nama        | Hex       | Peran di hero                                                      |
| ----------- | --------- | ------------------------------------------------------------------ |
| Kecap       | `#241310` | Bidang hero, gelap hangat seperti kayu meja kukusan                |
| Udang       | `#FF9895` | Hanya tombol utama, satu-satunya bidang terang di hero             |
| Redup gelap | `#D9CFCC` | Kalimat pendukung di atas kecap                                    |
| Bambu       | dari foto | Warna anyaman kukusan; tidak jadi token, muncul dari foto saja     |
| Uap         | `#FFFFFF` | Gumpalan uap, opacity 0,12 sampai 0,35                             |

Tidak ada warna baru. Bidang kecap diberi tekstur serat kayu sangat halus (noise SVG, opacity 4 persen) supaya tidak terasa polos.

## Type (tetap)

Reddit Sans saja. H1 76/42 px, 700, tracking -0.035em. Animasi memecah H1 per baris (bukan per huruf) supaya tetap terbaca dan tetap satu elemen `h1` untuk pembaca layar.

## Layout hero (berubah)

Konsep: **kukusan dilihat dari atas, sebesar mungkin, di atas meja gelap**. Foto transparan `kukusan.webp` (satu-satunya aset berlatar transparan) menggantikan render 3D, jadi hero langsung serasi dengan foto produk lain.

```text
Desktop 1440 x 760
+----------------------------------------------------------------+
| Kukus                                Paket  Tentang [WhatsApp] |
|                                          .  ~  .               |
|                                      .-""""""""""-.  uap       |
|                                    /  ( ) (o) ( )  \          |
| Hangat dari                        |  (o)  ( )  (o)  |         |
| kukusan, sampai                    |  ( ) (o) ( )    |  foto   |
| di meja tamu.                       \  (o) ( ) (o)  /   760 px |
| Paket dimsum untuk acara ...          '-.________.-'  terpotong|
| [ Pesan lewat WhatsApp ]                                       |
+----------------------------------------------------------------+

HP 390
+------------------------+
| Kukus   Paket  Tentang |
|      .-""""""""-.      |  kukusan 120% lebar layar,
|    / ( ) (o) ( ) \     |  terpotong kiri kanan
|   | (o) ( ) (o)   |    |  tinggi area 400 px
|    \ ( ) (o) ( ) /     |
| Hangat dari kukusan,   |
| sampai di meja tamu.   |
| Paket dimsum ...       |
| [ Pesan lewat WA     ] |
+------------------------+
```

Teks rata kiri dan menempel bawah seperti sekarang. Kukusan di kanan, sengaja terpotong bawah (desktop) atau kiri kanan (HP), sama dengan bahasa visual section "Buka tutupnya".

## Motion moment (satu orkestrasi, saat halaman dimuat)

**"Kukusan diletakkan di meja, lalu uapnya naik."** Momen ini dipilih karena tagline-nya sendiri ("hangat dari kukusan") adalah soal uap dan panas. Animasi menjelaskan produknya, bukan hiasan.

| Waktu       | Yang terjadi                                                                 | Teknis                                                     |
| ----------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 0 ms        | H1 sudah tampil (elemen LCP, tidak pernah opacity 0)                         | Server render                                              |
| 0 to 550    | Tiap baris H1 naik dari balik tirai, stagger 80 ms                           | `y: 105% to 0`, ease.out, wadah `overflow-hidden`          |
| 100 to 850  | Kukusan masuk berputar: `rotate -120 to 0`, `scale .6 to 1`                  | spring, bounce 0,35                                        |
| 450 to 850  | Kalimat dan tombol fade-up 16 px                                             | 400 ms ease.out                                            |
| 800 to 4250 | Empat gumpalan uap naik dari kukusan lalu menghilang, sekali saja            | radial-gradient, `transform` dan `opacity` saja            |

Setelah sekitar 4,3 detik hero diam. Tidak ada loop, jadi tidak perlu tombol jeda (WCAG 2.2.2) dan hero tetap tanpa aksi tambahan.

Hover tombol tetap transisi warna 150 ms yang sudah ada. Tidak ada animasi lain di halaman mana pun.

**Reduced motion:** semua langsung di keadaan akhir, uap tidak ditampilkan.

**Performa:** H1 tidak disembunyikan, foto kukusan tetap `next/image` dengan `priority` dan ruangnya dipesan sejak awal (tanpa layout shift). Uap dirender sebagai SVG di komponen client terpisah.

## Lottie

Tidak dipakai di versi ini. Uap dibuat dengan CSS, cukup ringan dan tidak butuh aset. Bila nanti mau uap yang lebih realistis, aset yang dibutuhkan: **loop uap putih tipis naik dari bawah, latar transparan, 3 sampai 4 detik, di bawah 100 KB `.lottie`**, diputar sekali di atas kukusan.

## Review terhadap default generik

- Palet dan font: bukan pilihan baru, sudah dari PRD dan canvas.
- Satu momen saja, di hero. Tidak ada fade-up di setiap section.
- Gerak putar kukusan dan uap spesifik untuk dimsum; tidak bisa dipindah ke produk lain tanpa kehilangan makna.
- Tidak ada eyebrow, kata beraksen warna, gradient dekoratif, atau panah di tombol.
- Yang diganti dari draf pertama: semula uap dibuat loop terus-menerus. Diganti jadi sekali naik karena loop melanggar WCAG 2.2.2 tanpa tombol jeda, padahal hero tidak boleh punya aksi tambahan.

## Catatan implementasi

- **CSS keyframes, bukan `motion`.** Animasi berjalan sejak paint pertama tanpa menunggu JavaScript, jadi tidak ada kukusan yang diam miring lalu meloncat saat hidrasi. Hero tetap server component, tanpa library tambahan. Pantulan spring dibuat dengan easing `linear()` hasil hitungan pegas (redaman 0,55, lewat sekitar 12 persen).
- **Uap: gumpalan `radial-gradient`, bukan SVG blur.** Versi SVG blur terpotong oleh region filter dan terlalu samar. Pendekatan "matikan uap di mode hemat data" dihapus: uap tidak mengunduh apa pun.
- **Tata letak per lebar layar.** HP dan tablet (di bawah 1024 px): kukusan utuh dan bundar penuh di atas teks. Versi HP yang terpotong datar tepat di atas judul terlihat janggal. Desktop: kukusan mulai di x 640 px (setelah kolom teks) dan terpotong bawah. Di 1024 sampai 1279 px juga terpotong kanan.
- **Diuji:** tidak ada tabrakan teks dengan foto dan tidak ada gulir ke samping di 320x568, 360x640, 375x667, 390x844, 414x896, 667x375, 844x390, 768x1024, 1024x768, 1280x720, 1440x900, 1920x1080. Dengan reduced motion, tidak ada animasi di hero dan uap tidak tampil. Lighthouse mobile Beranda: Performance 97 sampai 98, Accessibility 100, LCP 2,5 detik (3,0 detik saat cache gambar dingin), CLS 0.
- **Catatan visual:** foto kukusan yang sama juga dipakai section "Buka tutupnya". Usulan: generate foto kukusan khusus hero (misalnya tutup sedikit terbuka atau isi berbeda) dengan nama `hero/kukusan.webp`, latar transparan.

## Dampak ke file

- Tambah: `src/components/hero/Uap.tsx`, blok "Hero" di `src/app/globals.css`
- Ubah: `src/sections/home/Hero.tsx`, `site.hero.judulBaris` di `src/content/site.ts` dan `src/lib/types.ts`
- `HeroMedia` dan dukungan video hero tetap ada untuk opsi video, tetapi tidak dipakai Beranda selama hero animasi aktif
- `hero/lebar.webp` dan `hero/tegak.webp` tetap dipakai untuk gambar Open Graph sampai ada penggantinya
- PRD 5.1, 9.3, dan 15 no. 2 diperbarui setelah plan disetujui

## Tambahan: gerak ringan di section lain (permintaan Alan, 22 Desember 2026)

Alan meminta section lain diberi animasi ringan supaya tidak terasa kosong. Ini melonggarkan aturan "satu momen per halaman" dan PRD 9.3 "tidak ada animasi muncul saat digulir". Supaya tetap ringan dan tidak jadi fade-up seragam:

- **Teknik:** komponen kecil `GerakMuncul` (client, di layout) menandai elemen `[data-muncul]` dengan kelas `tampil` saat melewati 90 persen tinggi layar, dicek sekali per frame saat scroll. Gerak dijalankan transisi CSS 500 sampai 550 ms, sekali saja. Elemen yang sudah terlihat saat halaman dibuka langsung tampil tanpa gerak (LCP aman). Elemen yang terlewat karena gulir cepat atau loncat lewat link `#` ikut ditandai. Tanpa JavaScript atau dengan `prefers-reduced-motion`, semua konten tampil diam. Versi pertama memakai CSS scroll-driven (`animation-timeline: view()`), tetapi diganti karena tidak jalan di Firefox dan geraknya terlalu tipis karena mengikuti scroll.
- **Jenis gerak, sesuai isi:**

| Atribut `data-muncul` | Gerak                                      | Dipakai di                                                    |
| --------------------- | ------------------------------------------ | ------------------------------------------------------------- |
| `naik`                | naik 28 px, opacity 0 ke 1                 | Judul section, teks dua kolom, kartu paket, tanya jawab       |
| `foto`                | naik 36 px dan scale 0,97 ke 1             | Foto besar dua kolom (Beku, Dapur, Mitra, foto dapur utama)   |
| `pop`                 | naik 16 px dan scale 0,9 ke 1              | Tujuh foto varian                                             |
| `putar`               | rotate -40 derajat ke 0, scale 0,85 ke 1   | Kukusan di "Buka tutupnya", gema dari hero                    |
| `pin`                 | jatuh 40 px dengan pantulan kecil          | Pin peta di Tentang                                           |

- **Stagger:** item sejajar dalam grid diberi `--i` (indeks kolom), jeda 90 ms per kolom, jadi satu baris tidak bergerak serentak.
- **Tidak dianimasikan:** H1 dan pengantar halaman, hero (sudah punya momennya sendiri), footer, ShowcaseCTA, tombol. Hover tetap transisi warna 150 ms.
- **ShowcaseCTA** dipindah ke tengah bawah seperti tema showcase lain (permintaan Alan). Footer di HP diberi ruang bawah supaya tombol ini tidak menutupi apa pun di akhir halaman.

---

# Rombak Beranda: jual per porsi

Status: **disetujui Alan dan sudah dibangun, 22 Desember 2026.** Foto porsi dari Prompt 1 sudah terpasang (`public/images/porsi/`); Prompt 2 sampai 4 belum. Keputusan: keranjang mini (beberapa menu dalam satu pesan), 8 menu dan harga usulan dipakai plus 4 Paket Beku, aturan kirim porsi "sebelum 14.00 diantar hari ini" disetujui. Alan minta dokumen prompt aset dulu (`docs/Prompt-Generate-Gambar-Porsi.md`); build dimulai setelah itu, dengan foto varian lama sebagai pengganti sementara bila foto baru belum ada.

22 Desember 2026. Permintaan Alan: Beranda menjual dimsum **per orang/per porsi**, bukan paket untuk banyak orang. Paket Acara pindah sepenuhnya ke katalog `/paket`. Referensi alur: lumpiambakcun.com (pilih produk, atur jumlah, panel "Pesananmu" dengan total, kirim ke WhatsApp; pita "Ada rapat, arisan, atau acara?" untuk pesanan banyak). Aset boleh di-generate ulang.

Yang diambil dari referensi hanya **alurnya**. Tampilannya tetap Kukus: palet kecap dan udang, Reddit Sans, kukusan dan uap. Tidak memakai kuning/merah, ilustrasi garis latar, logo halal, atau testimoni.

## Palette dan type

Tetap (PRD 6). Panel pesanan memakai bidang putih di atas section abu supaya terasa seperti "nampan"; total memakai kecap 700, bukan udang (udang tetap hanya isian tombol utama).

## Menu per porsi (usulan, semua angka contoh)

Siap santap, dikirim hangat, satuan box:

| Menu                | Isi per box                                      | Harga  |
| ------------------- | ------------------------------------------------ | ------ |
| Dimsum Campur       | 6 pcs: 2 siomay ayam, 2 hakau, 1 lumpia kulit tahu, 1 siomay mentai | 32000 |
| Siomay Ayam         | 5 pcs                                            | 22000  |
| Hakau Udang         | 4 pcs                                            | 26000  |
| Siomay Mentai       | 4 pcs                                            | 25000  |
| Lumpia Kulit Tahu   | 4 pcs                                            | 22000  |
| Siomay Mercon       | 4 pcs                                            | 24000  |
| Ceker Pedas         | 1 porsi                                          | 20000  |
| Bakpao Ayam         | 2 pcs                                            | 16000  |

Beku untuk di rumah: **tidak di Beranda** (permintaan Alan setelah dibangun). Paket Beku hanya di `/paket#beku`; Beranda khusus pesanan satu orang.

## Layout Beranda baru

```text
[Header: Kukus        Menu  Paket Acara  Tentang  (WhatsApp)]

1 HERO (tetap animasi kukusan + uap)
  H1  "Dimsum hangat, mulai satu porsi."
  P   "Pilih menunya, atur jumlahnya, kirim ke WhatsApp."
  [ Pilih menu ]  -> #menu

2 MENU  #menu  (latar abu)
  Siap santap | Beku untuk di rumah        (dua kelompok, bukan tab)
  +-------+ +-------+ +-------+  +----------------------+
  | foto  | | foto  | | foto  |  | Pesananmu            |
  | nama  | | nama  | | nama  |  | 2 x Dimsum Campur  - + |
  | isi   | | isi   | | isi   |  | 1 x Bakpao Ayam    - + |
  | Rp  + | | Rp  + | | Rp  + |  | Total      Rp80.000  |
  +-------+ +-------+ +-------+  | belum termasuk ongkir|
  (grid 2 kolom HP, 3 desktop)   | [Kirim lewat WhatsApp]|
                                  +----------------------+
  Desktop: panel menempel (sticky) di kanan.
  HP: bar bawah "3 item · Rp80.000  [Lihat pesanan]", panel muncul dari bawah.

3 PITA ACARA (latar kecap)
  "Ada arisan, rapat, atau syukuran?"
  "Paket untuk 5 sampai 25 orang, mulai Rp85.000."  (dihitung dari paket.ts)
  chip: Arisan · Kantor · Ulang Tahun · Syukuran · Cicip  -> /paket#acara
  [ Lihat paket acara ]

4 KATA PELANGGAN: contoh ulasan bergaya kartu ulasan peta, berjalan kanan ke kiri, berhenti saat hover/sentuh/fokus (tombol Jeda dihapus atas permintaan Alan) (permintaan Alan, menggantikan tanya jawab)

5 BATAS PESAN (teks diganti untuk porsi, lihat di bawah)
```

Section "Pilih paketnya", "Buka tutupnya", teaser Beku, dan "Dilipat pagi" (permintaan Alan, setelah dibangun) dihapus dari Beranda (isinya kini ada di menu). `/paket` tetap katalog: Paket Acara, Paket Beku, Varian, dengan judul "Paket untuk acara".

## Perilaku pemesanan

- Tombol `+` di kartu menambah 1 box ke pesanan. Di panel, `-`/`+` mengubah jumlah; 0 menghapus baris.
- Tombol "Kirim lewat WhatsApp" membuka `wa.me` dengan pesan:

```text
Halo Kukus, saya mau pesan:

- 2 Dimsum Campur (Rp64.000)
- 1 Bakpao Ayam (Rp16.000)

Total: Rp80.000 (belum termasuk ongkir)

Nama:
Alamat kirim:
Jam antar:
```

- **Tanpa JavaScript** tiap kartu tetap punya link "Pesan" ke WhatsApp untuk menu itu saja, jadi situs tetap bisa dipakai.
- Pesanan tidak disimpan (tidak ada localStorage, akun, atau pembayaran). Admin tetap memastikan stok dan ongkir.

## Aturan kirim porsi (usulan, contoh)

"Pesan sebelum 14.00, diantar hari ini di sekitar Banyumanik. Dapur libur hari Senin." Aturan H-1 jam 15.00 tetap berlaku untuk Paket Acara dan ditulis di `/paket`.

## Motion

- Hero: tetap.
- Gerak masuk ringan (`data-muncul`): tetap di section lain.
- Baru, merespons aksi: angka jumlah "pop" saat berubah, baris pesanan masuk dengan geser kecil, bar bawah HP naik saat item pertama ditambah, panel HP naik dari bawah. Semua 150 sampai 250 ms, CSS, menghormati reduced motion.

## Aset yang perlu di-generate

Gaya: foto dari atas, satu porsi di **box styrofoam putih** dengan tutup terbuka (ceker di mangkuk styrofoam), **latar transparan**, cahaya hangat dari kiri atas, rasio 1:1, 1200 px. Kemasan murah sengaja dipilih karena target tema ini UMKM kecil (permintaan Alan). Transparan supaya kartu bisa menampilkan box "keluar" dari bingkai seperti referensi. Kukusan bambu hanya di hero, sebagai alat masak. Paket Beku (mika plastik) dan Paket Acara (styrofoam, nampan plastik, tampah) punya prompt opsional untuk mengganti foto lama.

1. `porsi/campur.webp`, 2. `porsi/siomay.webp`, 3. `porsi/hakau.webp`, 4. `porsi/mentai.webp`, 5. `porsi/kulit-tahu.webp`, 6. `porsi/mercon.webp`, 7. `porsi/ceker.webp`, 8. `porsi/bakpao.webp`
9. `hero/kukusan.webp`: kukusan khusus hero (tutup sedikit terbuka), supaya tidak sama dengan foto lain.

Sampai aset datang, kartu memakai foto varian yang ada sebagai pengganti. Prompt lengkap: `docs/Prompt-Generate-Gambar-Porsi.md`.

## Review terhadap default generik

- Alur keranjang mini adalah kebutuhan brief (beli per orang), bukan hiasan.
- Tidak menyalin kuning-merah, ilustrasi garis latar, eyebrow "KHAS SEMARANG", atau kata beraksen bergelombang dari referensi: itu identitas mereka.
- Kartu menu memakai foto box transparan yang keluar dari bingkai, bukan kartu rounded identik dengan shadow seragam.

## Dampak ke PRD

Bagian 1, 4 (keranjang dan penghitung jadi termasuk), 5.3 (komponen client baru: `Pesanan`), 7 (tipe `Porsi`, file `porsi.ts`), 8.1 (menu header), 8.2 (Beranda baru), 9.1 (pesan WhatsApp baru), 12 (kriteria uji pesanan) diperbarui setelah plan disetujui.
