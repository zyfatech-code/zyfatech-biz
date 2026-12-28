# Zyfatech Digital Nusantara (ZDN) — Company Profile & Portfolio

Situs web profil perusahaan dan portofolio statis untuk **Zyfatech Digital Nusantara** (`https://zyfatech.com`). Dibangun dengan React, Vite, TypeScript, Tailwind CSS v4, Lucide Icons, dan Zod untuk validasi formulir di sisi klien.

> Catatan: Seluruh tampilan publik, metadata, dan structured data hanya menggunakan nama **ZDN** atau **Zyfatech Digital Nusantara** tanpa awalan badan hukum.

---

## Teknologi Utama

- **React 19** + **Vite** (static production build ke direktori `dist/`)
- **TypeScript**
- **Tailwind CSS v4** dengan dukungan Mode Terang (default) & Mode Gelap
- **React Router DOM** untuk navigasi multi-halaman
- **Lucide Icons** untuk ikon antarmuka
- **Zod** untuk validasi formulir kontak WhatsApp
- Tanpa backend, tanpa database, tanpa Firebase, tanpa API berbayar

---

## Instalasi Lokal

```bash
bun install --frozen-lockfile
```

Gunakan [Bun](https://bun.sh/docs/installation) untuk memasang dependensi sesuai `bun.lock`.

---

## Menjalankan Server Pengembangan

```bash
bun run dev
```

Aplikasi berjalan secara lokal di port `3000`.

---

## Pemeriksaan Tipe & Build Produksi

```bash
# Pemeriksaan TypeScript
bun run lint

# Build statis produksi (output: dist/)
bun run build

# Pratinjau hasil build
bun run preview
```

---

## Konfigurasi Informasi Perusahaan

Seluruh informasi kontak dan identitas terpusat di:

```text
src/config/company.ts
```

Field yang dapat dikonfigurasi:

- `brandName` — `"Zyfatech Digital Nusantara"`
- `shortName` — `"ZDN"`
- `domain` — `"https://zyfatech.com"`
- `phone` — Nomor telepon bisnis (biarkan `""` untuk menyembunyikan)
- `whatsapp` — Nomor WhatsApp dengan kode negara, hanya angka, contoh `"6281234567890"` (biarkan `""` untuk menampilkan mode salin pesan)
- `email` — Alamat email bisnis (biarkan `""` untuk menyembunyikan)
- `address` — Alamat fisik (biarkan `""` untuk menyembunyikan)
- `googleMapsUrl` — `"https://share.google/qTjNfsABtOc7sXmMf"`
- `businessHours` — Jam operasional (biarkan `""` untuk menyembunyikan)
- `socialLinks` — Daftar tautan media sosial resmi (opsional)

---

## Pengelolaan Konten Layanan & Portofolio

- **Layanan (8 kategori)**: `src/data/services.ts`
- **Portofolio (8 konsep solusi/demo berstatus draf)**: `src/data/portfolio.ts`
- **Teknologi, Nilai Kerja, Alur Kerja, & FAQ**: `src/data/companyContent.ts`
- **Navigasi & Footer**: `src/data/navigation.ts`

Setiap proyek di `src/data/portfolio.ts` diberi label `Konsep Solusi` atau `Demo` serta tidak memuat informasi rahasia pelanggan. Saat sebuah proyek sudah terverifikasi dan disetujui untuk dipublikasikan, perbarui deskripsi, hasil terverifikasi, dan visualnya langsung melalui file tersebut.

---

## Deployment ke Cloudflare Pages

Situs ini dapat dihosting sebagai situs statis. Pilih **Direct Upload** untuk unggah manual atau **Git integration** untuk deploy otomatis. Jika memulai dengan Direct Upload, integrasi Git memerlukan proyek Pages baru.

### Direct Upload dari PowerShell

1. Gunakan Bun dan Node.js 22.12 atau versi 22.x yang lebih baru. Jalankan dari folder yang memuat `package.json`.

   ```powershell
   bun install --frozen-lockfile
   bun run build
   ```

2. Buka **Cloudflare Dashboard → Workers & Pages → Create application**. Di bagian **Pages**, pilih **Get started → Drag and drop your files**.
3. Isi nama proyek, misalnya `zyfatech-digital-nusantara`, unggah folder `dist`, lalu klik **Deploy site**. `index.html` harus berada di tingkat teratas hasil unggahan.
4. Buka alamat `*.pages.dev` yang ditampilkan. Untuk menerbitkan pembaruan, build ulang lalu unggah `dist` melalui **Create a new deployment** pada proyek yang sama.

[Dokumentasi Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)

### Deploy otomatis dari GitHub atau GitLab

1. Push source proyek, termasuk `bun.lock`, ke GitHub atau GitLab. Pastikan `package.json` berada di root repo.
2. Buka **Workers & Pages → Create application**. Di bagian **Pages**, klik **Get started** atau **Continue to Pages**, lalu **Import an existing Git repository** dan pilih repo.
3. Isi konfigurasi berikut, lalu klik **Save and Deploy**.

   | Pengaturan | Nilai |
   | --- | --- |
   | Production branch | `main`, atau branch produksi repo |
   | Framework preset | `React (Vite)` |
   | Root directory | Kosong jika `package.json` ada di root repo |
   | Build command | `bun install --frozen-lockfile && bun run build` |
   | Build output directory | `dist` |
   | Build environment variable | `SKIP_DEPENDENCY_INSTALL=1` agar build command memasang dependensi dengan Bun |

[Panduan integrasi Git](https://developers.cloudflare.com/pages/get-started/git-integration/) · [Pengaturan lingkungan build](https://developers.cloudflare.com/pages/configuration/build-image/#skip-dependency-install)

Setelah deploy, buka dan muat ulang `/layanan`, `/portofolio`, dan `/kontak` langsung dari bilah alamat. Cloudflare Pages melayani aset yang cocok dan memakai `index.html` untuk rute aplikasi ketika hasil build tidak berisi `404.html` di tingkat teratas. Periksa juga gambar dan `/sitemap.xml`. Formulir kontak memakai mode salin pesan sampai nomor WhatsApp bisnis diisi di `src/config/company.ts`.

[Perilaku routing Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/#single-page-application-spa-rendering)

---

## Pengaturan Custom Domain (`zyfatech.com`)

1. Pastikan `zyfatech.com` terdaftar sebagai zona DNS di akun Cloudflare yang sama dengan proyek Pages dan nameserver di registrar mengarah ke Cloudflare.
2. Setelah situs bisa dibuka di `*.pages.dev`, buka proyek Pages lalu pilih **Custom domains → Set up a custom domain** dan masukkan `zyfatech.com`.
3. Konfirmasi DNS melalui dashboard, tunggu status domain **Active**, lalu buka `https://zyfatech.com`. Tambahkan `www.zyfatech.com` jika alamat itu juga akan dipakai.

[Panduan custom domain](https://developers.cloudflare.com/pages/configuration/custom-domains/)

---

## Environment Variables

Aplikasi statis ini berjalan tanpa environment variable. `SKIP_DEPENDENCY_INSTALL` hanya dipakai oleh proses build Cloudflare Pages pada opsi deploy otomatis di atas.

File `.env.example` hanya berasal dari template awal lingkungan pengembangan dan tidak digunakan oleh kode aplikasi.
