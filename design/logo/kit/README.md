# Crave Pay — Panduan Logo

## 1. Logo

**Ide:** huruf C yang dibentuk dari pola sudut kode QR (*finder pattern*). Satu tanda yang langsung mengingatkan pada QRIS
tanpa harus menggambar kode QR utuh. Nama konsepnya: **Pindai**.

| Versi | File | Pakai untuk |
|---|---|---|
| Horizontal (utama) | `master/crave-pay-horizontal-*.svg` | header situs, dashboard, email, dokumen |
| Bertumpuk | `master/crave-pay-stacked-*.svg` | ruang sempit-tinggi, halaman login, stiker |
| Simbol | `master/crave-pay-symbol-*.svg` | avatar, ikon aplikasi, cap kecil |
| Wordmark saja | `master/crave-pay-wordmark-*.svg` | kalau simbol sudah tampil di dekatnya |
| Simbol kecil | `master/crave-pay-symbol-small.svg` | khusus ≤ 32 px (favicon, tab browser) |

Akhiran warna: `-color` (simbol biru + tulisan tinta, versi utama), `-ink`, `-blue`, `-white` (untuk latar gelap; bentuknya
sudah ditipiskan sedikit supaya tidak terlihat lebih tebal).

## 2. Jarak aman

Sisakan ruang kosong minimal **1 × inti kotak** (kotak kecil di tengah simbol, = ¼ tinggi simbol) di semua sisi logo.
Jarak ini ikut membesar/mengecil bersama logo. Jarak antara simbol dan tulisan di versi horizontal dan bertumpuk juga
1 × inti kotak; jangan diubah.

## 3. Ukuran minimum

| Versi | Layar | Cetak |
|---|---|---|
| Horizontal | 96 px lebar | 25 mm lebar |
| Bertumpuk | 64 px lebar | 18 mm lebar |
| Simbol | 24 px (di bawahnya pakai `symbol-small`) | 6 mm |
| Simbol kecil | 16 px | 4 mm |

## 4. Warna

| Nama | HEX | RGB | CMYK (perkiraan) | Kontras dgn putih |
|---|---|---|---|---|
| Biru Crave | `#2D3FE7` | 45 63 231 | 81 73 0 9 | 7.1 : 1 (lolos AA & AAA teks besar) |
| Tinta | `#0F172A` | 15 23 42 | 64 45 0 84 | 17.9 : 1 |
| Putih | `#FFFFFF` | 255 255 255 | 0 0 0 0 | — |

Pantone: belum ditetapkan. Untuk cetak spot, cocokkan `#2D3FE7` dengan buku Pantone fisik (kandidat terdekat ada di
keluarga 2728 C / 2736 C), lalu catat di sini.

**Kombinasi yang boleh:** versi `-color` di atas putih atau `#F3F6FA` · putih di atas Biru Crave · putih di atas Tinta ·
tinta di atas putih. **Hindari** Biru Crave di atas Tinta (kontras hanya 2.5 : 1).

## 5. Tipografi

- Wordmark: **Plus Jakarta Sans**, ketebalan 750, spasi huruf −1.2 %, sudah diubah jadi path (tidak butuh font terpasang).
- Font UI & teks: Plus Jakarta Sans (sudah dipakai di console) · kode: JetBrains Mono.
- Lisensi: SIL Open Font License 1.1, boleh dipakai untuk logo (`font/PlusJakartaSans-OFL.txt`).

## 6. Jangan

Jangan ditarik/dipenyetkan · jangan diputar · jangan diwarnai di luar palet · jangan diberi bayangan, garis tepi, atau
gradien · jangan menutup bukaan C (jadinya kotak-dalam-kotak dan mirip logo lain) · jangan mengubah ukuran atau posisi
simbol terhadap tulisan · jangan mengetik ulang "Crave Pay" dengan font — pakai file wordmark · di atas foto ramai, taruh
logo di dalam kotak putih atau biru.

## 7. Isi folder

| Folder | Isi |
|---|---|
| `master/` | semua SVG asli (simbol, horizontal, bertumpuk, wordmark × warna) |
| `png/` | PNG lebar 1200 px untuk dokumen & presentasi |
| `web/` | `favicon.ico`, `favicon.svg`, PNG 16/32/48/180/192/512, `maskable-512.png`, `site.webmanifest`, `head-snippet.html` |
| `board/` | papan presentasi (`board.html`) + slide PNG dengan mockup |
| `font/` | lisensi font |
| `source/` | script Python pembuat geometri (untuk revisi presisi) |

**Pasang di web:** salin isi `web/` ke `public/`, lalu tempel `web/head-snippet.html` ke `<head>` di `index.html`.

## 8. Catatan

- Logo **Square** (perusahaan pembayaran) juga memakai kotak bulat dengan kotak di dalam. Bukaan C di sini adalah pembeda
  utamanya, jadi jangan pernah ditutup. Lakukan pengecekan merek dagang (PDKI/DJKI dan reverse image search) sebelum
  didaftarkan.
- Hasil tes: lolos audit SVG (100/100 simbol), terbaca di 16/24/32 px, versi satu warna dan versi terbalik dicek.
