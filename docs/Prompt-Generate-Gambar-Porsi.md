# Prompt Generate Gambar: Kukus, menu per porsi

22 Desember 2026 · Alan

Untuk rombak Beranda "jual per porsi" (`docs/design-plan.md`, bagian "Rombak Beranda"). Gaya mengikuti `Prompt-Generate-Gambar-Kukus.md` supaya serasi dengan foto yang sudah ada.

**Kemasan murah khas UMKM** (permintaan Alan): porsi siap santap di **box styrofoam putih**, ceker di **mangkuk styrofoam kecil**, Paket Beku di **mika plastik bening**. Kukusan bambu hanya muncul di hero, sebagai alat masak di dapur, bukan kemasan.

## Cara pakai

Total **9 gambar wajib dalam 2 prompt**, ditambah **10 gambar opsional dalam 2 prompt** untuk mengganti kemasan foto lama.

| Prompt | Rasio di Flow | Isi | Jumlah | Butuh referensi | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | 1:1 | Porsi satu orang di box styrofoam | 8 | Ya, foto varian yang sudah ada | Wajib |
| 2 | 1:1 | Kukusan hero, tutup sedikit terbuka | 1 | Ya, hasil Prompt 1 | Wajib |
| 3 | 16:9 | Paket Beku di mika plastik | 5 | Ya, foto varian yang sudah ada | Opsional |
| 4 | 16:9 | Paket Acara di styrofoam dan plastik | 5 | Ya, foto varian yang sudah ada | Opsional |
| 5 | 16:9 | Latar pita "Paket Acara" di Beranda (gelap) | 1 + 1 cadangan | Ya, foto varian yang sudah ada | Selesai (opsi A), terpasang di `public/images/acara/latar.webp` |
| 6 | 16:9 | Pola doodle dimsum untuk latar hero | 1 | Tidak | Selesai, dilacak jadi vektor `public/images/hero/pola.svg` |

Prompt 3 dan 4 mengganti foto lama yang masih memakai kotak kraft. Tanpa keduanya, situs tetap jalan, tetapi kemasan di `/paket` tidak sama dengan kemasan di Beranda.

**Langkah:**
1. Jalankan Prompt 1 dulu. Lampirkan tiga foto varian yang sudah ada sebagai referensi: `public/images/varian/hakau.webp`, `siomay.webp`, dan `kulit-tahu.webp` (sama dengan `menu-hakau`, `menu-siomay`, dan `menu-kulit-tahu` di `_assets/kukus/prompt-1/`).
2. Set rasio di Flow ke 1:1. Rasio yang tertulis di teks prompt tidak berpengaruh.
3. Paste satu blok utuh.
4. Simpan berurutan `01`, `02`, dan seterusnya di `_assets/kukus/porsi-<nomor prompt>/`.
5. Kirim hasilnya ke Claude. Pencocokan nama file, potong latar jadi transparan, crop, dan konversi webp dikerjakan Claude.

**Kalau Flow hanya membuat variasi gambar 1:** kirim ulang per gambar. Paste bagian REFERENCES, CONTAINERS, STYLE, dan RULES, lalu satu baris `Image` saja.

**Yang perlu dicek sebelum disimpan:**
- **Jumlah isi** sesuai tabel. Situs menulis isinya ("6 pcs", "4 pcs"), jadi foto harus cocok. Generate ulang bila meleset.
- **Dari atas tegak lurus**, supaya delapan box terlihat seragam saat berjajar di kartu menu.
- **Wadah tidak terpotong** di tepi gambar, termasuk tutup box yang terbuka.
- **Styrofoam polos**: putih bersih, tanpa cetakan, stiker, atau karet gelang. Mika plastik bening tanpa label.
- **Tidak ada tulisan, logo, atau label** di mana pun. Termasuk logo halal.

**Gaya foto (sama dengan foto Kukus yang lain):**
- Foto makanan asli, bukan render 3D. Cahaya pagi lembut dari kiri atas, warna natural, tekstur jelas.
- Prompt 1 dan 2: latar polos abu sedang #CFD2D8. Lebih gelap dari kartu web supaya styrofoam putih mudah dipisahkan saat latar dibuang (transparan). Tanpa properti dan tanpa bayangan panjang.
- Prompt 3 dan 4: latar polos abu dingin #F3F4F6, sama dengan foto `/paket` yang lain (latar tidak dibuang).
- Rasa oriental hanya dari kukusan bambu dan makanannya. Tanpa lampion, naga, merah, atau emas.

## Prompt 1 · Rasio 1:1 · Porsi satu orang di box styrofoam (8 gambar)

| No | File | Menu di situs | Isi yang harus terlihat | Ukuran akhir |
| --- | --- | --- | --- | --- |
| 01 | porsi/campur.webp | Dimsum Campur | 6 pcs: 2 siomay ayam, 2 hakau, 1 lumpia kulit tahu, 1 siomay mentai | 1200 × 1200, transparan |
| 02 | porsi/siomay.webp | Siomay Ayam | 5 siomay ayam | 1200 × 1200, transparan |
| 03 | porsi/hakau.webp | Hakau Udang | 4 hakau | 1200 × 1200, transparan |
| 04 | porsi/mentai.webp | Siomay Mentai | 4 siomay mentai | 1200 × 1200, transparan |
| 05 | porsi/kulit-tahu.webp | Lumpia Kulit Tahu | 4 lumpia kulit tahu | 1200 × 1200, transparan |
| 06 | porsi/mercon.webp | Siomay Mercon | 4 siomay mercon | 1200 × 1200, transparan |
| 07 | porsi/ceker.webp | Ceker Pedas | 1 mangkuk styrofoam kecil berisi ceker | 1200 × 1200, transparan |
| 08 | porsi/bakpao.webp | Bakpao Ayam | 2 bakpao | 1200 × 1200, transparan |

Kedelapannya tampil berjajar di kartu menu, jadi ukuran dan posisi box harus sama persis.

```text
Create 8 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

REFERENCES: the attached photos show the exact hakau, chicken siomay and tofu skin roll to use. Keep their shape, color and size relation the same in every image. Mentai siomay is the same chicken siomay topped with a smooth layer of creamy orange mentai sauce lightly torched with a few brown spots and one thin small strip of dark nori. Mercon siomay is the same chicken siomay topped with chunky glossy red bird's eye chili sambal with visible seeds. Bakpao is a round fluffy white steamed bun with soft twisted pleats meeting at the center of the top.

CONTAINERS: a small plain white disposable styrofoam clamshell food box for one person, about 15 by 12 cm, the kind sold at small Indonesian food stalls. The lid is hinged at the top edge and opened flat upward, so the empty inside of the lid shows above the filled base. Clean matte white foam with its slightly textured bead surface, no printing, no sticker, no rubber band. A small square of white parchment paper lines the base. Identical box, size and angle in images 1 to 6 and 8. Image 7 uses a small round plain white styrofoam bowl, about 12 cm across, without a lid.

STYLE for every image: realistic food photography of freshly steamed homemade dim sum, not a 3D render or illustration. Camera exactly overhead, looking straight down at 90 degrees with no perspective tilt. Soft morning window light from the upper left, natural colors, crisp appetizing texture, slightly moist surface. Seamless plain medium cool gray background, exact color #CFD2D8, the same in every image, with only a very short soft contact shadow, so the white foam stands out clearly from the background.
RULES for every image: square 1:1; the open box (base and opened lid together) centered and filling 80 percent of the height, the same size and position in all box images; every edge of the base and lid visible and never cropped; the food stays inside the base only; pieces evenly spaced and not overlapping; no chopsticks, spoon, sauce sachet, leaves, garnish, hands or props; no steam covering the food; no text, letters, logos, brand marks or watermarks anywhere, including on the foam.

Image 1: the box base holds exactly 6 pieces in two rows of three: 2 chicken siomay, 2 hakau, 1 tofu skin roll and 1 mentai siomay, alternating types so the colors are mixed.
Image 2: the box base holds exactly 5 chicken siomay: a row of three and a row of two.
Image 3: the box base holds exactly 4 hakau in a 2 by 2 arrangement, pleated edges facing the same direction.
Image 4: the box base holds exactly 4 mentai siomay in a 2 by 2 arrangement.
Image 5: the box base holds exactly 4 golden tofu skin rolls side by side in a neat row.
Image 6: the box base holds exactly 4 mercon siomay in a 2 by 2 arrangement.
Image 7: the small white styrofoam bowl, centered and filling 70 percent of the width, holding one serving of braised chicken feet dim sum, chopped into short plump pieces, coated in glossy reddish-brown sauce with a few small slices of red chili, piled low.
Image 8: the box base holds exactly 2 bakpao side by side, filling most of the base.
```

## Prompt 2 · Rasio 1:1 · Kukusan hero (1 gambar)

Lampirkan hasil Prompt 1 nomor 01 (`porsi/campur`) dan nomor 08 (`porsi/bakpao`) sebagai referensi isi, ditambah `public/images/kukusan.webp` untuk bentuk kukusan bambu.

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | hero/kukusan.webp | Hero Beranda (berputar saat dimuat) | 1400 × 1400, transparan |

Kukusan bambu dipertahankan di hero karena ini alat masak di dapur, bukan kemasan. Tutupnya digeser supaya hero tidak sama dengan foto lain di situs. Animasi uap dibuat di web, jadi foto tidak perlu uap.

```text
Create 1 photograph.

REFERENCES: the attached photos show the exact dim sum and bamboo basket style to use. Keep their shape, color and size relation the same.

STYLE: realistic food photography, not a 3D render or illustration. Camera exactly overhead, looking straight down at 90 degrees with no perspective tilt. Soft morning window light from the upper left, natural colors, crisp texture, freshly steamed. Seamless plain medium cool gray background, exact color #CFD2D8, with only a very short soft contact shadow.
SUBJECT: one large round open bamboo steamer basket, light natural bamboo, thin double rim, lined with white parchment paper, filled with a generous mix of dim sum in loose rings: chicken siomay, hakau, mentai siomay with torched orange sauce, golden tofu skin rolls and two white bakpao. Its matching woven bamboo lid rests on top but is slid toward the lower right, covering about one third of the basket, so most of the food is visible and the lid edge forms a clean curve.
RULES: square 1:1; the basket centered and filling 88 percent of the width; the full rim of the basket and the full lid visible, never cropped; no chopsticks, sauce, leaves, hands or props; no steam; no text, letters, logos, brand marks or watermarks anywhere.
```

## Prompt 3 · Rasio 16:9 · Paket Beku di mika plastik (5 gambar, opsional)

Lampirkan `menu-hakau`, `menu-siomay`, dan `menu-kulit-tahu` sebagai referensi. Menggantikan foto Paket Beku lama (kotak kraft) dengan nama file yang sama.

| No | File | Dipakai di | Isi | Ukuran akhir |
| --- | --- | --- | --- | --- |
| 01 | beku/utama.webp | Atas Paket Beku | 3 mika bertumpuk rapi | 1800 × 1200 |
| 02 | beku/siomay.webp | Siomay Ayam | 20 siomay ayam | 1600 × 1200 |
| 03 | beku/campur.webp | Campur | 20 pcs: siomay ayam, hakau, lumpia kulit tahu | 1600 × 1200 |
| 04 | beku/bakpao.webp | Bakpao Ayam | 10 bakpao | 1600 × 1200 |
| 05 | beku/keluarga.webp | Stok Keluarga | 2 mika, total 50 pcs | 1600 × 1200 |

```text
Create 5 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

REFERENCES: the attached photos show the exact hakau, chicken siomay and tofu skin roll to use. Keep their shape and color the same. Bakpao is a round fluffy white steamed bun with soft twisted pleats.

THE CONTAINER: a plain clear disposable rectangular plastic food container with a hinged clear lid, closed, the kind small Indonesian frozen food sellers use, about 20 by 14 cm and 5 cm deep. The dim sum is frozen: matte surface with a very light frost, pieces packed in tidy rows and clearly visible through the clear lid. No label, no sticker, no printing.

STYLE for every image: realistic product photography for a small home frozen food business, not a 3D render or illustration. Soft morning window light from the upper left, gentle shadows to the lower right, clean natural colors. Camera at a high three-quarter angle about 50 degrees above the table. Seamless plain cool light gray background and table surface, exact color #F3F4F6.
RULES for every image: landscape 16:9; keep every main subject inside the middle 75 percent of the width because the left and right sides will be cropped; the whole container visible; no ice cubes, freezer, hands, props or decorations; no text, letters, logos, brand marks or watermarks anywhere, including on the plastic.

Image 1: three closed containers stacked neatly in a short pile, slightly offset, the top one showing chicken siomay, the ones below showing mixed dim sum and bakpao at their sides.
Image 2: one closed container holding exactly 20 chicken siomay in 4 rows of 5.
Image 3: one closed container holding exactly 20 pieces in 4 rows of 5: a row of chicken siomay, a row of hakau, a row of tofu skin rolls, a row of chicken siomay.
Image 4: one closed container holding exactly 10 bakpao in 2 rows of 5.
Image 5: two closed containers side by side, together holding about 50 pieces of mixed chicken siomay, hakau and tofu skin rolls in tidy rows.
```

## Prompt 4 · Rasio 16:9 · Paket Acara di styrofoam dan plastik (5 gambar, opsional)

Lampirkan `menu-hakau`, `menu-siomay`, dan `menu-kulit-tahu` sebagai referensi. Menggantikan foto Paket Acara lama dengan nama file yang sama. Isi tiap baris sama dengan isi paket di situs.

| No | File | Paket | Kemasan | Ukuran akhir |
| --- | --- | --- | --- | --- |
| 01 | paket/arisan.webp | Paket Arisan, 60 pcs | 3 box styrofoam besar terbuka | 1600 × 1200 |
| 02 | paket/kantor.webp | Paket Kantor, 10 kotak | 10 box styrofoam kecil | 1600 × 1200 |
| 03 | paket/ultah.webp | Paket Ulang Tahun, 80 pcs | nampan plastik bening besar | 1600 × 1200 |
| 04 | paket/syukuran.webp | Paket Syukuran, 100 pcs | tampah bambu beralas daun pisang | 1600 × 1200 |
| 05 | paket/cicip.webp | Paket Cicip, 20 pcs | 1 box styrofoam besar terbuka | 1600 × 1200 |

Tampah dipertahankan untuk syukuran karena murah dan umum dipakai UMKM untuk acara.

```text
Create 5 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

REFERENCES: the attached photos show the exact hakau, chicken siomay and tofu skin roll to use. Keep their shape and color the same. Mentai siomay is the same siomay topped with torched creamy orange sauce and a small nori strip. Bakpao is a small round white steamed bun with twisted pleats.

PACKAGING: plain white disposable styrofoam food boxes with hinged lids opened flat behind the base, matte foam with its slightly textured bead surface; plain clear plastic trays with clear lids. No printing, no stickers, no rubber bands anywhere.

STYLE for every image: realistic catering food photography for a small home business, not a 3D render or illustration. Soft morning window light from the upper left, gentle shadows to the lower right, natural appetizing colors, crisp texture, freshly steamed. Camera at a high three-quarter angle about 50 degrees above the table. Seamless plain cool light gray background and table surface, exact color #F3F4F6.
RULES for every image: landscape 16:9; keep every main subject inside the middle 75 percent of the width because the left and right sides will be cropped; pieces arranged in tidy straight rows, each piece clearly separate; no people, hands, chopsticks, flowers, sauce bottles or decorations unless the image line asks for it; no red and gold ornaments; no text, letters, logos, brand marks or watermarks anywhere.

Image 1: three identical large open styrofoam boxes, one in front in full view and two behind it side by side. Each box holds 20 pieces in 5 columns of 4: a column of chicken siomay, a column of hakau, a column of chicken siomay, a column of tofu skin rolls, a column of mentai siomay.
Image 2: ten identical small open styrofoam boxes in two tidy rows of five, one box for each person. Every box holds exactly 4 pieces in a 2 by 2 layout: one chicken siomay, one hakau, one tofu skin roll, one mentai siomay.
Image 3: one large rectangular clear plastic tray with its clear lid set aside behind it, holding about 80 pieces in neat rows: mostly chicken siomay and mentai siomay, with some hakau and small white bakpao, and three thin plain candles in pale coral pink standing in the middle, lit with small warm flames.
Image 4: a large round shallow woven bamboo tray called a tampah, lined with fresh green banana leaf, filled with about 100 pieces of dim sum in neat concentric circles: mostly chicken siomay, with hakau, tofu skin rolls, a few small white bakpao and a few siomay topped with red chili sambal. The full round tray is visible.
Image 5: one large open styrofoam box holding exactly 20 pieces in 4 rows of 5: 8 chicken siomay, 6 hakau and 6 tofu skin rolls.
```

## Prompt 5 · Rasio 16:9 · Latar pita Paket Acara (pengganti ornamen SVG)

Untuk pita gelap "Ada acara bareng keluarga atau teman?" di Beranda (latar warna kecap #241310). Ornamen garis SVG dinilai kurang bagus, jadi diganti foto. Lampirkan `menu-hakau`, `menu-siomay`, dan `menu-kulit-tahu` sebagai referensi.

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| A | acara/latar.webp | Pita Paket Acara, sisi kanan (desktop) dan bawah (HP) | 2400 × 1350 |

**Penting:** sepertiga kiri gambar harus gelap polos, karena di situ ada judul, teks, chip, dan tombol. Di web, tepi kiri foto dipudarkan ke warna kecap, jadi latar foto harus gelap kecokelatan, bukan hitam kebiruan atau abu.

**Yang perlu dicek:** tidak ada tulisan, logo, lilin, atau orang. Semua makanan berada di separuh kanan. Kemasan murah khas UMKM (box styrofoam putih, tampah bambu), bukan kotak kraft atau piring mewah.

### Opsi A (disarankan): foto hidangan acara di meja gelap

```text
Create 1 photograph.

REFERENCES: the attached photos show the exact hakau, chicken siomay and tofu skin roll to use. Keep their shape and color the same. Mentai siomay is the same siomay topped with torched creamy orange sauce and a small nori strip. Bakpao is a small round white steamed bun with twisted pleats.

SCENE: a warm, low-key overhead photograph of a home gathering spread on a very dark brown wooden table. On the right half of the frame: one large round woven bamboo tray (tampah) lined with fresh green banana leaf and filled with neat rings of dim sum (mostly chicken siomay, with hakau, tofu skin rolls, mentai siomay and a few white bakpao), partly cropped by the right edge; next to it two open plain white styrofoam food boxes each holding a few dim sum, and a small dish of chili sauce. A soft wisp of steam rises from the tray.

STYLE: realistic food photography, not a 3D render or illustration. Camera exactly overhead, 90 degrees. One soft warm light from the upper right, deep natural shadows, rich but natural colors, crisp texture. The table and background are a deep warm dark brown, very close to color #241310, with subtle wood grain.
COMPOSITION RULES: landscape 16:9; all food and boxes stay inside the right 55 percent of the frame; the left 45 percent is only the empty dark wooden table, smoothly falling into darkness, with nothing else in it; the top and bottom edges may crop the tray slightly.
RULES: no people, hands, chopsticks, candles, flowers, cutlery, glasses or decorations; no red and gold ornaments; no text, letters, logos, labels, brand marks or watermarks anywhere, including on the styrofoam.
```

### Opsi B (cadangan): ilustrasi garis tangan

Pakai bila tetap ingin ornamen, bukan foto.

```text
Create 1 illustration.

SUBJECT: a hand-drawn line illustration of a round bamboo steamer seen from directly above, open, filled with dim sum: open-top siomay with frilled edges, crescent-shaped pleated hakau, small round bakpao with twisted pleats, and a few tofu skin rolls. Three soft wavy lines of steam rise from it.

STYLE: elegant single-weight ink line drawing with slightly uneven, natural hand-drawn strokes, like a sketch in a chef's notebook; light texture on the bamboo weave; no shading, no fill colors, no gradients. Lines in a muted warm brown, exact color #6B5550, on a flat solid deep dark brown background, exact color #241310, filling the whole image edge to edge.
COMPOSITION RULES: landscape 16:9; the steamer is large, centered in the right half of the frame, and partly cropped by the right edge and the bottom edge; the left 45 percent of the frame is completely empty background.
RULES: no text, letters, logos, signatures or watermarks anywhere; no other objects.
```

Simpan hasilnya di `_assets/kukus/acara/` dan kirim ke Claude. Pemotongan, pemudaran tepi ke warna kecap, dan konversi webp dikerjakan Claude, lalu ornamen SVG dihapus.

## Prompt 6 · Rasio 16:9 · Pola doodle dimsum untuk latar hero

Latar hero Beranda berwarna kecap #241310 dan terasa polos. Pola ini dipasang redup di belakang kukusan, dipudarkan di area judul supaya teks tetap terbaca. Dibuat sebagai satu gambar lebar (bukan ubin kecil), karena Flow sering gagal membuat ubin yang tersambung mulus.

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | hero/pola.webp | Latar hero Beranda, desktop dan HP | 2400 × 1350 |

**Yang perlu dicek:** semua ikon berwarna sama (cokelat redup), tidak ada warna lain; tidak ada tulisan atau logo; ikon tersebar merata sampai ke tepi tanpa area kosong besar; garis tidak terlalu tebal.

```text
Create 1 illustration.

SUBJECT: a hand-drawn doodle pattern about dim sum, filling the whole image evenly from edge to edge. Small icons scattered with generous, even spacing and gentle random rotation: open-top siomay with frilled edges, crescent hakau with pleats, round bakpao with twisted pleats, tofu skin rolls, a round bamboo steamer seen from above, a bamboo steamer seen from the side with its lid, a pair of chopsticks, a small sauce dish, a red chili drawn only as an outline, a small teacup, a takeaway food box, small wavy steam swirls and tiny dots and sparkles as fillers between the icons. About 40 to 60 icons in total, each roughly the same small size.

STYLE: simple single-weight line drawing with slightly uneven, friendly hand-drawn strokes, like a doodle in a notebook; no shading, no fills, no gradients, no shadows. All lines in one muted warm brown, exact color #5B4743. Flat solid deep dark brown background, exact color #241310, filling the whole image.
COMPOSITION RULES: landscape 16:9; the pattern density is the same everywhere, including all four edges and corners; no single icon is larger or more detailed than the others; no focal point.
RULES: only the single line color on the background, no other colors; no text, letters, numbers, logos, signatures or watermarks anywhere.
```

Simpan di `_assets/kukus/hero/` dan kirim ke Claude. Penyesuaian warna ke #241310, pemudaran di area judul, dan konversi webp dikerjakan Claude.

**Hasil Prompt 6:** gambar Flow berisi dua salinan identik berdampingan (periode 1360 px), jadi separuh kiri dilacak menjadi SVG dengan potrace (diperbesar 2x, ambang kecerahan 52) dan dipakai sebagai ubin yang diulang ke samping. File `public/images/hero/pola.svg`, 129 KB (sekitar 50 KB setelah gzip), warna garis #5B4743.
