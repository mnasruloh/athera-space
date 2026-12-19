# Implementation — Website Athera Space

Dokumen ini mencatat cara proyek diinisiasi, konfigurasi yang dipakai, struktur file, perilaku fitur, cara verifikasi, dan pekerjaan yang masih tertunda.

Status saat ini: **halaman publik `/` dan `/menu` sudah berjalan**, lolos typecheck, lint, dan production build. Pengiriman feedback ke admin belum tersambung karena web admin belum ada.

> `plan.md` adalah dokumen rencana awal. Detail konfigurasi aktual yang berlaku ada di dokumen ini.

## 1. Ringkasan

- **Brand:** Athera Space by TemanNongkrong.
- **Tagline:** "A warm space to gather, create and unwind".
- **Headline hero:** "Ruang hangat untuk berkumpul, berkarya, dan melepas penat."
- **Halaman:** landing one-page di `/`, halaman menu di `/menu`.
- **Bahasa konten:** Indonesia, dengan tagline brand tetap dalam Bahasa Inggris.
- **Stack:** Next.js 16.5.3 (App Router), React 19.3.1, TypeScript, Tailwind CSS 4.3.3 via `@tailwindcss/turbopack`.
- **Form:** React Hook Form + Zod.
- **Ikon:** `lucide-react`.
- **Data:** file TypeScript lokal di `data/`; belum ada database/CMS.
- **Deployment target:** Vercel.

## 2. Prasyarat

- Node.js 20.9+ (disarankan versi LTS; proyek ini diuji di **Node v24.21.0**).
- npm (diuji di **npm 11.19.0**).
- Tidak ada database atau environment variable wajib untuk menjalankan lokal.
- `NEXT_PUBLIC_SITE_URL` opsional; jika tidak diisi, dipakai fallback `https://athera-space.vercel.app`.

## 3. Inisiasi & Setup Proyek

### 3.1 Scaffold Next.js

Workspace sudah berisi `plan.md` dan aset gambar, sehingga `create-next-app` tidak dijalankan langsung di root. Scaffold dibuat di folder sementara, lalu file-nya disalin ke root proyek:

```bash
npx create-next-app@latest athera-space-scaffold \
  --ts \
  --tailwind \
  --eslint \
  --app \
  --import-alias "@/*" \
  --use-npm \
  --empty \
  --disable-git \
  --skip-install \
  --yes
```

Flag penting:

- `--ts` dan `--app`: TypeScript + App Router.
- `--empty`: tidak membuat halaman contoh yang terlalu banyak; `app/page.tsx` diganti manual.
- `--disable-git`: workspace belum otomatis menjadi repo Git.
- `--skip-install`: dependensi dipasang terpisah setelah file scaffold disalin.

File scaffold yang dipakai: `app/`, `.gitignore`, `eslint.config.mjs`, `next-env.d.ts`, `next.config.ts`, `package.json`, dan `tsconfig.json`. Tidak ada `postcss.config.mjs` yang dibuat.

### 3.2 Instalasi dependensi

```bash
npm install react-hook-form zod @hookform/resolvers lucide-react \
  --fetch-retries=5 \
  --fetch-retry-mintimeout=20000 \
  --fetch-retry-maxtimeout=120000 \
  --fetch-timeout=600000
```

Flag `--fetch-*` dipakai saat instalasi awal mengalami timeout jaringan. Jika koneksi stabil, `npm install` biasa juga cukup.

`package.json` kemudian disesuaikan:

- `name` menjadi `athera-space`.
- Script `typecheck` ditambahkan: `tsc --noEmit`.

Versi utama yang terpasang:

| Paket | Versi |
| --- | --- |
| `next` | `16.5.3` |
| `react`, `react-dom` | `19.3.1` |
| `typescript` | `^5` |
| `tailwindcss` | `4.3.3` |
| `@tailwindcss/turbopack` | `4.3.3` |
| `eslint` | `^10` |
| `eslint-config-next` | `16.5.3` |
| `react-hook-form` | `^7.93.0` |
| `zod` | `^4.6.7` |
| `@hookform/resolvers` | `^7.0.22` |
| `lucide-react` | `^1.94.0` |

### 3.3 Konfigurasi Next.js

`next.config.ts`:

```ts
const nextConfig: NextConfig = {
  allowedDevOrigins: ["10.*.*.*", "192.168.*.*", "*.local"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};
```

Catatan:

- Next.js versi ini memakai **Cache Components** dan **Partial Prefetching**.
- Karena `cacheComponents: true`, pembacaan waktu seperti `new Date()` saat prerender akan menggagalkan build. Ini sempat terjadi di footer dan diperbaiki dengan memisahkan tahun berjalan ke client component `components/layout/CurrentYear.tsx` (memakai `useSyncExternalStore`, fallback `2026` di server).
- `ReservationForm` juga tidak menghitung tanggal minimum saat prerender; atribut `min` pada input tanggal diisi di client lewat `useEffect`, sedangkan validasi tanggal tetap dilakukan Zod saat submit.
- Tailwind CSS v4 diproses lewat loader Turbopack di `next.config.ts`. **Tidak ada `postcss.config.mjs`** dan tidak ada `tailwind.config.js`; tema didefinisikan dengan `@theme inline` di `app/globals.css`. Ini berbeda dari catatan struktur di `plan.md` yang masih mencantumkan `postcss.config.mjs`.
- `allowedDevOrigins` mengizinkan origin jaringan lokal (`10.*.*.*`, `192.168.*.*`, `*.local`) mengakses dev server. Tanpa ini, saat situs dibuka dari HP lewat IP LAN, aset/endpoint dev Next.js diblokir 403, HMR gagal, dan halaman tampil tanpa hidrasi React sehingga menu, tab, serta validasi form tidak merespons.

### 3.4 Font dan tema

- Font dimuat dengan `next/font/google` di `app/layout.tsx`:
  - `Fredoka` → `--font-fredoka` untuk display/heading.
  - `Plus Jakarta Sans` → `--font-jakarta` untuk body/UI.
- Warna brand di `app/globals.css`:
  - `cream #f6eee3`, `cream-soft #fbf7f1`, `cream-deep #ecdfcf`
  - `espresso #2b160a`, `espresso-light #4a2c18`
  - `caramel #b9794a`, `caramel-dark #8d5932`
  - `maroon #6b2d2b`, `maroon-dark #52201f`
- Efek dekoratif ringan: paper grain, marquee, float, orbit, scroll reveal.
- `Reveal` adalah wrapper statis; konten tidak pernah disembunyikan dengan `opacity: 0`. Animasi slide-up ringan memakai CSS scroll-driven (`animation-timeline: view()` di dalam `@supports`) hanya sebagai progressive enhancement, sehingga konten tetap terlihat tanpa JavaScript, saat anchor jump, atau di browser yang tidak mendukung scroll timeline. `prefers-reduced-motion` menonaktifkan animasi dan smooth scroll.

## 4. Aset Gambar

Aset produksi dipindahkan dari folder sumber ke `public/images/`. Semua gambar menu dan ruangan dinormalisasi dengan Sharp (trim/crop/resize, konversi WebP) agar siap dipakai `next/image`.

### Brand

| File | Ukuran |
| --- | --- |
| `public/images/brand/logo.png` | 1400 × 465 px |

Logo PNG sudah memuat subteks "by TemanNongkrong". Logo gelap dipakai di hero; navbar dan footer memakai wordmark teks karena versi logo krem/putih belum tersedia.

### Menu

Semua berada di `public/images/menu/`, tinggi 700 px:

| File | Dimensi |
| --- | --- |
| `athera-platter.webp` | 874 × 700 |
| `fettuccine-alfredo.webp` | 956 × 700 |
| `french-fries.webp` | 1194 × 700 |
| `ice-taro-latte.webp` | 574 × 700 |
| `lychee-tea-boba.webp` | 599 × 700 |
| `nasi-goreng-katsu.webp` | 1173 × 700 |
| `rice-bowl-ayam-asam-manis.webp` | 702 × 700 |
| `rice-bowl-blackpaper.webp` | 704 × 700 |
| `rice-bowl-bulgogi.webp` | 704 × 700 |
| `rice-bowl-sambel-ayam-matah.webp` | 714 × 700 |
| `roti-bakar-coklat.webp` | 1109 × 700 |
| `spaghetti-bolognese.webp` | 938 × 700 |

### Ruangan

| File | Dimensi |
| --- | --- |
| `public/images/rooms/non-smoke-area.webp` | 765 × 1020 |
| `public/images/rooms/outdoor.webp` | 1600 × 600 |
| `public/images/rooms/side-area.webp` | 864 × 1152 |
| `public/images/rooms/smoke-area.webp` | 864 × 1152 |

Catatan:

- Folder sumber `Menu/`, `Room/`, dan `Logo.png` sudah dihapus setelah migrasi.
- `assets-source/concept.png`, `assets-source/reference.png`, `assets-source/ss1.png`, dan `assets-source/ss2.png` hanya referensi desain dan tidak ikut build.
- `SS1.png`/`SS2.png` tidak dipakai di halaman.

## 5. Struktur File & Tanggung Jawab

```text
Web-Cafe/
├─ app/
│  ├─ layout.tsx           # font, metadata, viewport, JSON-LD, skip link
│  ├─ page.tsx             # komposisi landing page "/"
│  ├─ globals.css          # Tailwind v4 theme + animasi + paper grain
│  ├─ not-found.tsx        # halaman 404
│  ├─ icon.svg             # favicon
│  ├─ robots.ts            # robots.txt
│  ├─ sitemap.ts           # sitemap.xml
│  └─ menu/page.tsx        # halaman "/menu" + metadata
├─ components/
│  ├─ layout/
│  │  ├─ Navbar.tsx        # navbar landing + mode minimal untuk /menu & 404
│  │  ├─ Footer.tsx        # footer lengkap
│  │  └─ CurrentYear.tsx   # tahun copyright, client-only
│  ├─ sections/            # Hero, BestSeller, About, Atmosphere, MenuTeaser,
│  │                       # Reviews, Reservation, Location, Feedback
│  ├─ menu/
│  │  ├─ MenuTabs.tsx      # tab Food/Drink, chip kategori, deep link hash
│  │  ├─ MenuCategory.tsx  # header kategori + pemisahan kartu/baris
│  │  └─ MenuItem.tsx      # kartu (berfoto) dan baris (tanpa foto)
│  ├─ forms/
│  │  ├─ ReservationForm.tsx
│  │  └─ FeedbackForm.tsx
│  └─ ui/
│     ├─ Button.tsx        # Button + buttonStyles
│     ├─ Badge.tsx
│     ├─ SectionHeading.tsx
│     ├─ Input.tsx         # Field, Input, Textarea, Select
│     └─ Reveal.tsx        # wrapper animasi reveal (server-compatible)
├─ data/
│  ├─ site.ts              # identitas, alamat, Maps, jam, kontak, sosmed, rating
│  ├─ menu.ts              # sumber tunggal menu, best seller, hero products
│  ├─ reviews.ts           # 3 ulasan Google Maps
│  └─ facilities.ts        # fasilitas + metadata foto ruangan
├─ lib/
│  ├─ format.ts            # cn, Rupiah, tanggal, getTodayInputValue
│  ├─ schemas.ts           # Zod schema reservasi & feedback
│  └─ whatsapp.ts          # format pesan reservasi + URL wa.me
├─ types/index.ts
├─ public/images/
├─ assets-source/
├─ plan.md
└─ implementation.md
```

## 6. Perilaku Fitur

### 6.1 Landing page (`/`)

Urutan section:

1. Navbar sticky — link Beranda, Menu, Suasana, Tentang, Lokasi; CTA "Reservasi Tempat".
2. `#beranda` — Hero: logo PNG, headline, tagline, CTA "Lihat Menu" dan "Reservasi Tempat", 3 produk cutout (Ice Taro Latte, Lychee Tea Boba, Athera Platter).
3. `#best-seller` — 6 item bertanda best seller yang memiliki foto: Lychee Tea Boba, Ricebowl Chicken Sambal Matah, Ricebowl Beef Blackpepper, Fettuccine Alfredo, Roti Bakar Cokelat, dan Athera Platter.
4. `#tentang` — cerita brand, kolase 2 foto ruang, 7 fasilitas, CTA ke suasana/menu.
5. `#suasana` — panel gelap berisi 3 kartu foto vertikal (Non-Smoke, Side, Smoke) dan banner lebar Outdoor.
6. `#menu-teaser` — kartu Food dan Drink dengan ringkasan kategori dan CTA ke `/menu#food` atau `/menu#drink`.
7. `#ulasan` — 3 kutipan ulasan Google Maps + tombol "Tulis ulasan".
8. `#reservasi` — penjelasan alur 3 langkah, info jam, disclaimer, tombol chat admin, dan form reservasi.
9. `#lokasi` — embed Google Maps, alamat lengkap, jam buka, kontak/sosmed, tombol "Petunjuk Arah".
10. `#feedback` — form feedback (validasi saja) dan tombol menuju Google Maps.
11. Footer — wordmark, tagline, navigasi, alamat/jam, kontak/sosmed, copyright.

### 6.2 Halaman menu (`/menu`)

- Navbar mode minimal: wordmark, link "Beranda", dan CTA "Reservasi".
- Root layout memakai `data-scroll-behavior="smooth"` agar Next.js menonaktifkan smooth scroll saat pindah route. Tanpa atribut ini, klik "Lihat Menu" dari landing bisa mendarat di footer dan membuat tab menu tampak tidak berfungsi di mobile.
- Hero halaman: judul, deskripsi, CTA ke `#food`/`#drink`, kolase 3 produk, catatan harga dapat berubah.
- `MenuTabs` (client component):
  - Tab **Food | Drink** memakai `aria-pressed`; kategori aktif ditampilkan di chip yang bisa di-scroll horizontal.
  - Hash deep link didukung: `#food`, `#drink`, dan id subkategori (misalnya `/menu#coffee`). Saat halaman dibuka dengan hash, komponen memilih grup yang tepat lalu scroll ke target.
  - Klik tab mengganti grup, memperbarui hash dengan `history.replaceState`, dan scroll ke awal grup.
  - Kedua grup tetap dirender di HTML (grup tidak aktif memakai atribut `hidden`) supaya seluruh menu ada di HTML untuk SEO; gambar grup tersembunyi tetap memakai `next/image` lazy loading.
- Kategori Food: `main-course`, `toast`, `roti-bakar`, `indomie`, `snack`, `add-on` (ditampilkan sebagai "Tambahan" di akhir).
- Kategori Drink: `hot-drink`, `coffee`, `non-coffee`, `tea`, `mojitos`.
- Item dengan foto tampil sebagai kartu horizontal (gambar cutout + nama + deskripsi + harga); item tanpa foto tampil sebagai baris tipografis dua kolom di desktop.
- Harga memakai format `Rp28.000`. Varian ukuran ditampilkan sebagai dua baris berlabel `M` dan `L` untuk Coffee, Non Coffee, dan Tea.
- Catatan harga aktif di grup Drink: "Coffee, Non Coffee, dan Tea tersedia dalam ukuran M / L."
- Setelah daftar menu ada CTA gelap untuk reservasi dan melihat lokasi.

### 6.3 Reservasi via WhatsApp

File: `components/forms/ReservationForm.tsx`, validasi di `lib/schemas.ts`, format pesan di `lib/whatsapp.ts`.

Field dan aturan:

| Field | Aturan |
| --- | --- |
| Nama | 2–80 karakter |
| Nomor WhatsApp | format Indonesia `08...`, `628...`, atau `+628...`; spasi/tanda hubung diabaikan |
| Tanggal | wajib, tanggal valid, tidak boleh sebelum hari ini |
| Jam | wajib, antara `10:00` dan `21:30` |
| Jumlah orang | bilangan bulat minimal 1 |
| Catatan | opsional, maksimal 300 karakter |

Perilaku:

- Submit yang valid membuka `https://wa.me/628164222292?text=...` di tab baru dengan pesan yang sudah terformat (nama, nomor, tanggal panjang, jam WIB, jumlah orang, catatan).
- Tidak ada penyimpanan data reservasi di website.
- Jika tab WhatsApp tidak terbuka otomatis, muncul tautan cadangan di bawah tombol.
- Halaman menampilkan disclaimer bahwa reservasi belum terkonfirmasi sebelum admin membalas via WhatsApp, serta info bahwa belum ada aturan khusus reservasi.
- Input tanggal memakai `min` yang di-set di client agar tidak bermasalah dengan prerender Cache Components; validasi tetap berjalan di Zod ketika submit.

### 6.4 Rating Google Maps manual

Di `data/site.ts`:

```ts
googleRating: null as number | null,
googleReviewCount: null as number | null,
googleRatingUpdatedAt: null as string | null,
```

- Tanpa Google Places API berbayar.
- Selama kedua angka masih `null`, section Reviews tidak menampilkan angka rating; yang tampil adalah label "Ulasan asli dari Google Maps" dan tombol menulis ulasan.
- Setelah angka diisi (misalnya `4.8`, `124`, `"Desember 2026"`), komponen otomatis menampilkan rating, jumlah ulasan, dan label pembaruan.
- Link Google Maps saat ini memakai URL pencarian alamat. Jika sudah ada URL listing resmi/place ID, ganti `maps.searchUrl` (dipakai juga untuk tombol review) serta `maps.directionsUrl` dan `maps.embedUrl` bila perlu.

### 6.5 Feedback

File: `components/forms/FeedbackForm.tsx`, skema `feedbackSchema` di `lib/schemas.ts`.

Field: Nama (2–80), Kontak (opsional, maks. 120), Rating 1–5 (radio bintang), Pesan (10–1.000 karakter).

Status saat ini sengaja **belum mengirim ke mana pun**:

- Form tetap memvalidasi semua field dengan React Hook Form + Zod.
- Badge dan info box menjelaskan bahwa form belum terhubung ke admin.
- Jika isian valid dan user menekan "Kirim Feedback", muncul pesan bahwa isian valid tetapi **belum terkirim**, disertai arahan untuk menulis ulasan di Google Maps.
- Tidak ada pengiriman lewat WhatsApp dan tidak ada fake success.
- Tombol "Tulis Ulasan di Google Maps" tersedia di section Feedback dan Reviews.

Langkah integrasi nanti:

1. Siapkan endpoint/web admin terpisah untuk menerima feedback.
2. Ganti `onSubmit` di `FeedbackForm` menjadi request ke endpoint tersebut, tambahkan state loading/error/sukses yang nyata.
3. Hapus badge "Belum terhubung ke admin", info box peringatan, dan pesan placeholder.
4. Pertimbangkan proteksi spam/rate limit di sisi server.

### 6.6 SEO & metadata

- Metadata root di `app/layout.tsx`: title template `%s | Athera Space`, description, keywords, Open Graph, Twitter, robots, `metadataBase` dari `siteConfig.siteUrl`.
- Halaman `/menu` punya metadata sendiri (title, description, canonical `/menu`, Open Graph).
- JSON-LD `CafeOrCoffeeShop` ditanam di root layout: alamat, telepon, jam buka, sosial media, `hasMap`.
- `app/sitemap.ts` menghasilkan `/` dan `/menu`.
- `app/robots.ts` mengizinkan semua crawler dan menunjuk ke sitemap.
- `app/icon.svg` menjadi favicon.

## 7. Menjalankan & Verifikasi

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Perintah verifikasi:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

Hasil verifikasi terakhir:

- `npm run typecheck` — lolos.
- `npm run lint` — lolos tanpa error/warning.
- `npm run build` — berhasil, seluruh route statis:
  - `/`
  - `/_not-found`
  - `/icon.svg`
  - `/menu`
  - `/robots.txt`
  - `/sitemap.xml`
- Smoke test production server lokal:
  - `GET /` → 200, memuat headline hero dan section feedback.
  - `GET /menu` → 200, memuat konten Food dan Drink di HTML.
  - `GET /halaman-tidak-ada` → 404.
  - `GET /robots.txt` dan `GET /sitemap.xml` → 200.

## 8. Deployment

1. Push proyek ke repository Git.
2. Import ke Vercel; framework terdeteksi Next.js.
3. Set environment variable `NEXT_PUBLIC_SITE_URL` ke domain final, misalnya `https://athera-space.vercel.app` atau domain kustom.
4. Deploy. `robots.txt` dan `sitemap.xml` otomatis memakai `NEXT_PUBLIC_SITE_URL`.
5. Setelah URL final tersedia, buat QR menu yang mengarah ke `<domain>/menu` (belum dibuat di repo ini).

Selama domain final belum ditentukan, nilai fallback ada di `data/site.ts`:

```ts
siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://athera-space.vercel.app",
```

## 9. Belum Dikerjakan / Catatan Lanjutan

- **Pengiriman feedback ke admin** belum ada; perlu web admin/endpoint terpisah dan update `FeedbackForm`.
- **Angka rating Google Maps** masih `null`; isi manual di `data/site.ts` setelah dicek langsung.
- **Link Google Maps resmi** (listing/place ID) belum tersedia; saat ini memakai URL pencarian alamat.
- **QR menu** dibuat setelah domain final tersedia.
- **Web admin** (manajemen konten, foto, tulisan, feedback) direncanakan sebagai proyek terpisah.
- **Konfirmasi copy menu:** ejaan yang dinormalisasi di `data/menu.ts` sebisa mungkin mengikuti maksud daftar asli, antara lain Blackpepper, Spaghetti, Cokelat, Mini Puff, Kopi, Double Shaken, Butterscotch, dan Saus. Sebaiknya dikonfirmasi ke pihak Athera sebelum dicetak di QR/menu fisik.
- **Foto minuman** masih terbatas pada Ice Taro Latte dan Lychee Tea Boba; foto signature tambahan akan memperkuat halaman menu.
- **Logo versi krem/putih** belum ada; navbar dan footer memakai wordmark teks.
- **Promo dan FAQ** sengaja tidak ditampilkan sampai ada konten/konfirmasi.
- **Visual QA** di perangkat nyata tetap disarankan sebelum go-live (terutama sticky tab menu di berbagai ukuran layar dan perilaku popup WhatsApp).
