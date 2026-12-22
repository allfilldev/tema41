# Prompt Generate Gambar: Kukus

22 Desember 2026 · Alan

Canvas: https://claude.ai/artifact/NAwb5WmC4X4ko5GXkZY21o (page `kukus` dan `hp`). Semua gambar mockup ada di sini, kecuali dua foto hero (`hero-lebar` dan `hero-tegak`).

## Cara pakai

Total **26 gambar dalam 5 prompt**.

| Prompt | Rasio di Flow | Isi | Jumlah | Butuh referensi |
| --- | --- | --- | --- | --- |
| 1 | 1:1 | Menu varian | 7 | Tidak |
| 2 | 1:1 | Kukusan dari atas, isi 20 | 3 | Ya, dari Prompt 1 |
| 3 | 16:9 | Paket Acara | 5 | Ya, dari Prompt 1 |
| 4 | 16:9 | Paket Beku | 5 | Ya, dari Prompt 1 |
| 5 | 16:9 | Dapur dan mitra | 6 | Tidak |

**Langkah:**
1. Jalankan berurutan. Prompt 1 dulu, karena hasilnya menjadi referensi Prompt 2, 3, dan 4.
2. Set rasio di Flow sesuai tabel. Rasio yang tertulis di teks prompt tidak berpengaruh.
3. Untuk Prompt 2, 3, dan 4, lampirkan tiga hasil Prompt 1: `menu-hakau`, `menu-siomay`, dan `menu-kulit-tahu`.
4. Paste satu blok utuh.
5. Simpan berurutan `01`, `02`, dan seterusnya di `_assets/kukus/prompt-<nomor>/`.
6. Kirim hasilnya ke Claude. Pencocokan nama file, crop, potong latar, dan konversi webp dikerjakan Claude.

**Kalau Flow hanya membuat variasi gambar 1:** kirim ulang per gambar. Paste bagian STYLE dan RULES, lalu satu baris `Image` saja.

**Yang perlu dicek sebelum disimpan:**
- **Jumlah dimsum.** Kukusan harus berisi 20 pcs, karena situs menghitung 1 kukusan = 20 pcs. AI sering salah hitung, jadi generate ulang bila meleset.
- **Isi kotak** sesuai barisnya di Prompt 3 dan 4. Selisih kecil di foto tampah (100 pcs) masih wajar.
- **Tidak ada tulisan, logo, atau label** di kotak, celemek, maupun kemasan. Termasuk logo halal.

**Gaya foto Kukus:**
- Foto makanan asli, bukan render 3D. Cahaya pagi lembut dari kiri atas, warna natural, tekstur jelas.
- Produk di latar polos abu dingin #F3F4F6, sama dengan warna kartu di web. Tanpa properti hiasan.
- Rasa oriental hanya dari kukusan bambu dan makanannya. Tanpa lampion, naga, merah, atau emas.

## Prompt 1 · Rasio 1:1 · Menu varian (7 gambar)

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | menu-hakau.webp | Beranda, Menu | 1000 × 1000 |
| 02 | menu-siomay.webp | Beranda, Menu | 1000 × 1000 |
| 03 | menu-kulit-tahu.webp | Beranda, Menu | 1000 × 1000 |
| 04 | menu-ceker.webp | Beranda, Menu | 1000 × 1000 |
| 05 | menu-bakpao.webp | Beranda, Menu | 1000 × 1000 |
| 06 | menu-mentai.webp | Beranda, Menu | 1000 × 1000 |
| 07 | menu-mercon.webp | Beranda, Menu | 1000 × 1000 |

Di halaman Menu versi HP, foto dipotong menjadi 4:3. Karena itu makanan harus berada di tengah tinggi gambar.

```text
Create 7 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

STYLE for every image: realistic close-up food photography of freshly steamed homemade dim sum, not a 3D render or illustration. Soft morning window light from the upper left, one gentle shadow falling to the lower right, natural colors, crisp appetizing texture, slightly moist surface. Camera at a three-quarter angle about 35 degrees above the table. Seamless plain cool light gray background, exact color #F3F4F6, the same in every image.
RULES for every image: square 1:1; one single food item only, centered, filling about 60 percent of the width and staying within the middle 65 percent of the height so it can be cropped to 4:3; the whole item visible with empty background on all sides; no plate, no steamer, no chopsticks, no sauce dish, no garnish or props unless the image line asks for it; no hands; no text, letters, logos, brand marks or watermarks anywhere.

Image 1: one hakau, a crescent-shaped shrimp dumpling with a thin translucent white skin and about nine neat pleats along the top edge, the pink shrimp filling softly visible through the skin.
Image 2: one open-top chicken siomay, a round dumpling with a thin pale yellow wrapper gathered loosely around the sides, minced chicken filling with tiny flecks of carrot and spring onion slightly rising above the rim, a small pinch of finely grated carrot on top.
Image 3: one tofu skin roll, a short rectangular parcel wrapped in thin wrinkled golden-brown tofu skin, lightly glossy, folded neatly with no filling leaking.
Image 4: a small round plain white ceramic bowl with a serving of braised chicken feet dim sum, chopped into short pieces, plump and tender, coated in a glossy reddish-brown sauce with a few small slices of red chili, arranged low in the bowl so it looks appetizing.
Image 5: one steamed chicken bakpao, a round fluffy white bun with soft twisted pleats meeting at the center of the top, matte smooth surface, closed.
Image 6: one mentai siomay, the same open-top chicken siomay with a pale yellow wrapper, topped with a smooth layer of creamy orange mentai sauce lightly torched with a few brown spots, and one thin small strip of dark nori across the top.
Image 7: one spicy mercon siomay, the same open-top chicken siomay with a pale yellow wrapper, topped with a chunky glossy red bird's eye chili sambal with visible chili seeds.
```

## Prompt 2 · Rasio 1:1 · Kukusan dari atas, isi 20 (3 gambar)

Lampirkan `menu-hakau`, `menu-siomay`, dan `menu-kulit-tahu` sebagai referensi.

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | kukusan-1.webp | Penghitung porsi di Beranda, Detail paket | 1000 × 1000, latar transparan |
| 02 | kukusan-2.webp | Penghitung porsi, Detail paket, bagian atas Menu | 1400 × 1400, latar transparan |
| 03 | kukusan-3.webp | Penghitung porsi, Detail paket | 1000 × 1000, latar transparan |

Ketiganya dipotong mengikuti lingkaran kukusan, lalu tampil berjajar. Ukuran dan posisi kukusan harus sama persis.

```text
Create 3 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

REFERENCES: the attached photos show the exact hakau, chicken siomay and tofu skin roll to use. Keep their shape, color and size relation the same in every image.

THE STEAMER: one round open bamboo steamer basket without its lid, light natural bamboo, thin double rim, lined with plain white parchment paper. Identical basket in every image.

STYLE for every image: realistic food photography, not a 3D render or illustration. Camera exactly overhead, looking straight down at 90 degrees with no perspective tilt, so the basket is a perfect circle. Soft morning window light from the upper left, natural colors, crisp texture, freshly steamed. Seamless plain cool light gray background, exact color #F3F4F6.
RULES for every image: square 1:1; the basket perfectly centered and filling 92 percent of the width, the same size and position in all three images; the full rim visible and never cropped; exactly 20 pieces of dim sum in three rings: 1 piece in the center, 6 pieces in the inner ring, 13 pieces in the outer ring, evenly spaced, not overlapping; no lid, chopsticks, sauce, leaves, hands or props; no steam covering the food; no text, letters, logos, brand marks or watermarks anywhere.

Image 1: center: 1 chicken siomay. Inner ring: 6 hakau. Outer ring: 13 pieces alternating hakau and chicken siomay.
Image 2: center: 1 small round white steamed bakpao with twisted pleats. Inner ring: 6 golden tofu skin rolls pointing toward the center. Outer ring: 13 pieces, mostly chicken siomay, with 5 mentai siomay topped with torched creamy orange sauce and a small nori strip spread evenly among them.
Image 3: center: 1 chicken siomay. Inner ring: 6 spicy siomay topped with glossy red chili sambal. Outer ring: 13 pieces alternating hakau and golden tofu skin rolls.
```

## Prompt 3 · Rasio 16:9 · Paket Acara (5 gambar)

Lampirkan `menu-hakau`, `menu-siomay`, dan `menu-kulit-tahu` sebagai referensi.

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | paket-arisan.webp | Beranda, Paket Acara, Detail | 1600 × 1200 |
| 02 | paket-kantor.webp | Beranda, Paket Acara, Detail | 1600 × 1200 |
| 03 | paket-ultah.webp | Beranda, Paket Acara, Detail | 1600 × 1200 |
| 04 | paket-syukuran.webp | Beranda, Paket Acara, Detail | 1600 × 1200 |
| 05 | paket-cicip.webp | Paket Acara, Detail | 1600 × 1200 |

Dibuat di 16:9, lalu sisi kiri dan kanan dipotong menjadi 4:3. Isi tiap baris sama dengan isi paket yang tertulis di situs.

```text
Create 5 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

REFERENCES: the attached photos show the exact hakau, chicken siomay and tofu skin roll to use. Keep their shape and color the same in every image. Mentai siomay is the same siomay topped with torched creamy orange sauce and a small nori strip. Bakpao is a small round white steamed bun with twisted pleats.

THE BOX: a shallow open rectangular kraft cardboard food box, plain natural brown, lined with white parchment paper, no lid visible, no printing.

STYLE for every image: realistic catering food photography, not a 3D render or illustration. Soft morning window light from the upper left, gentle shadows to the lower right, natural appetizing colors, crisp texture, freshly steamed. Camera at a high three-quarter angle about 50 degrees above the table. Seamless plain cool light gray background and table surface, exact color #F3F4F6.
RULES for every image: landscape 16:9; keep every main subject inside the middle 75 percent of the width because the left and right sides will be cropped; pieces arranged in tidy straight rows, each piece clearly separate; no people, hands, chopsticks, flowers, sauce bottles or decorations unless the image line asks for it; no red and gold ornaments; no text, letters, logos, brand marks or watermarks anywhere, including on the boxes.

Image 1: three identical kraft boxes on the table, one in front in full view and two behind it side by side. Each box holds 20 pieces in 5 columns of 4: a column of chicken siomay, a column of hakau, a column of chicken siomay, a column of tofu skin rolls, a column of mentai siomay.
Image 2: ten identical small square kraft boxes in two tidy rows of five, one box for each person. Every box holds exactly 4 pieces in a 2 by 2 layout: one chicken siomay, one hakau, one tofu skin roll, one mentai siomay.
Image 3: a birthday arrangement on one large round plain white serving board: about 80 pieces of dim sum in neat concentric circles, mostly chicken siomay, then mentai siomay, with some hakau and small white bakpao, built slightly higher in the middle, with three thin plain candles in pale coral pink standing in the center, lit with small warm flames.
Image 4: a large round shallow woven bamboo tray called a tampah, lined with fresh green banana leaf, filled with about 100 pieces of dim sum in neat concentric circles: mostly chicken siomay, with hakau, tofu skin rolls, a few small white bakpao and a few siomay topped with red chili sambal. The full round tray is visible.
Image 5: one round open bamboo steamer basket lined with white parchment, holding exactly 20 pieces of dim sum: 8 chicken siomay, 6 hakau and 6 tofu skin rolls, a light wisp of steam rising. The full basket is visible.
```

## Prompt 4 · Rasio 16:9 · Paket Beku (5 gambar)

Lampirkan `menu-hakau`, `menu-siomay`, dan `menu-kulit-tahu` sebagai referensi.

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | beku-utama.webp | Beranda, bagian atas Paket Beku | 1800 × 1200 |
| 02 | beku-siomay.webp | Paket Beku | 1600 × 1200 |
| 03 | beku-campur.webp | Paket Beku | 1600 × 1200 |
| 04 | beku-bakpao.webp | Paket Beku | 1600 × 1200 |
| 05 | beku-keluarga.webp | Paket Beku | 1600 × 1200 |

`beku-utama` menyatu dengan latar abu di web, jadi tepi kotaknya tidak boleh terpotong.

```text
Create 5 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

REFERENCES: the attached photos show the exact hakau, chicken siomay and tofu skin roll to use. Keep their shape and color the same, but frozen.

THE BOX: a shallow open rectangular kraft cardboard food box, plain natural brown, lined with white parchment paper, no lid visible, no printing.

STYLE for every image: realistic product photography of cooked and then frozen dim sum, not a 3D render or illustration. A light, even dusting of fine white frost on every piece, matte cold surface, colors still natural and appetizing, no thick ice, no water drops, no steam. Clean soft daylight from the upper left, gentle shadows to the lower right. Camera at a high three-quarter angle about 50 degrees above the table. Seamless plain cool light gray background and table surface, exact color #F3F4F6.
RULES for every image: landscape 16:9; keep every box completely inside the middle 70 percent of the width with empty background around it, because the left and right sides will be cropped; pieces in tidy straight rows, each piece clearly separate; no people, hands, ice cubes, freezer, plastic bags or props; no text, letters, logos, brand marks, labels or watermarks anywhere.

Image 1: three identical square kraft boxes of frozen dim sum, two in front side by side and one behind in the center. Front left: 9 chicken siomay in 3 rows of 3. Front right: 9 hakau in 3 rows of 3. Back: 3 rows of 3, chicken siomay and tofu skin rolls. All three boxes fully visible.
Image 2: one kraft box holding exactly 20 frozen chicken siomay in 4 rows of 5.
Image 3: one kraft box holding exactly 20 frozen pieces in 4 rows of 5, grouped in order from the back: 8 chicken siomay, then 6 hakau, then 6 tofu skin rolls.
Image 4: one long kraft box holding exactly 10 frozen round white bakpao buns with twisted pleats, in 2 rows of 5.
Image 5: one large wide kraft box holding exactly 50 frozen pieces in 5 rows of 10: three rows of chicken siomay, one row of hakau, one row of tofu skin rolls.
```

## Prompt 5 · Rasio 16:9 · Dapur dan mitra (6 gambar)

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | dapur-utama.webp | Bagian atas Tentang dapur | 2400 × 1200 |
| 02 | dapur-giling.webp | Tentang dapur | 1600 × 1200 |
| 03 | dapur-lipat.webp | Beranda, Tentang dapur | 1600 × 1200 |
| 04 | dapur-kukus.webp | Beranda, Tentang dapur | 1600 × 1200 |
| 05 | dapur-kemas.webp | Beranda, Tentang dapur | 1600 × 1200 |
| 06 | mitra-utama.webp | Beranda, Kemitraan | 1600 × 900 |

Tim selalu memakai celemek cokelat gelap, penutup kepala, dan sarung tangan, karena itu yang tertulis di halaman Dapur. `dapur-utama` dan `mitra-utama` dipotong menjadi 4:3 di HP atau di halaman Kemitraan.

```text
Create 6 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

THE KITCHEN: the same small, clean Indonesian home-business kitchen in images 1 to 5: plain white tiled walls, stainless steel worktables, a gas stove with stacked round bamboo steamers, one large window on the left letting in morning light, very tidy.
THE TEAM: fictional Indonesian adults, men and women, wearing plain white short-sleeved shirts, plain dark brown aprons in color #241310, plain dark brown head coverings that fully cover the hair, and clear food-safe gloves. Not resembling any celebrity.

STYLE for every image: realistic warm documentary photography, not a 3D render or illustration. Natural soft morning light from the left, true colors, shallow but not extreme depth of field, honest working moments, nobody posing or looking at the camera.
RULES for every image: landscape 16:9; keep the main subject inside the middle 70 percent of the width because the sides may be cropped; food always looks fresh and clean; no red lanterns, gold ornaments or Chinese New Year decorations; no text, letters, logos, certificates, brand marks or watermarks anywhere, including on walls, boxes, aprons and equipment.

Image 1: wide view of the kitchen in the early morning, three team members working at the stainless steel table folding dumplings, stacked bamboo steamers on the stove behind them releasing soft white steam lit by the window. Keep the important content in the middle half of the height.
Image 2: close view of gloved hands mixing freshly minced chicken and chopped shrimp with spring onion in a large stainless steel bowl on the worktable, small bowls of ingredients beside it.
Image 3: close-up of gloved hands folding the pleats of one hakau dumpling, a tidy row of finished uncooked hakau on a floured tray next to the hands.
Image 4: a tall stack of round bamboo steamers on the gas stove, a team member lifting the top lid with a cloth, thick soft steam rising, several chicken siomay visible inside the top basket. The face is turned away and partly hidden by steam.
Image 5: a team member placing siomay and hakau into plain kraft boxes in straight rows with tongs, several finished open boxes lined up on the table, one small blank white card lying beside a box.
Image 6: a different place, a bright simple home terrace in an Indonesian neighborhood: a friendly Indonesian woman around 35 in a plain light gray blouse, without apron or gloves, lifting a plain unprinted kraft box of frozen dim sum out of an open white insulated cooler box, more kraft boxes stacked inside the cooler. Light frost is visible on the dim sum.
```

## Tidak perlu di-generate

- **Hero** (`hero-lebar` dan `hero-tegak`): sesuai permintaan, tidak dibuat di sini. Foto yang sama juga dipakai di bagian penutup Beranda dan Tentang dapur.
- **Peta lokasi** di halaman Kontak: SVG buatan sendiri saat build.
- **Ikon alat masak, label pedas dan seafood, serta kartu ucapan:** digambar di kode.
- **Halaman Pesan dan 404:** tidak memakai foto.
