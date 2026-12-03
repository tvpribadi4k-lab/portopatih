# Portofolio Fatih Maulana Alfarizi

Website portofolio pribadi — HTML, CSS & JavaScript murni (tanpa framework/build).

## 🔗 URL Publik

| | |
|---|---|
| **Website** | https://portofolio-fatih-virid.vercel.app |
| **Repository** | https://github.com/tvpribadi4k-lab/portopatih |
| **Hosting** | Vercel (Hobby / gratis) |
| **HTTPS** | Aktif otomatis + HSTS |

## 🛠 Teknologi & Konfigurasi Hosting

- **Tipe**: Website statis 1 halaman (`index.html` self-contained — CSS inline, JS inline)
- **Framework preset**: `Other`
- **Build command**: _(kosong — tidak ada proses build)_
- **Output directory**: `.` (root proyek)
- **Environment variables**: tidak diperlukan
- **Aset**: `assets/` (gambar, PDF CV), rujukan path relatif — aman dipindah hosting

### Struktur repository

```
├── index.html        ← seluruh halaman (HTML + CSS + JS)
├── assets/           ← gambar & CV (PDF)
├── css/style.css     ← salinan lama (tidak dimuat halaman)
├── js/script.js      ← salinan lama (tidak dimuat halaman)
├── .gitignore        ← abaikan .vscode/, .vercel/, .env*
└── README.md
```

> Folder `.vercel/` dan `.env*` dibuat oleh Vercel CLI dan **sudah di-ignore** — jangan pernah di-commit.

## 📝 Cara Memperbarui Website

### Saat Git integration belum tersambung (status awal)

Ubah kode di VS Code, lalu jalankan di terminal folder proyek:

```bash
git add .
git commit -m "deskripsi perubahan"
git push
vercel deploy --prod
```

### Setelah Git integration tersambung (recommended)

Cukup:

```bash
git add .
git commit -m "deskripsi perubahan"
git push
```

Vercel akan **deploy otomatis** dalam ~30 detik.

**Menyambungkan Git (satu kali):**
1. Buka https://vercel.com → project **portofolio-fatih** → **Settings → Git**
2. Pilih repo **tvpribadi4k-lab/portopatih**
3. Bila diminta, install **Vercel GitHub App** pada akun/org `tvpribadi4k-lab` → Authorize
4. Selesai — setiap `git push` ke branch `main` otomatis deploy

## 🌐 Custom Domain (opsional)

1. Beli domain (mis. di Niagahoster, Namecheap, dll)
2. Vercel → project → **Settings → Domains** → tambahkan domain
3. Vercel menampilkan 2 record DNS yang harus dibuat di panel domain:
   - **A Record** → `76.76.21.21`
   - **CNAME** → `cname.vercel-dns.com`
4. Tunggu propagasi DNS (beberapa menit – 48 jam), HTTPS terbit otomatis

## 🔒 Catatan Keamanan

- Tidak ada API key/token/password di repository ini
- `.env*` dan `.vercel/` di-ignore oleh Git
- Jangan pernah menaruh kredensial di file yang di-commit

---
*Dibuat dengan HTML, CSS & JavaScript. Hosting: Vercel.*
