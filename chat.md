# Chat Log — Website Athera Space

Dokumen ini merangkum seluruh pengerjaan website **Athera Space** di workspace `C:\Users\Muhamad Nasrulloh\Downloads\Web-Cafe`: semua prompt yang ditulis user secara verbatim dan eksekusi assistant di setiap tahap. Disusun dari riwayat sesi OpenCode lokal proyek ini.

- **Periode:** 18–19 Desember 2026.
- **Sesi:** satu sesi utama untuk proyek Web-Cafe.
- **Prompt user:** 11 prompt.
- **Lanjutan otomatis:** 3 pesan `Continue if you have next steps...` setelah compaction.
- **Compaction otomatis:** 3 kali (ringkasan konteks internal, bukan prompt user).
- **Status akhir:** `/` dan `/menu` selesai, lolos `typecheck`, `lint`, dan `build`; integrasi feedback ke admin, rating/link Google Maps resmi, domain final, dan QR menu masih tahap berikutnya.

---

## 01 — Brainstorming konsep dan rencana `plan.md`

**Prompt user (verbatim):**

```text
Gue mau bikinkan website cafe buat Athera Space, mirip kayak Company Profile buat ningkatin visibilitas aja. Jadi kita brainstorming konsep dulu biar eksekusinya lebih matang. Jujur gue awalnya mau sesuain fontnya sama logo, check "Logo" sama nanya pihak sana buat warnanya mau apa (mereka bilang antara beige, caramel, dark brown, sama maroon). Di pikiran gue font pake 2 jenis aja, warna mungkin 3-4 boleh deh ngikut request. Buat desain isi halaman apa aja gue udah bikin kerangka, check "Concept". Kalo desain UInya gue baru nyari satu referensi sih "Reference". Abaikan file "SS" karena ga kita pake. Coba buatin gue plan.md dulu sebelum eksekusi codenya. Intinya kita bahas isinya dan tampilan dulu, struktur folder dan tech stack nanti abis ini.
```

**Eksekusi assistant:**

- Membaca aset visual: `Logo.png`, `Concept.png`, `Reference.png`, daftar menu Food/Drink, foto menu contoh, dan foto ruangan.
- Mengabaikan `SS1.png` dan `SS2.png` sesuai instruksi.
- Menghitung/mencontoh warna logo; ditemukan dominan dark brown sangat gelap, lalu diusulkan palet beige, dark brown, caramel, maroon.
- Karena sesi masih **Plan Mode** (read-only), `plan.md` belum ditulis. Assistant memberikan draft rencana lengkap di chat:
  - Rekomendasi format **landing one-page `/` + halaman `/menu` terpisah**.
  - Palet 60% beige, 25% dark brown, 10% caramel, 5% maroon.
  - Font Fredoka untuk display dan Plus Jakarta Sans untuk body.
  - Urutan section landing: Hero, Best Seller, Tentang, Suasana, Menu teaser, Reservasi, Lokasi & Jam, Feedback, Footer.
  - Konsep `/menu` dengan tab sticky Food/Drink, kartu berfoto untuk item yang punya foto, baris tipografis untuk yang belum.
  - Alur form reservasi WhatsApp, feedback, QR menu, aset yang kurang, dan hal di luar scope v1.
- Mengajukan 5 pertanyaan keputusan: format halaman, font, mekanisme feedback, promo, dan data wajib.

---

## 02 — Menyetujui konsep dan menulis `plan.md`

**Prompt user (verbatim):**

```text
Oke. Gue setuju landing one-page + /menu terpisah, font Fredoka + Plus Jakarta Sans aja. Feedback itu lebih ke form sih, gmaps cuman button aja ntar ngarah ke lokasi di gmaps biar bisa review langsung disana, gada WA. Soal promo baru konsep, gada dulu gapapa. Tulis semua diatas kecuali "data wajib apa nih, gue make sure lu dulu". Jawab disini di akhir setelah lu nulis aja.
```

**Eksekusi assistant:**

- Menulis `plan.md` berdasarkan draft yang disetujui.
- Menyesuaikan keputusan:
  - Format tetap landing one-page + `/menu`.
  - Font Fredoka + Plus Jakarta Sans.
  - Feedback berupa form ke admin ditambah tombol ke Google Maps, tanpa WhatsApp.
  - Promo belum ditampilkan.
  - Bagian daftar “data wajib” tidak dimasukkan ke `plan.md`; assistant menanyakannya langsung di chat.
- Meminta data brand, lokasi, jam buka, kontak, cerita singkat, fasilitas, aturan reservasi, tujuan form feedback, validasi harga, aset tambahan, dan pilihan headline.

---

## 03 — Mengisi data brand, operasional, fasilitas, dan review

**Prompt user (verbatim):**

```text
Penulisan brand Athera Space ya, TemanNongkrong tanpa spasi (ngikut Logo), tagline "A warm space to gather, create and unwind". Alamat lengkap: Jl. Prof. Dr. Suharso No. 5, Arcawinangun, Kec. Purwokerto Timur, Kabupaten Banyumas, Jawa Tengah 53113, link Gmaps cari aja deh. Jam buka setiap hari Senin-Minggu 10.00 - 22.00 WIB. Contact WA 08164222292, Ig @atheraspace, Tiktok @athera.space. Fasilitas bisa di check folder "Room". Aturan reservasi sih belum ada. Tujuan form feedback rencana gue bikin 2 web, satunya khusus Admin buat manajemen gtu termasuk konten foto dan tulisan (next aja). Ya soal harga ikuti di List menu.

Aset 
Logo putih nanti gue tambah. Klo bisa rating ini sih ngikut otomatis update dari Google Mapsnya, klo eksplisit di code (5.0/120 ulasan) kan bisa aja ga keupdate pas ratingnya tiba-tiba berubah, klo ulasan boleh nih kita eksplisit (gue ambil 3-5) :

Savana Najmi
Cocok buat nugas bagi aku mahasiswa, harga seperti cafe pada umumnya gais, deket area kampus unsoed & ump. Nyaman, outdoor & indoor jugaa, parkiran luas. Pelayanan ramah, wifi lancar, colokan ada jugaa, 10/10 karena saya ulas di google dapet es krim gratis hihi lovvv harga ada yang dibawah 20k but rata² up to 20k

Apipah Nur Azizah
Jujur ini cocok banget buat mahasiswa yg mau nugas atau belajar kaya aku karena tempatnya itu tenang adem jadi bikin fokus buat belajar. Selain indoor yg ada ac, ada outdoor yg gak kalah bagus juga. Makanan dan minuman juga ramah bgt di kantong mahasiswa, worth it😍😍

Ide Bagus
Tempatnya nyaman, ambience-nya dapet, kopinya nikmat. Perpaduan yang pas buat siapa saja yang ingin menikmati waktu tanpa harus terburu-buru. Cocok untuk nongkrong, ngobrol serius, sampai mencari inspirasi. Definitely a place worth coming back to!

Buat FAQ skip dulu, karena belum gue tanya ke pihak sana. Headline kurang cocok, coba sesuain sama taglinenya biar sefrekuensi sama pemikiran owner bikin cafe ini. 
```

**Eksekusi assistant:**

- Mencari referensi “Athera Space” Purwokerto, alamat, dan akun sosial media lewat web search.
- Memeriksa folder `Room` untuk memastikan foto ruangan yang tersedia.
- Memperbarui `plan.md`:
  - Brand **Athera Space by TemanNongkrong**, tagline “A warm space to gather, create and unwind”.
  - Headline hero disesuaikan menjadi **“Ruang hangat untuk berkumpul, berkarya, dan melepas penat.”**
  - Memasukkan alamat, jam buka Senin–Minggu 10.00–22.00 WIB, WhatsApp 08164222292, Instagram @atheraspace, TikTok @athera.space.
  - Memasukkan 3 review yang diberikan.
  - Fasilitas diambil dari foto ruangan dan ulasan: area indoor/non-smoking, smoking area, outdoor, WiFi, colokan, parkir luas, AC.
  - Feedback tetap form ke admin + tombol Google Maps tanpa WhatsApp; web admin dicatat sebagai fase terpisah.
  - FAQ di-skip, promo belum ditampilkan, harga mengikuti `List Food` dan `List Drink`.
  - Rating otomatis masih direncanakan pada tahap ini; link Google Maps sementara memakai pencarian alamat.

---

## 04 — Diskusi tech stack

**Prompt user (verbatim):**

```text
Nah menurut lu buat konsep web gini bagusnya make apa? Vanilla js cukup, atau Next/Nuxt? Jawab disini aja jangan ditulis dulu.
```

**Eksekusi assistant:**

- Tidak mengubah file apa pun.
- Merekomendasikan **Next.js App Router + TypeScript + Tailwind CSS**, dengan alasan:
  - Kebutuhan rating Google Maps, form feedback, dan web admin fase berikutnya akan merepotkan jika memakai Vanilla JS.
  - Next.js mendukung SEO, metadata, optimasi gambar, API route/server action, dan deploy gratis di Vercel.
  - Nuxt setara secara kemampuan, tetapi Next.js lebih umum dan cocok dengan rencana Vercel.
- Menyebut Vanilla JS cukup hanya jika situs benar-benar statis; Astro juga disebut sebagai alternatif.

---

## 05 — Rating manual dan struktur folder

**Prompt user (verbatim):**

```text
Hmm itu Rating Gmaps realtime harus pake API berbayar ya? Yaudah manual aj deh. Yuk tambahin di plan sama structure foldernya juga.
```

**Eksekusi assistant:**

- Menjelaskan rating realtime umumnya membutuhkan Google Places API dengan billing/API key, jadi diputuskan manual.
- Memperbarui `plan.md`:
  - Menambahkan tech stack: Next.js App Router + TypeScript + Tailwind, data lokal, React Hook Form + Zod.
  - Menambahkan struktur folder lengkap, termasuk rencana penempatan aset di `public/images`, data di `data/`, dan komponen per section.
  - Rating Google Maps menjadi **manual** di `data/site.ts`; integrasi API otomatis masuk out-of-scope.
  - Form feedback disiapkan UI + validasi; pengiriman ke admin menunggu web admin fase berikutnya.
- Memverifikasi bagian yang baru ditambahkan dengan pencarian teks di `plan.md`.

---

## 06 — Membangun project Next.js dan aset

**Prompt user (verbatim):**

```text
Oke. Nice! Sekarang bantu gue bikin project sambil tulis implementasi.md dari cara lu inisiasi/setup Next.jsnya.
```

**Eksekusi assistant:**

- Mengecek environment: Node.js, npm, npx, status Git, dan isi workspace.
- Melakukan scaffold Next.js di folder sementara memakai `create-next-app@latest` dengan opsi TypeScript, Tailwind, ESLint, App Router, import alias `@/*`, npm, `--empty`, `--skip-install`.
- Menyalin file scaffold (`package.json`, `next.config.ts`, `tsconfig.json`, ESLint, `.gitignore`, `app/`) ke root proyek, lalu mengubah nama package menjadi `athera-space`.
- Menginstal dependency `react-hook-form`, `zod`, `@hookform/resolvers`, dan `lucide-react` (perlu retry dengan timeout lebih panjang).
- Memeriksa kompatibilitas ikon `lucide-react`; ditemukan tidak ada ekspor `Instagram`, sehingga ikon brand tidak dipakai.
- Mengolah aset dengan `sharp`:
  - Logo di-trim dan di-resize ke `public/images/brand/logo.png`.
  - Foto menu dinormalisasi menjadi WebP di `public/images/menu/`.
  - Foto ruangan dikonversi menjadi WebP di `public/images/rooms/` (`non-smoke-area`, `smoke-area`, `side-area`, `outdoor`).
  - Aset sumber/referensi dipindahkan ke `assets-source/`.
- Menulis fondasi project:
  - `types/index.ts`, `data/site.ts`, `data/menu.ts`, `data/reviews.ts`, `data/facilities.ts`.
  - `lib/format.ts`, `lib/schemas.ts`, `lib/whatsapp.ts`.
  - `app/globals.css`, `app/layout.tsx`.
  - `components/ui/`: Button, Badge, SectionHeading, Input, Reveal.
  - `components/layout/`: Navbar, Footer.
  - Section awal: Hero, BestSeller, About, Atmosphere, Reservation, Location, serta form reservasi.
- Pada akhir giliran ini `app/page.tsx` masih placeholder dan sebagian section/form/docs belum selesai; compaction mencatat progres untuk dilanjutkan.

---

## 07 — Lanjutan otomatis setelah compaction 1

**Prompt lanjutan (bukan tulisan user, verbatim):**

```text
Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.
```

**Eksekusi assistant (setelah compaction):**

- Menyelesaikan komponen yang belum ada:
  - `components/forms/FeedbackForm.tsx`, `components/sections/Feedback.tsx`.
  - `components/menu/MenuItem.tsx`, `MenuCategory.tsx`, `MenuTabs.tsx`.
  - `app/menu/page.tsx` dan `app/page.tsx`.
  - `app/not-found.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg`.
  - `components/layout/CurrentYear.tsx`.
- Memperbaiki error build **Cache Components**: `new Date()` yang dipakai saat prerender dipisahkan ke client component `CurrentYear` dengan `useSyncExternalStore` dan fallback tahun `2026`.
- Merapikan data menu, form reservasi, FeedbackForm, Footer, `MenuTabs`, dan `lib/schemas.ts`; memastikan halaman `/menu` mendukung tab Food/Drink, deep link hash, dan dua grup menu tetap ada di HTML.
- Menjalankan verifikasi berulang sampai lolos:
  - `npm run typecheck`
  - `npm run lint`
  - `npm run build`
- Melakukan smoke test production server lokal di port `3100`:
  - `/` → 200.
  - `/menu` → 200, konten Food dan Drink ada.
  - Route tidak ada → 404.
  - `/robots.txt` dan `/sitemap.xml` → 200.
- Menulis `implementation.md` lengkap: arsitektur, keputusan, tech stack, struktur folder, fitur, dan catatan lanjutan.

**Hasil:** website publik tahap pertama selesai dan terverifikasi.

---

## 08 — Membuat `setup.md`

**Prompt user (verbatim):**

```text
Ah I see udah lumayan keren banget. Coba bikinin file setup.md, maksud gue adalah yang lu run buat bikin project next js dari awal sampe selesai, commandnya.
```

**Eksekusi assistant:**

- Memeriksa ulang workspace, folder scaffold sementara, `package-lock.json`, `next.config.ts`, isi folder `app`, dan status dependency `sharp`.
- Menyusun `setup.md` berisi urutan command yang benar-benar dijalankan:
  - Cek Node/npm/npx.
  - Scaffold `create-next-app` di folder temp.
  - Copy file scaffold ke workspace.
  - Install dependency (termasuk retry).
  - Pengolahan aset dengan Sharp.
  - Penulisan file aplikasi.
  - `typecheck`, `lint`, `build`, dan smoke test production server.
- Membaca ulang dan mengedit `setup.md` untuk melengkapi detail.

---

## 09 — Laporan konten hilang di mobile

**Prompt user (verbatim):**

```text
Sip! Gue udah coba run khusus mobile kok kayak konten isiannya ilang ya? Dari Homepage - Menu kebawah.
```

**Eksekusi assistant:**

- Melakukan diagnosis dengan headless Microsoft Edge + CDP pada viewport `390×844`, touch emulation enabled.
- Membuat skrip diagnostik dan screenshot di folder temp `opencode` (`athera-debug.mjs`, `athera-shots.mjs`, dan gambar di `athera-shots/`).
- Menemukan:
  - Homepage memiliki 23 elemen `.reveal`; awalnya semuanya `opacity: 0`, lalu `IntersectionObserver` menambahkan kelas `is-visible` saat di-scroll.
  - Scroll bertahap menampilkan semua 23 elemen.
  - Lompatan instan/anchor melewati callback observer untuk section yang terlewat, sehingga konten di atas/terlewati tetap `opacity: 0` dan terlihat “hilang”.
  - Semua section sebenarnya ada di DOM dan punya tinggi; masalahnya murni CSS `Reveal`.
- Belum ada perbaikan kode pada giliran ini; hasil diagnosis dilanjutkan setelah compaction.

---

## 10 — Lanjutan otomatis setelah compaction 2

**Prompt lanjutan (bukan tulisan user, verbatim):**

```text
Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.
```

**Eksekusi assistant (setelah compaction):**

- Mengubah `components/ui/Reveal.tsx` menjadi wrapper **statis** tanpa `IntersectionObserver` dan tanpa `opacity: 0`.
- Mengubah `app/globals.css`:
  - Animasi slide-up hanya memakai CSS scroll-driven `animation-timeline: view()` di dalam `@supports`.
  - Transform-only, konten selalu terlihat meskipun JavaScript mati, reduced motion, anchor jump, atau browser tidak mendukung scroll timeline.
- Menghapus prop `delay` yang tidak lagi dipakai dari section-section yang memakai `Reveal` (About, Atmosphere, BestSeller, Feedback, Location, MenuTeaser, Reservation, Reviews).
- Memperbarui `setup.md` dan `implementation.md`.
- Verifikasi:
  - `npm run typecheck` lolos.
  - `npm run lint` lolos.
  - `npm run build` lolos.
  - Uji mobile CDP: semua 23 reveal `opacity: 1`; lompatan anchor dan `/menu#drink` tetap memperlihatkan konten.

---

## 11 — Tombol mobile tidak berfungsi (investigasi route transition)

**Prompt user (verbatim):**

```text
Cek juga button menu dan lainnya sepertinya di mobile gak berfungsi.
```

**Eksekusi assistant:**

- Membaca ulang `Navbar`, `Hero`, `MenuTabs`, halaman `/menu`, form reservasi/feedback, dan tombol/link yang ada.
- Menjalankan production server lokal di port `3101` dan headless touch test:
  - Hamburger menu.
  - Link navigasi mobile.
  - Tombol “Lihat Menu”.
  - Tab Food/Drink dan deep link.
  - Tombol “Reservasi” di header.
  - Validasi form reservasi.
- Menemukan penyebab pada navigasi Next.js 16: dengan global `scroll-behavior: smooth`, klik “Lihat Menu” dari landing melakukan smooth scroll ke posisi scroll terakhir halaman `/menu` (dekat footer), sehingga tab menu tertutup header dan terasa tidak berfungsi.
- Menambahkan atribut `data-scroll-behavior="smooth"` pada elemen `<html>` di `app/layout.tsx`.
- Memverifikasi ulang:
  - Navigasi “Lihat Menu” kini mendarat di `/menu` dengan `scrollY: 0`.
  - Tab, hamburger menu, link navigasi, tombol Reservasi, dan validasi form berfungsi pada touch emulation `390×844`.
  - `typecheck`, `lint`, dan `build` lolos.
- Memperbarui `implementation.md` dan `setup.md`.

---

## 12 — Masih gagal di HP: hamburger, “Lihat Drink”, tab

**Prompt user (verbatim):**

```text
Hmm ngga, kek hamburger menu, terus Menu page button Lihat Drink sama tab navigationnya. Check lainnya juga.
```

**Eksekusi assistant:**

- Menguji ulang terhadap dev server user di `http://localhost:3000`; memeriksa port dan proses Node yang aktif di `3000`, `3100`, `3101`, dan `3102`.
- Membuat skrip `athera-exact-buttons.mjs` untuk pengujian touch spesifik: hamburger open/close/reopen, link menu mobile, “Lihat Drink”, tab/chip kategori, dan scroll.
- Hasil di `localhost` lolos, sehingga dicurigai masalah lingkungan akses mobile.
- Menguji akses lewat IP LAN mesin: `http://10.174.208.97:3000/`.
  - Request aset Next.js dengan header `Origin: http://10.174.208.97:3000` mengembalikan **403 Forbidden**.
  - Pada halaman LAN, tombol tidak merespons; form melakukan submit native ke URL dengan query string, tanda React belum terhidrasi.
  - WebSocket HMR gagal: `ERR_INVALID_HTTP_RESPONSE`.
  - Script `athera-network-check.mjs` membandingkan LAN vs localhost.
- Menelusuri dokumentasi/source Next.js: `allowedDevOrigins` dan `blockCrossSiteDEV`; menemukan hostname LAN belum diizinkan pada konfigurasi dev server.
- Belum sempat menerapkan perbaikan sebelum compaction.

---

## 13 — Lanjutan otomatis setelah compaction 3

**Prompt lanjutan (bukan tulisan user, verbatim):**

```text
Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.
```

**Eksekusi assistant (setelah compaction):**

- Memastikan ulang bahwa di `localhost` semua kontrol lolos.
- Memastikan ulang sumber masalah: akses dari IP LAN `10.174.208.97:3000` tidak menghidrasi React karena origin LAN belum diizinkan oleh Next.js dev server.
- Menambahkan konfigurasi di `next.config.ts`:

  ```ts
  allowedDevOrigins: ["10.*.*.*", "192.168.*.*", "*.local"],
  ```

- Dev server user otomatis restart dan memuat konfigurasi baru; request aset dengan origin LAN sekarang **200** dan HMR tersambung.
- Verifikasi ulang lewat `http://10.174.208.97:3000`:
  - Hamburger open/close/reopen berfungsi.
  - Link menu mobile berpindah ke `/menu` dengan `scrollY: 0`.
  - Tombol “Lihat Drink” mengaktifkan grup Drink, memperbarui hash `#drink`, dan menampilkan heading Drink.
  - Tab Food/Drink dan chip kategori (termasuk Coffee) berfungsi.
  - Tombol Reservasi header berfungsi.
  - Submit form reservasi kosong menampilkan error validasi, bukan submit native.
  - `localhost` tetap berfungsi.
- Memperbarui catatan troubleshooting di `implementation.md` dan `setup.md`.
- Menjalankan `npm run typecheck`, `npm run lint`, dan `npm run build`: semuanya lolos.
- Menyarankan refresh/hard refresh di HP.

---

## 14 — Membuat `chat.md`

**Prompt user (verbatim):**

```text
Buatin chat.md yang merangkum apa aja prompt gue lengkap sama eksekusi lu di semua sesi chat ini.
```

**Eksekusi assistant:**

- Menelusuri workspace untuk memastikan belum ada `chat.md`.
- Mengambil riwayat sesi proyek Web-Cafe dari database OpenCode lokal (`opencode.db`) memakai `node:sqlite`; ditemukan satu sesi untuk proyek ini dengan 17 entri role user (11 prompt tulisan user, 3 continuation otomatis, 3 compaction).
- Mengekstrak prompt user verbatim, ringkasan aksi/tool assistant, serta jawaban akhir tiap tahap.
- Menulis file `chat.md` di root proyek berisi prompt lengkap dan eksekusi assistant dari awal brainstorming sampai perbaikan mobile LAN.

---

## Lanjutan otomatis dan compaction

Pesan berikut bukan ditulis user, melainkan bagian otomatis dari alur sesi OpenCode:

- **Compaction 1** — 18 Desember 2026, setelah prompt 06: ringkasan progres pembangunan project yang belum selesai.
- **Continuation 1** — `Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.` → melanjutkan penyelesaian halaman, `/menu`, form, build, smoke test, dan `implementation.md`.
- **Compaction 2** — 18 Desember 2026, setelah prompt 09: ringkasan diagnosis konten mobile hilang.
- **Continuation 2** — prompt yang sama → memperbaiki `Reveal`, CSS reveal, dokumentasi, dan verifikasi.
- **Compaction 3** — 19 Desember 2026, setelah prompt 12: ringkasan perbaikan route scroll dan kecurigaan akses dev server LAN.
- **Continuation 3** — prompt yang sama → menambahkan `allowedDevOrigins`, verifikasi LAN, dokumentasi, dan build.

---

## Hasil akhir teknis

- **Route statis:** `/`, `/menu`, `/_not-found`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`.
- **Landing `/`:** Hero, Best Seller, Tentang Athera, Suasana, Menu Teaser, Ulasan, Reservasi, Lokasi & Jam Buka, Feedback, Footer.
- **`/menu`:** tab Food/Drink, chip kategori, kartu item berfoto, baris tipografis untuk item tanpa foto, deep link hash seperti `#drink`, `#food`, `#coffee`.
- **Reservasi:** React Hook Form + Zod; submit membuka pesan WhatsApp ke admin dengan disclaimer bahwa reservasi belum terkonfirmasi sebelum dibalas admin.
- **Feedback:** UI + validasi tersedia, tetapi pengiriman ke admin belum tersambung (placeholder jujur, tidak memalsukan sukses).
- **Google Maps:** tombol review/arah memakai URL pencarian alamat; angka rating manual masih `null` dan disembunyikan sampai data resmi diisi.
- **Perbaikan mobile:**
  1. `Reveal` statis + animasi CSS transform-only → konten tidak pernah hilang.
  2. `data-scroll-behavior="smooth"` pada `<html>` → route transition tidak mendarat di footer.
  3. `allowedDevOrigins` → akses dev server lewat IP LAN tidak memblokir aset/hidrasi React.
- **Verifikasi terakhir:** `npm run typecheck`, `npm run lint`, dan `npm run build` lolos.

## Dokumentasi dan file utama

- `plan.md` — rencana konten, visual, tech stack, dan struktur folder.
- `implementation.md` — arsitektur dan catatan implementasi aktual.
- `setup.md` — log command setup dari awal sampai verifikasi.
- `chat.md` — dokumen riwayat prompt dan eksekusi ini.
- `next.config.ts` — Cache Components, Partial Prefetching, loader Tailwind, `allowedDevOrigins`.
- `app/layout.tsx` — font, metadata, JSON-LD, `data-scroll-behavior="smooth"`.
- `components/ui/Reveal.tsx` dan `app/globals.css` — reveal statis dan animasi progressive.
- `components/layout/Navbar.tsx`, `components/menu/MenuTabs.tsx`, `components/forms/ReservationForm.tsx`, `components/forms/FeedbackForm.tsx`.
