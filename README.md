# UTS Pemrograman Web - Project

Struktur:
- index.html (Login Page)
- dashboard.html (Dashboard Page)
- products.html (Product List)
- css/style.css
- js/script.js

## Cara pakai
1. Buka `index.html` di browser (atau deploy ke GitHub Pages).
2. Isi email (format email) dan password (NIM) — tidak ada validasi backend, hanya simulasi.
3. Setelah login, akan diarahkan ke `dashboard.html`.
4. Tombol "Lihat Data Produk" -> `products.html` menampilkan tabel produk.
5. Di tabel: Edit menampilkan alert, Delete meminta konfirmasi lalu menghapus baris (DOM + localStorage).

## GitHub Pages
- Buat repo baru, beri nama: `uts-nama-nim` (misal `uts-jamal-230501234`)
- Upload semua file ke repo.
- Aktifkan GitHub Pages (Settings → Pages → branch `main` / `gh-pages`) dan gunakan root folder.
- Halaman utama (`index.html`) akan bisa diakses di:
  `https://<username>.github.io/uts-nama-nim/`

## Catatan teknis
- Data produk disimpan di `localStorage` dengan key `uts_products`.
- Ringkasan ada di `uts_summary`.
- Kode hanya menggunakan HTML/CSS/JS (vanilla).
