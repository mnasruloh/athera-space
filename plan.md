# Plan — Website Company Profile Athera Space

Dokumen ini membahas **isi, tampilan, tech stack, dan struktur folder** website. Detail implementasi akan mengikuti plan ini setelah final.

## 1. Identitas Brand

- **Nama brand:** Athera Space.
- **Credit:** by TemanNongkrong, ditulis tanpa spasi mengikuti logo.
- **Tagline:** "A warm space to gather, create and unwind".
- **Headline hero:** "Ruang hangat untuk berkumpul, berkarya, dan melepas penat."
- **Bahasa:** Bahasa Indonesia untuk konten utama; tagline tetap dalam Bahasa Inggris sebagai brand statement.
- **Tone:** hangat, santai, akrab, dan tetap rapi.

## 2. Ringkasan & Tujuan

Website ini adalah company profile untuk **Athera Space by TemanNongkrong** yang bertujuan:

- Meningkatkan visibilitas cafe, terutama saat orang mencari tempat nongkrong di sekitar lokasi.
- Membuat pengunjung cepat paham suasana, menu, dan cara datang.
- Mengarahkan pengunjung ke tiga aksi utama:
  1. Melihat menu lengkap.
  2. Melakukan reservasi via WhatsApp.
  3. Membuka lokasi atau memberi rating di Google Maps.

Positioning yang diangkat: **ruang hangat untuk berkumpul, berkarya, dan melepas penat** — bukan sekadar tempat makan.

## 3. Keputusan yang Sudah Disepakati

- **Format halaman:** landing one-page di `/` dan halaman menu terpisah di `/menu`.
- **Font:** `Fredoka` untuk display/heading dan `Plus Jakarta Sans` untuk body/UI.
- **Palet:** beige, caramel, dark brown, dan maroon.
- **Promo:** belum ada promo aktif, sehingga section promo tidak ditampilkan pada versi pertama.
- **Feedback:** berupa form di halaman yang ditujukan ke admin, ditambah tombol ke Google Maps untuk memberi rating. Tidak ada pengiriman feedback via WhatsApp.
- **Google Maps:** rating dan jumlah ulasan diisi manual, tanpa Google Places API berbayar. Tombol review tetap mengarah ke Google Maps.
- **Testimoni:** menampilkan 3 ulasan yang sudah diberikan, dengan opsi menambah hingga 5 ulasan.
- **FAQ:** ditunda sampai ada konfirmasi dari pihak Athera.
- **Reservasi:** aturan khusus belum ditetapkan; form dibuat sederhana dan admin mengonfirmasi via WhatsApp.
- **Web admin:** direncanakan sebagai website terpisah untuk manajemen konten, foto, tulisan, dan feedback pada fase berikutnya.
- **QR menu:** QR di meja mengarah langsung ke `/menu`, bukan ke landing page.

## 4. Tech Stack

- **Framework:** Next.js dengan App Router.
- **Bahasa:** TypeScript.
- **Styling:** Tailwind CSS + CSS variables untuk palet brand.
- **Font:** `next/font` untuk Fredoka dan Plus Jakarta Sans.
- **Gambar:** `next/image`.
- **Form:** React Hook Form + Zod untuk validasi reservasi dan feedback.
- **Ikon:** `lucide-react` atau SVG inline.
- **Animasi:** CSS transition/scroll reveal ringan; tanpa library animasi berat.
- **Data:** file TypeScript lokal di `data/`, belum memakai database/CMS.
- **Rating Google Maps:** manual, disimpan di data lokal dan diperbarui berkala.
- **Feedback:** form dan validasi dibuat di web publik; pengiriman ke admin diaktifkan saat web admin tersedia.
- **Deployment:** Vercel free tier.

Next.js dipilih karena nanti web publik dan web admin bisa memakai pola yang sama, sementara halaman publik tetap ringan dan mudah di-SEO.

## 5. Struktur Folder

```text
Web-Cafe/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ globals.css
│  ├─ not-found.tsx
│  └─ menu/
│     └─ page.tsx
├─ components/
│  ├─ layout/
│  │  ├─ Navbar.tsx
│  │  └─ Footer.tsx
│  ├─ sections/
│  │  ├─ Hero.tsx
│  │  ├─ BestSeller.tsx
│  │  ├─ About.tsx
│  │  ├─ Atmosphere.tsx
│  │  ├─ MenuTeaser.tsx
│  │  ├─ Reviews.tsx
│  │  ├─ Reservation.tsx
│  │  ├─ Location.tsx
│  │  └─ Feedback.tsx
│  ├─ menu/
│  │  ├─ MenuTabs.tsx
│  │  ├─ MenuCategory.tsx
│  │  └─ MenuItem.tsx
│  ├─ forms/
│  │  ├─ ReservationForm.tsx
│  │  └─ FeedbackForm.tsx
│  └─ ui/
│     ├─ Button.tsx
│     ├─ Badge.tsx
│     ├─ SectionHeading.tsx
│     └─ Input.tsx
├─ data/
│  ├─ site.ts
│  ├─ menu.ts
│  ├─ reviews.ts
│  └─ facilities.ts
├─ lib/
│  ├─ whatsapp.ts
│  ├─ format.ts
│  └─ schemas.ts
├─ types/
│  └─ index.ts
├─ public/
│  └─ images/
│     ├─ brand/
│     │  ├─ logo.png
│     │  └─ logo-light.png
│     ├─ menu/
│     └─ rooms/
├─ assets-source/
│  ├─ concept.png
│  └─ reference.png
├─ plan.md
├─ package.json
├─ tsconfig.json
├─ next.config.ts
└─ postcss.config.mjs
```

Catatan struktur:

- Aset produksi dipindah dari `Menu/` dan `Room/` ke `public/images/menu` dan `public/images/rooms`.
- Logo dipindah ke `public/images/brand`.
- `Concept.png` dan `Reference.png` disimpan di `assets-source/` sebagai referensi desain dan tidak ikut build.
- `SS1.png` dan `SS2.png` tidak dipakai.
- `data/site.ts` menyimpan kontak, alamat, jam buka, link Maps, rating manual, dan sosial media.
- `data/menu.ts` menjadi sumber tunggal untuk halaman menu dan best seller.
- `lib/whatsapp.ts` menyusun pesan reservasi sebelum membuka `wa.me`.
- `components/forms` berisi client component; section statis tetap server component.
- Web admin tidak dimasukkan ke struktur ini dan akan dibahas sebagai proyek terpisah pada fase berikutnya.

## 6. Arah Visual

### Palet warna

| Warna | Hex | Peran | Porsi |
| --- | --- | --- | --- |
| Beige | `#F6EEE3` | Background utama, kartu terang | ±60% |
| Dark brown | `#2B160A` | Teks, footer, section gelap | ±25% |
| Caramel | `#B9794A` | Aksen, ilustrasi, hover, detail dekoratif | ±10% |
| Maroon | `#6B2D2B` | CTA utama, badge best seller, highlight | ±5% |

Logo yang tersedia berwarna cokelat sangat gelap, sehingga cocok di atas beige. Untuk section gelap dibutuhkan versi logo krem/putih, atau footer dibuat terang.

### Tipografi

- **Display/heading:** `Fredoka` — rounded dan paling dekat dengan karakter logo.
- **Body/UI:** `Plus Jakarta Sans` — bersih dan mudah dibaca.
- Hanya dua font family. Variasi dibentuk lewat ukuran, weight, dan spacing.

### Bahasa rupa

- Sudut rounded 20–28px, tombol berbentuk pill.
- Arch image mask untuk foto ruang dan kartu produk.
- Subtle paper grain di background krem.
- Line icon tipis dan badge bintang kecil untuk item unggulan.
- Bidang lengkung/bulat halus sebagai transisi antar-section, bukan wave divider seperti di referensi.
- Referensi diambil polanya: hero dengan wordmark besar dan produk, kolase foto, banner lebar, section bergantian, serta CTA yang jelas. Warna mint dan nuansa bubble tea dari referensi tidak dipakai.

### Perlakuan foto

- Foto menu cutout ditempatkan di atas blob atau plinth krem-caramel.
- Foto ruang vertikal ditampilkan sebagai kartu 4:5.
- `Outdoor.png` yang berformat lebar dipakai sebagai banner, bukan kartu galeri vertikal.
- Fokus visual memakai aset yang tersedia; tidak menggunakan stok foto generik.

### Catatan logo

Logo PNG yang ada memuat subteks "by TemanNongkrong" dan akan terlalu kecil untuk dibaca di navbar. Opsi yang dipakai:

- Navbar memakai wordmark `athera` yang disusun dengan `Fredoka`.
- Hero dan footer memakai logo lengkap.
- Versi logo krem/putih akan ditambahkan untuk kebutuhan di atas background gelap.

## 7. Informasi Operasional

### Lokasi

Jl. Prof. Dr. Suharso No. 5, Arcawinangun, Kec. Purwokerto Timur, Kabupaten Banyumas, Jawa Tengah 53113.

Link Google Maps yang dipakai sementara:

`https://www.google.com/maps/search/?api=1&query=Athera%20Space%2C%20Jl.%20Prof.%20Dr.%20Suharso%20No.%205%2C%20Arcawinangun%2C%20Purwokerto%20Timur%2C%20Banyumas`

Link ini dipakai untuk tombol lokasi, petunjuk arah, dan tombol review. Jika pihak Athera punya link listing/place ID resmi, link tersebut yang dipakai agar tombol review langsung masuk ke halaman ulasan.

### Jam buka

Setiap hari, Senin–Minggu: **10.00–22.00 WIB**.

### Kontak & sosial media

- **WhatsApp reservasi:** 08164222292 (`wa.me/628164222292`).
- **Instagram:** [@atheraspace](https://instagram.com/atheraspace).
- **TikTok:** [@athera.space](https://tiktok.com/@athera.space).

### Fasilitas

Berdasarkan foto ruang dan ulasan pengunjung:

- Indoor ber-AC.
- Area non-smoking.
- Area smoking.
- Area outdoor.
- WiFi.
- Colokan listrik.
- Parkir luas.

## 8. Struktur & Konten Landing Page (`/`)

### Navbar

- Wordmark `athera`.
- Link: Beranda, Menu, Suasana, Tentang, Lokasi.
- CTA utama: **Reservasi**.
- Mobile: hamburger menu.

### 1. Hero

- Logo/wordmark besar sebagai identitas utama.
- Eyebrow: `Athera Space · by TemanNongkrong`.
- Headline: **"Ruang hangat untuk berkumpul, berkarya, dan melepas penat."**
- Subheadline/tagline: **"A warm space to gather, create and unwind."**
- CTA: **Lihat Menu** dan **Reservasi Tempat**.
- Tiga produk cutout sebagai focal point: Ice Taro Latte, Lychee Tea Boba, dan Athera Platter.

### 2. Best Seller

Menampilkan 6 item bertanda bintang di daftar menu yang sudah memiliki foto:

- Lychee Tea Boba
- Ricebowl Chicken Sambal Matah
- Ricebowl Beef Blackpaper
- Fettuccine Alfredo
- Roti Bakar Coklat
- Athera Platter

Setiap kartu berisi foto cutout, nama, deskripsi singkat dari daftar menu, harga dalam format `Rp28.000`, dan badge best seller. Diakhiri CTA menuju `/menu`.

### 3. Tentang Athera

- Dua foto ruang sebagai kolase: Non-Smoke Area dan Side.
- Cerita singkat tentang Athera Space.
- Chip fasilitas.
- Tautan ke bagian Suasana atau halaman menu.

Draft cerita:

> Athera Space adalah ruang hangat di Purwokerto untuk berkumpul, berkarya, dan melepas penat. Dengan area indoor ber-AC, area smoking dan non-smoking, serta area outdoor, Athera hadir sebagai tempat yang nyaman untuk ngopi, nugas, atau menghabiskan waktu tanpa terburu-buru.

### 4. Suasana

Galeri empat ruang:

- Non-Smoke Area
- Smoke Area
- Side
- Outdoor

Tiga foto vertikal ditampilkan sebagai kartu, sedangkan Outdoor tampil sebagai banner lebar dengan overlay teks singkat.

### 5. Menu Teaser

- Dua kartu kategori: **Food** dan **Drink**.
- Ringkasan kategori di dalamnya.
- CTA menuju halaman `/menu`.
- Tidak ada section promo pada versi pertama.

### 6. Kata Mereka

- Ringkasan rating dan jumlah ulasan diisi manual dari Google Maps, bukan hardcode permanen dan tanpa API berbayar.
- Angka rating disimpan di `data/site.ts` agar mudah diperbarui. Jika angka belum dicek, sembunyikan angka dan tampilkan tombol review saja.
- Tiga kartu ulasan:

  **Savana Najmi**

  > Cocok buat nugas bagi aku mahasiswa, harga seperti cafe pada umumnya gais, deket area kampus Unsoed & UMP. Nyaman, outdoor & indoor juga ada, parkiran luas. Pelayanan ramah, WiFi lancar, colokan ada juga. Harga ada yang di bawah 20 ribu, tapi rata-rata sampai 20 ribuan.

  **Apipah Nur Azizah**

  > Jujur ini cocok banget buat mahasiswa yang mau nugas atau belajar seperti aku karena tempatnya tenang dan adem, jadi bikin fokus. Selain indoor yang ada AC, ada outdoor yang gak kalah bagus juga. Makanan dan minuman juga ramah di kantong mahasiswa, worth it.

  **Ide Bagus**

  > Tempatnya nyaman, ambience-nya dapet, kopinya nikmat. Perpaduan yang pas buat siapa saja yang ingin menikmati waktu tanpa harus terburu-buru. Cocok untuk nongkrong, ngobrol serius, sampai mencari inspirasi. Definitely a place worth coming back to!

- Kutipan boleh dipotong untuk kebutuhan kartu tanpa mengubah makna.
- Opsional: tampilkan label kecil "Diperbarui [bulan/tahun]" agar pengunjung tahu rating diisi manual.

### 7. Reservasi

Layout split:

- Kiri: penjelasan alur 3 langkah — isi form, kirim ke WhatsApp admin, tunggu konfirmasi.
- Kanan: form reservasi.

Field form:

- Nama
- Nomor WhatsApp
- Tanggal
- Jam
- Jumlah orang
- Catatan

Perilaku:

- Submit membuka WhatsApp admin dengan pesan yang sudah terformat.
- Tidak ada penyimpanan data reservasi di website.
- Disclaimer: "Reservasi belum terkonfirmasi sebelum admin membalas via WhatsApp."
- Pilihan jam mengikuti jam buka cafe, 10.00–22.00 WIB.
- Belum ada aturan minimal H-, batas jumlah orang, atau request area. Form tidak menampilkan syarat tambahan sampai aturan tersebut ditetapkan.

### 8. Lokasi & Jam Buka

- Embed Google Maps.
- Alamat lengkap.
- Jam buka setiap hari, 10.00–22.00 WIB.
- Tombol **Petunjuk Arah**.
- Kontak WhatsApp, Instagram, dan TikTok.
- Tanpa FAQ pada versi pertama.

### 9. Feedback

- Form feedback di halaman untuk dikirim ke admin, tanpa WhatsApp.
- Field yang direncanakan: Nama, Kontak (opsional), Rating 1–5, dan Pesan.
- Tombol terpisah: **Beri Rating di Google Maps** yang mengarah ke listing Google Maps agar pengunjung bisa menulis review langsung di sana.
- Form feedback dibuat dengan UI dan validasi terlebih dahulu; pengiriman ke admin diaktifkan saat web admin fase berikutnya siap.
- Mekanisme pengiriman final ditentukan pada tahap implementasi feedback/admin.

### 10. Footer

- Logo/wordmark.
- Tagline.
- Navigasi.
- Kontak dan sosial media.
- Jam buka.
- Copyright dan credit "by TemanNongkrong".

## 9. Halaman Menu (`/menu`)

- Header minimal dengan wordmark dan tautan kembali ke beranda.
- Judul "Menu Athera" dan deskripsi singkat.
- Tab sticky **Food | Drink**, dilanjutkan anchor subkategori sesuai Concept:
  - **Food:** Main Course, Toast, Roti Bakar, Indomie, Snack.
  - **Drink:** Hot Drink, Coffee, Non Coffee, Tea, Mojitos.
- Item yang memiliki foto tampil sebagai kartu; item tanpa foto memakai baris tipografis ala menu board. Pendekatan ini dipilih karena foto minuman baru tersedia dua, sehingga halaman tidak terlihat kekurangan foto.
- **Add On** dari daftar food ditempatkan sebagai blok "Tambahan" di bagian bawah.
- Harga mengikuti `List Food` dan `List Drink`, ditulis dalam format `Rp28.000`, dengan catatan harga dapat berubah.
- Varian ukuran M/L ditampilkan jelas untuk Coffee, Non Coffee, dan Tea.
- Tidak ada section promo sampai promo aktif tersedia.
- CTA reservasi tetap tersedia di halaman menu.

## 10. QR Menu

- QR dibuat setelah URL final `/menu` tersedia.
- QR tidak di-hardcode sebelum domain final ditentukan.
- Disiapkan versi siap cetak untuk kebutuhan di meja.

## 11. Aset & Catatan Konten

- **Logo:** versi krem/putih akan ditambahkan untuk navbar dan background gelap.
- **Foto minuman:** saat ini hanya tersedia Ice Taro Latte dan Lychee Tea Boba. Tambahan 2–3 foto minuman signature akan memperkuat halaman menu dan best seller bila tersedia.
- **Harga:** mengikuti `List Food` dan `List Drink`.
- **Copy cleanup:** ejaan yang kemungkinan typo di daftar menu akan dikonfirmasi sebelum copy final, seperti "Blackpaper", "Spaggetti", "Butterscoch", "Double Sahken", dan "Mini Pou".
- **Google Maps:** link sementara memakai pencarian alamat. Link listing resmi/place ID lebih diutamakan agar tombol review langsung tepat sasaran.
- **Rating Google Maps:** manual, tanpa API; angka dan jumlah ulasan diperbarui berkala di `data/site.ts`.
- **FAQ:** belum dimasukkan sampai ada konfirmasi dari pihak Athera.

## 12. Di Luar Scope Versi Pertama

- Online order dan pembayaran.
- Booking real-time dengan ketersediaan meja.
- Web admin terpisah untuk manajemen konten, foto, tulisan, dan feedback.
- Integrasi Google Places API/rating otomatis.
- Multi-bahasa.
- Blog.
- Section promo.
- FAQ.
- Custom domain; domain dan deployment dibahas pada tahap teknis.

## 13. Tahap Berikutnya

Setelah plan ini final:

1. Scaffold Next.js + TypeScript + Tailwind.
2. Pindahkan aset ke struktur `public/images`.
3. Bangun komponen UI dasar dan data menu.
4. Implementasi landing page dan halaman menu.
5. Isi rating Google Maps secara manual dan siapkan alur feedback.
6. Uji tampilan mobile/desktop, aksesibilitas, dan performa.
7. Deploy, finalisasi URL, lalu buat QR menu.
