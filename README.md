# Website Profil Kelurahan Sumampir

Website statis menggunakan HTML, CSS, dan JavaScript untuk profil Kelurahan Sumampir, Kecamatan Purwokerto Utara, Kabupaten Banyumas.

## Menjalankan
1. Ekstrak ZIP.
2. Buka folder `profil-kelurahan-sumampir` di Visual Studio Code.
3. Jalankan `index.html` dengan ekstensi Live Server.

## Halaman
- `index.html` — Beranda
- `profil.html` — Profil Kelurahan
- `peta-kecamatan.html` — Peta Kecamatan
- `peta-kelurahan.html` — Peta Kelurahan
- `pemerintahan.html` — Pemerintahan
- `potensi.html` — Potensi Kelurahan
- `galeri.html` — Galeri
- `kontak.html` — Kontak

## Integrasi QGIS nanti
- Ekspor peta kecamatan menggunakan qgis2web (Leaflet), lalu salin semua hasil ekspor ke `maps/kecamatan/`.
- Ekspor peta kelurahan, lalu salin semua hasil ekspor ke `maps/kelurahan/`.
- Setelah hasil ekspor siap, ganti placeholder pada area peta di masing-masing halaman dengan iframe yang mengarah ke `maps/kecamatan/index.html` atau `maps/kelurahan/index.html`.
- Jangan hanya menyalin file HTML; folder `data`, `js`, `css`, `images`, dan resource lain dari hasil ekspor harus ikut disalin.

## Data yang masih perlu dilengkapi
Sejarah, luas wilayah, batas administrasi, kode wilayah, data demografi, nama pejabat, foto, alamat kantor, nomor telepon, email, dan jam pelayanan. Jangan mengisi angka atau identitas yang belum diverifikasi.

## Kustomisasi
- CSS: `assets/css/style.css`
- JavaScript: `assets/js/main.js`
- Isi halaman: masing-masing file HTML di folder utama
- Foto: `assets/images/`
