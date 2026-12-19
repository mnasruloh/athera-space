# Setup — Command Log Website Athera Space

Catatan command yang dijalankan untuk menyiapkan proyek Next.js dari awal sampai siap dijalankan dan diverifikasi.

- Shell: **Windows PowerShell**
- Workspace: `C:\Users\Muhamad Nasrulloh\Downloads\Web-Cafe`
- Environment saat pengerjaan: **Node v24.21.0**, **npm 11.19.0**
- Isi file aplikasi (`app/`, `components/`, `data/`, `lib/`, `types/`) ditulis manual lewat editor, bukan digenerate CLI. Dokumen ini fokus ke command inisiasi, instalasi, aset, dan verifikasi. Detail arsitektur ada di `implementation.md`.

## 1. Cek Environment

```powershell
Set-Location "C:\Users\Muhamad Nasrulloh\Downloads\Web-Cafe"
node -v
npm -v
```

Hasil:

```text
v24.21.0
11.19.0
```

## 2. Scaffold Next.js

`create-next-app` tidak dijalankan langsung di root karena workspace sudah berisi `plan.md` dan aset. Scaffold dibuat di folder sementara `%TEMP%\opencode`, memakai `--skip-install` supaya instalasi dependensi dikerjakan terpisah.

```powershell
$tmp = Join-Path $env:TEMP "opencode"
$scaffold = Join-Path $tmp "athera-space-scaffold"

New-Item -ItemType Directory -Force -Path $tmp | Out-Null
Set-Location $tmp

npx create-next-app@latest athera-space-scaffold `
  --ts `
  --tailwind `
  --eslint `
  --app `
  --import-alias "@/*" `
  --use-npm `
  --empty `
  --disable-git `
  --skip-install `
  --yes
```

Arti flag utama:

- `--ts`: TypeScript.
- `--tailwind`: Tailwind CSS.
- `--eslint`: ESLint.
- `--app`: App Router.
- `--import-alias "@/*"`: alias import `@/`.
- `--empty`: halaman awal minimal.
- `--disable-git`: tidak inisialisasi Git.
- `--skip-install`: tidak install dependensi dulu.

File yang dihasilkan scaffold:

```text
app/globals.css
app/layout.tsx
app/page.tsx
.gitignore
AGENTS.md
eslint.config.mjs
next-env.d.ts
next.config.ts
package.json
README.md
tsconfig.json
```

## 3. Salin Scaffold ke Workspace

Yang disalin hanya file proyek yang diperlukan. `AGENTS.md` dan `README.md` bawaan scaffold tidak disalin.

```powershell
$project = "C:\Users\Muhamad Nasrulloh\Downloads\Web-Cafe"

Copy-Item -Recurse -Force "$scaffold\app" "$project\app"
Copy-Item -Force "$scaffold\.gitignore" $project
Copy-Item -Force "$scaffold\eslint.config.mjs" $project
Copy-Item -Force "$scaffold\next-env.d.ts" $project
Copy-Item -Force "$scaffold\next.config.ts" $project
Copy-Item -Force "$scaffold\package.json" $project
Copy-Item -Force "$scaffold\tsconfig.json" $project

Set-Location $project
```

Jika ingin membersihkan folder sementara setelahnya:

```powershell
Remove-Item -Recurse -Force $scaffold
```

## 4. Nama Package, Script, dan Dependensi

### 4.1 Ubah metadata `package.json`

Dilakukan lewat edit file / `npm pkg`:

```powershell
npm pkg set name=athera-space
npm pkg set scripts.typecheck="tsc --noEmit"
```

### 4.2 Install dependensi

Instalasi awal `npm install` sempat kena timeout jaringan. Retry yang akhirnya berhasil sekaligus memasang semua dependensi dasar dan tambahan:

```powershell
npm install react-hook-form zod @hookform/resolvers lucide-react `
  --fetch-retries=5 `
  --fetch-retry-mintimeout=20000 `
  --fetch-retry-maxtimeout=120000 `
  --fetch-timeout=600000
```

Flag `--fetch-*` hanya untuk koneksi yang lambat/timeout. Kalau jaringan normal, cukup:

```powershell
npm install
npm install react-hook-form zod @hookform/resolvers lucide-react
```

Versi yang terpasang:

```text
next@16.5.3
react@19.3.1
react-dom@19.3.1
typescript@5.x
tailwindcss@4.3.3
@tailwindcss/turbopack@4.3.3
eslint@10.x
eslint-config-next@16.5.3
react-hook-form@7.93.x
zod@4.6.7
@hookform/resolvers@7.0.22
lucide-react@1.94.0
sharp@0.35.6             #ikut terpasang lewat next, dipakai untuk olah aset
```

`sharp` tidak ditambahkan sebagai dependency langsung; ia tersedia lewat `next@16.5.3`.

## 5. Konfigurasi Next.js

`next.config.ts` hasil scaffold sudah berisi konfigurasi yang dipakai:

```ts
const nextConfig: NextConfig = {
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

Tidak ada `postcss.config.mjs` dan tidak ada `tailwind.config.js`. Tailwind CSS v4 diproses lewat loader Turbopack di atas, sedangkan tema brand didefinisikan dengan `@theme inline` di `app/globals.css`.

## 6. Folder Proyek

Struktur folder dibuat saat file pertama ditulis lewat editor. Setara dengan command:

```powershell
$dirs = @(
  "app\menu",
  "components\layout",
  "components\sections",
  "components\menu",
  "components\forms",
  "components\ui",
  "data",
  "lib",
  "types",
  "public\images\brand",
  "public\images\menu",
  "public\images\rooms",
  "assets-source"
)

foreach ($dir in $dirs) {
  New-Item -ItemType Directory -Force -Path (Join-Path $project $dir) | Out-Null
}
```

## 7. Migrasi & Olah Aset

Sumber awal: `Logo.png`, folder `Menu/`, folder `Room/`, serta gambar referensi di root workspace.

### 7.1 Pindahkan referensi desain

```powershell
Move-Item -LiteralPath "Concept.png"   "assets-source\concept.png"
Move-Item -LiteralPath "Reference.png" "assets-source\reference.png"
Move-Item -LiteralPath "SS1.png"       "assets-source\ss1.png"
Move-Item -LiteralPath "SS2.png"       "assets-source\ss2.png"
```

### 7.2 Konversi aset produksi dengan Sharp

Batch ini dijalankan lewat skrip Node sementara (tidak disimpan di repo) yang memakai `sharp`:

| Sumber | Perlakuan | Output |
| --- | --- | --- |
| `Logo.png` | trim area transparan, resize proporsional | `public/images/brand/logo.png` (1400 × 465) |
| `Menu/*` (12 gambar) | trim, tinggi 700 px, konversi WebP | `public/images/menu/*.webp` |
| `Room/*` (4 gambar) | resize/kompresi, konversi WebP | `public/images/rooms/*.webp` |

Daftar lengkap nama file dan dimensi akhir ada di `implementation.md` bagian 4.

### 7.3 Hapus aset sumber yang sudah dimigrasi

```powershell
Remove-Item -Recurse -Force "Menu"
Remove-Item -Recurse -Force "Room"
Remove-Item -Force "Logo.png"
```

Folder yang tersisa sebagai referensi: `assets-source/`.

## 8. Menulis File Aplikasi

Tahap ini tidak memakai generator atau command khusus; file dibuat lewat editor. File utama yang ditulis:

```text
app/layout.tsx
app/globals.css
app/page.tsx
app/not-found.tsx
app/icon.svg
app/sitemap.ts
app/robots.ts
app/menu/page.tsx

components/layout/Navbar.tsx
components/layout/Footer.tsx
components/layout/CurrentYear.tsx

components/sections/Hero.tsx
components/sections/BestSeller.tsx
components/sections/About.tsx
components/sections/Atmosphere.tsx
components/sections/MenuTeaser.tsx
components/sections/Reviews.tsx
components/sections/Reservation.tsx
components/sections/Location.tsx
components/sections/Feedback.tsx

components/menu/MenuTabs.tsx
components/menu/MenuCategory.tsx
components/menu/MenuItem.tsx

components/forms/ReservationForm.tsx
components/forms/FeedbackForm.tsx

components/ui/Button.tsx
components/ui/Badge.tsx
components/ui/SectionHeading.tsx
components/ui/Input.tsx
components/ui/Reveal.tsx

data/site.ts
data/menu.ts
data/reviews.ts
data/facilities.ts

lib/format.ts
lib/schemas.ts
lib/whatsapp.ts
types/index.ts
```

Catatan revisi penting setelah build pertama:

- Error `new Date()` saat prerender (`cacheComponents`) diperbaiki dengan membuat `components/layout/CurrentYear.tsx` sebagai client component.
- Input tanggal di form reservasi tidak lagi membaca tanggal saat prerender; atribut `min` diisi di client lewat `useEffect`, validasi tanggal tetap di Zod saat submit.
- `Reveal` tidak lagi menyembunyikan konten dengan `opacity: 0` atau IntersectionObserver; komponen kini wrapper statis dan animasi slide-up memakai CSS scroll-driven (`animation-timeline: view()`) hanya sebagai progressive enhancement. Konten selalu tampil, termasuk saat JavaScript mati, reduced motion, anchor jump, atau browser tanpa dukungan scroll timeline.
- `<html>` memakai `data-scroll-behavior="smooth"` karena Next.js 16 tidak lagi menimpa `scroll-behavior: smooth` saat navigasi. Tanpa atribut ini, route transition mobile bisa smooth-scroll ke footer halaman tujuan.
- `allowedDevOrigins` di `next.config.ts` mengizinkan `10.*.*.*`, `192.168.*.*`, dan `*.local` agar akses dev server dari HP lewat IP LAN tidak diblokir 403 dan React tetap terhidrasi. Setelah mengubah config, restart `npm run dev` bila server belum otomatis restart.

## 9. Menjalankan Development Server

```powershell
Set-Location $project
npm run dev
```

Buka `http://localhost:3000`. Kalau port 3000 dipakai proses lain:

```powershell
npm run dev -- -p 3001
```

## 10. Verifikasi Akhir

Dijalankan berurutan; kalau satu gagal, command berikutnya tidak ikut jalan:

```powershell
npm run typecheck; if ($?) { npm run lint }; if ($?) { npm run build }
```

Hasil akhir:

```text
npm run typecheck  → tsc --noEmit lolos
npm run lint       → eslint lolos
npm run build      → sukses, semua route statis:
  /
  /_not-found
  /icon.svg
  /menu
  /robots.txt
  /sitemap.xml
```

## 11. Smoke Test Production Server Lokal

Production server dijalankan di port `3100`, diuji, lalu dimatikan lagi:

```powershell
$proc = Start-Process -FilePath "node.exe" `
  -ArgumentList "node_modules/next/dist/bin/next","start","-p","3100" `
  -WorkingDirectory $project `
  -PassThru -WindowStyle Hidden

try {
  Start-Sleep -Seconds 3

  $resHome    = Invoke-WebRequest -Uri "http://localhost:3100/" -UseBasicParsing
  $resMenu    = Invoke-WebRequest -Uri "http://localhost:3100/menu" -UseBasicParsing
  $resRobots  = Invoke-WebRequest -Uri "http://localhost:3100/robots.txt" -UseBasicParsing
  $resSitemap = Invoke-WebRequest -Uri "http://localhost:3100/sitemap.xml" -UseBasicParsing
  $missing    = & curl.exe -s -o NUL -w "%{http_code}" "http://localhost:3100/tidak-ada"

  [pscustomobject]@{
    Home    = $resHome.StatusCode
    Menu    = $resMenu.StatusCode
    Robots  = $resRobots.StatusCode
    Sitemap = $resSitemap.StatusCode
    NotFound = $missing
  } | Format-List
} finally {
  if ($proc -and -not $proc.HasExited) {
    Stop-Process -Id $proc.Id -Force
  }
}
```

Hasil yang diharapkan:

```text
Home      : 200
Menu      : 200
Robots    : 200
Sitemap   : 200
NotFound  : 404
```

## 12. Cek Dimensi Aset (Opsional)

Command yang dipakai untuk mengecek dimensi dan ukuran file gambar akhir:

```powershell
node -e "const sharp=require('sharp');const fs=require('fs');const path=require('path');const dirs=['public/images/brand','public/images/menu','public/images/rooms'];const rows=[];for(const d of dirs){for(const f of fs.readdirSync(d)){const p=path.join(d,f);sharp(p).metadata().then(info=>{rows.push({path:p.replace(/\\/g,'/'),width:info.width,height:info.height,format:info.format,bytes:fs.statSync(p).size});}).catch(e=>console.error(p,e.message));}}setTimeout(()=>{rows.sort((a,b)=>a.path.localeCompare(b.path));console.table(rows);},800);"
```

## 13. Ringkasan Urutan Command

```powershell
# 1. cek environment
Set-Location "C:\Users\Muhamad Nasrulloh\Downloads\Web-Cafe"
node -v
npm -v

# 2. scaffold di folder sementara
$tmp = Join-Path $env:TEMP "opencode"
$scaffold = Join-Path $tmp "athera-space-scaffold"
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
Set-Location $tmp
npx create-next-app@latest athera-space-scaffold --ts --tailwind --eslint --app --import-alias "@/*" --use-npm --empty --disable-git --skip-install --yes

# 3. salin scaffold ke workspace
$project = "C:\Users\Muhamad Nasrulloh\Downloads\Web-Cafe"
Copy-Item -Recurse -Force "$scaffold\app" "$project\app"
Copy-Item -Force "$scaffold\.gitignore" $project
Copy-Item -Force "$scaffold\eslint.config.mjs" $project
Copy-Item -Force "$scaffold\next-env.d.ts" $project
Copy-Item -Force "$scaffold\next.config.ts" $project
Copy-Item -Force "$scaffold\package.json" $project
Copy-Item -Force "$scaffold\tsconfig.json" $project
Set-Location $project

# 4. metadata + dependensi
npm pkg set name=athera-space
npm pkg set scripts.typecheck="tsc --noEmit"
npm install react-hook-form zod @hookform/resolvers lucide-react --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000 --fetch-timeout=600000

# 5. aset: pindah referensi, olah dengan Sharp, hapus sumber
#    (detail di bagian 7)
New-Item -ItemType Directory -Force -Path "$project\assets-source","$project\public\images\brand","$project\public\images\menu","$project\public\images\rooms" | Out-Null
Move-Item -LiteralPath "Concept.png" "assets-source\concept.png"
Move-Item -LiteralPath "Reference.png" "assets-source\reference.png"
Move-Item -LiteralPath "SS1.png" "assets-source\ss1.png"
Move-Item -LiteralPath "SS2.png" "assets-source\ss2.png"
Remove-Item -Recurse -Force "Menu"
Remove-Item -Recurse -Force "Room"
Remove-Item -Force "Logo.png"

# 6. file aplikasi ditulis lewat editor (bagian 8)

# 7. jalankan lokal
npm run dev

# 8. verifikasi
npm run typecheck; if ($?) { npm run lint }; if ($?) { npm run build }
```

Dokumen terkait:

- `implementation.md` — konfigurasi final, struktur file, perilaku fitur, dan hal yang belum dikerjakan.
- `plan.md` — rencana produk dan arah visual awal.
