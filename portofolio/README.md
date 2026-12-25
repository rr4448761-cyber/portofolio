# KY-DEV APK Share

Website untuk mengunggah APK dan membagikan tautan unduh unik. Hanya pemilik yang dapat mengunggah; penerima tautan dapat mengunduh tanpa login. Antarmuka tersedia dalam 10 bahasa.

## Hosting gratis di Netlify saja

Website, fungsi login, dan file tersimpan di Netlify menggunakan Netlify Blobs. Tidak perlu akun Cloudflare, R2, kartu akses R2, atau environment variables selain kunci pemilik.

Netlify membatasi request/response fungsi yang tidak di-stream ke 6 MB. Karena file biner dikodekan saat melewati fungsi, ukuran APK dibatasi **4 MiB per file** agar upload dan download tetap di bawah batas platform. Aplikasi APK yang lebih besar tidak dapat diunggah dengan konfigurasi ini.

### Deploy

1. Unggah folder proyek ke repository GitHub/GitLab. Sertakan `netlify.toml`, `netlify/`, `public/`, dan `package.json`; jangan unggah file rahasia.
2. Di Netlify, pilih **Add new site → Import an existing project**, lalu pilih repository tersebut.
3. `netlify.toml` sudah mengatur folder publik dan fungsi. Build command boleh dikosongkan.
4. Di pengaturan Netlify, tambahkan environment variable `UPLOAD_TOKEN` dengan kunci acak minimal 32 byte.
5. Deploy ulang, buka alamat HTTPS yang diberikan Netlify, lalu login menggunakan kunci tersebut.

Untuk membuat kunci pemilik di PowerShell:

```powershell
$bytes = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```

Jangan taruh kunci ini di kode website, repository, atau chat.

Jika sebelumnya sudah mengikuti panduan R2, hapus variabel `R2_*` dari Netlify dan cabut/revoke API token R2 lama di Cloudflare. Kode ini tidak lagi menggunakan R2. Bila ada `MAX_UPLOAD_BYTES` lama yang lebih besar, aplikasi otomatis membatasi unggahan ke 4 MiB; variabel itu juga boleh dihapus.

### Kuota dan biaya

Netlify Free memiliki kuota penggunaan bulanan. Fungsi, bandwidth upload/download, dan deploy dapat memakai kuota itu. Jika habis, fungsi atau situs bisa berhenti sampai kuota diperbarui atau paket diubah. Agar tetap tanpa tagihan, gunakan paket Free dan jangan membeli/aktifkan credit pack atau layanan berbayar. Periksa halaman billing Netlify secara berkala; penggunaan gratis tidak berarti tanpa batas.

## Menjalankan lokal

Gunakan Node.js 20 atau lebih baru:

```powershell
npm install
npm run dev
```

Netlify Dev membuka website di `http://localhost:8888`.

## Catatan file dan privasi

File yang diunggah harus berekstensi `.apk`, tidak lebih dari 4 MiB, dan memiliki signature ZIP yang valid. Pemeriksaan ini tidak memastikan aplikasi bebas malware atau berasal dari penerbit tepercaya. Netlify Blobs menyimpan file secara persisten. Siapa pun yang memiliki tautan unik dapat mengunduh APK tersebut.
