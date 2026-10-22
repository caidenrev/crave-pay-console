# Prompt untuk AI agent: halaman Tentang, Cara Kerja, Solusi, dan Dokumentasi Crave Pay

> Salin seluruh isi file ini ke AI agent (Claude Code / Cursor / dsb.) yang bekerja di repo `D:\crave-pay-console`.
> Bagian **"Fakta produk"** adalah satu-satunya sumber kebenaran untuk isi halaman, terutama dokumentasi API.
> Jangan mengarang endpoint, field, kode error, atau angka yang tidak ada di sana.

---

## 1. Peranmu dan tujuan

Kamu adalah frontend engineer di proyek **Crave Pay**, gateway pembayaran QRIS nominal pas untuk toko dan aplikasi di Indonesia.
Tugasmu menambahkan **halaman marketing baru dan dokumentasi developer** di situs `pay.craveservices.my.id`.

Hasil akhir:

1. Halaman baru (rute sendiri, bukan section di landing):
   - `/tentang` — Apa itu Crave Pay
   - `/cara-kerja` — Bagaimana Crave Pay bekerja
   - `/solusi` — Fungsi dan kegunaan Crave Pay (untuk siapa, dipakai untuk apa)
   - `/dokumentasi` — Dokumentasi developer yang komprehensif (dengan sub-halaman, lihat bagian 6)
2. **Menu navbar tidak lagi menunjuk ke `#id` di landing, tetapi mengarah (redirect) ke halaman-halaman di atas.**
3. Semua halaman baru memakai navbar dan footer yang sama dengan landing.
4. `npm run build` lulus, tanpa error console, rapi di ponsel (375px), tablet (768px), dan desktop (1440px).
5. Satu PR ke `main` di repo GitHub `caidenrev/crave-pay-console`.

Bahasa seluruh teks di halaman: **Bahasa Indonesia** yang ramah, jelas, dan tidak berlebihan. Istilah teknis (API key, webhook, token) boleh tetap dalam bahasa Inggris.

---

## 2. Konteks repo (baca dulu sebelum menulis kode)

- Repo: `D:\crave-pay-console` (Vite 5 + React 18.3 + TypeScript 5.6 + Tailwind CSS 4.1 + react-router-dom 6.27 + lucide-react + framer-motion 13).
- Jalankan dev server: `npm run dev` (port **5180**). Build: `npm run build` (menjalankan `tsc -b && vite build`).
- Deploy: Vercel, sudah ada `vercel.json` dengan rewrite SPA (`/(.*) → /index.html`), jadi rute baru otomatis bisa dibuka langsung.
- Rute ada di `src/main.tsx` (`<Routes>`). Halaman di `src/pages/`. Halaman landing: `src/pages/Landing.tsx`.
- Komponen landing: `src/components/landing/`:
  - `LandingNav.tsx` — navbar landing. **Tautan menunya diubah ke rute** (lihat bagian 3); desainnya tidak perlu diubah.
  - `LandingFooter.tsx`, `CraveLogo.tsx`, `TileGridBackground.tsx`, `HeroSection.tsx`, `AboutSection.tsx`, `FeaturesSection.tsx`, `HowItWorksSection.tsx`, `UseCasesSection.tsx`, `FaqSection.tsx`, `PaymentMethodsSection.tsx`.
- Teks landing ada di `src/content/landing.ts` (termasuk `navItems`). Contoh kode integrasi ada di `src/content/integration.ts`.
- Logo e-wallet: `src/components/brands.tsx` (`WalletLogo`, `WalletIcon`, `QrisLogoWhite`), file di `public/brands/logo/*.png` dan `public/brands/icon/*.png`.
- Ikon brand Crave Pay: `BrandLogoIcon` di `src/components/art.tsx`.
- Kartu bayar (untuk ilustrasi/demo): `src/components/checkout/QrisCheckout.tsx`; halaman demo publik: `/pay/demo`.
- Komponen kode dengan tombol salin ada di `src/components/dashboard/ui.tsx` (`CodeBlock`). Boleh dipakai ulang, atau buat versi untuk halaman marketing dengan gaya yang sama.

### Gaya kode yang harus diikuti
- Import relatif (repo ini **tidak** memakai alias `@/`).
- Tailwind langsung di `className`, warna hex arbitrer seperti yang sudah ada (`text-[#0F172A]`, `bg-[#2D3FE7]`, dst.).
- Font: `"Plus Jakarta Sans"` (sudah dimuat di `index.html`), font kode: `JetBrains Mono`.
- Komentar kode dalam Bahasa Indonesia, singkat dan berguna.
- Jangan menambah dependensi baru kecuali benar-benar perlu. **Jangan** pasang library dokumentasi/MDX/syntax highlighter besar; cukup komponen React + data TypeScript. Kalau butuh pewarnaan sintaks, buat yang ringan sendiri atau tampilkan kode tanpa warna (seperti `CodeBlock` sekarang).
- Jangan mengubah dashboard (`src/components/dashboard/**`, `src/pages/Dashboard.tsx`), halaman bayar (`/i/:token`), atau gateway (repo lain). Pekerjaan ini murni frontend marketing.

### Palet & gaya visual (ikuti landing yang ada)
| Peran | Warna |
|---|---|
| Teks utama | `#0F172A` |
| Teks sekunder | `#475569` / `#64748B` |
| Latar halaman | `#FFFFFF`, latar hero `#F1F4FA` (dengan `TileGridBackground variant="light"`) |
| Navy brand | `#16325B` (tombol utama landing, footer `bg-[#16325B]`) |
| Biru muda aksen | `#8EC5FF` |
| Biru dashboard / aksen nomor nav | `#2D3FE7` |
| Kartu | putih, `rounded-[22px]`–`rounded-[28px]`, border `#E2E8F0`/`gray-100`, bayangan lembut |

Tipografi judul besar mengikuti hero landing (`font-semibold`, `tracking-[-0.03em]`). Section memakai `max-w-[1160px]`–`max-w-[1220px] mx-auto px-6 sm:px-10`.

---

## 3. Perubahan navigasi

### 3.1 Data navigasi (`src/content/landing.ts`)
Ganti `navItems` jadi rute, contoh:

```ts
export interface NavItem { label: string; to: string }
export const navItems: NavItem[] = [
  { label: "Beranda", to: "/" },
  { label: "Tentang", to: "/tentang" },
  { label: "Cara Kerja", to: "/cara-kerja" },
  { label: "Solusi", to: "/solusi" },
  { label: "Dokumentasi", to: "/dokumentasi" },
];
```

Perbarui semua pemakai `navItems` (`LandingNav.tsx`, `LandingFooter.tsx`). FAQ tetap section di landing (boleh juga ditautkan dari footer sebagai `/#faq`).

### 3.2 Fungsi menu navbar (`LandingNav.tsx`)
Yang diubah hanya **fungsi tautannya**; tampilan navbar biarkan seperti sekarang.
- Tiap menu (desktop dan ponsel) memakai `<Link to=...>` dari react-router dan **mengarah ke halaman barunya**, bukan melompat ke section `#id` di landing.
- **Menu aktif** ditentukan dari `useLocation().pathname`: `/` hanya cocok persis; rute lain cocok bila `pathname === to || pathname.startsWith(to + "/")` (jadi `/dokumentasi/webhook` mengaktifkan "Dokumentasi"). Logika aktif lama yang berbasis posisi section dihapus.
- Logo (`CraveLogo`) menaut ke `/` (ubah dari `href="#home"`).
- Menu ponsel menutup sendiri setelah pindah halaman.
- Teks navbar harus tetap terbaca di hero halaman baru (semua hero halaman baru berlatar terang seperti landing).

### 3.3 Layout bersama untuk halaman baru
Buat `src/components/marketing/MarketingLayout.tsx`:
- Berisi `LandingNav` (di dalam area atas), `children`, lalu `LandingFooter`.
- Saat pindah halaman, tampilan mulai dari **atas halaman** (kecuali URL punya `#hash`, lompat ke elemen itu).
- Set `document.title` dan `<meta name="description">` per halaman (buat hook kecil `usePageMeta(title, description)`; tidak perlu library).

Pakai layout ini untuk `/tentang`, `/cara-kerja`, `/solusi`, `/dokumentasi/*`. Landing `/` tidak perlu diubah selain tautan navbarnya.

Rute di `src/main.tsx` (sebelum rute `*`):
```tsx
<Route path="/tentang" element={<AboutPage />} />
<Route path="/cara-kerja" element={<HowItWorksPage />} />
<Route path="/solusi" element={<SolutionsPage />} />
<Route path="/dokumentasi" element={<DocsPage />} />
<Route path="/dokumentasi/:slug" element={<DocsPage />} />
```
Gunakan `React.lazy` + `Suspense` untuk halaman dokumentasi supaya bundle landing tidak membengkak.

### 3.4 Tautan lain yang perlu disesuaikan
- `LandingFooter.tsx`: kolom "Halaman" memakai `navItems` baru (pakai `Link`). Tautan `#home` di footer → `/`.
- Section landing yang punya tombol "Lihat Panduan" / "Pelajari lebih lanjut" → arahkan ke halaman baru yang relevan (`/cara-kerja`, `/dokumentasi/mulai-cepat`, dst.).
- Kartu "Sambungkan aplikasimu dalam 10 menit" di dashboard **tidak** diubah (di luar cakupan).

---

## 4. Komponen bersama halaman marketing

Buat di `src/components/marketing/`:
- `PageHero` — eyebrow kecil, judul besar, subjudul, 1–2 tombol (primer navy `#16325B`, sekunder outline), latar `#F1F4FA` + `TileGridBackground`.
- `Section` — pembungkus section dengan judul, deskripsi, dan isi; varian latar putih / `#F8FAFC` / navy.
- `FeatureCard`, `StepCard` (nomor besar "01" seperti nav), `StatBox`, `CtaBanner` (ajakan "Minta akses" + "Coba di sandbox").
- Boleh animasi masuk halus (framer-motion `whileInView`, `viewport={{ once: true }}`), matikan bila `prefers-reduced-motion`.

---

## 5. Isi halaman marketing

Tulis teks sendiri berdasarkan **Fakta produk** (bagian 7). Gunakan kerangka berikut.

### 5.1 `/tentang` — Apa itu Crave Pay
1. Hero: "Gateway QRIS nominal pas untuk toko & aplikasimu".
2. Masalah yang diselesaikan: QRIS statis membuat kasir/pemilik harus cek mutasi satu per satu, nominal bisa salah, tidak ada notifikasi otomatis ke aplikasi.
3. Solusi Crave Pay: QR dinamis dengan nominal pas per tagihan, pembayaran terdeteksi otomatis, webhook ke aplikasi, dana langsung ke ShopeePay merchant (Crave Pay tidak menahan dana).
4. Siapa di balik Crave Pay: bagian dari **Crave Services**, bersama **Crave POS** dan **Crave Event**; lahir dari kebutuhan kasir Crave POS.
5. Prinsip: aman sejak awal (sesi Shopee terenkripsi, API key disimpan sebagai hash, OTP tidak disimpan), sederhana, tanpa potongan per transaksi dari Crave Pay (lihat fakta: "Rp0 potongan per transaksi" di hero landing).
6. Metode bayar pelanggan: semua e-wallet & m-banking pendukung QRIS (pakai `WalletLogo` untuk QRIS, GoPay, OVO, DANA, ShopeePay).
7. CTA: Minta akses / Lihat dokumentasi.

### 5.2 `/cara-kerja` — Bagaimana Crave Pay bekerja
1. Hero singkat.
2. **Diagram alur** (buat dengan HTML/SVG + Tailwind, bukan gambar): Aplikasimu → (secret key) Crave Pay membuat tagihan & QR → Pelanggan scan dari e-wallet → Dana masuk ke ShopeePay merchant → Crave Pay mendeteksi pembayaran dari mutasi merchant → status `paid` + webhook ke aplikasimu.
3. Langkah memulai (StepCard bernomor):
   1. Minta akses & masuk console.
   2. Hubungkan merchant ShopeePay (login Shopee Partner + OTP) dan atur QRIS statis.
   3. Buat aplikasi & API key (secret key di server, client key di browser). Mulai dengan **mode test** bila ingin mencoba dulu.
   4. Buat tagihan dari server, tampilkan popup/halaman bayar.
   5. Terima webhook / cek status, tandai pesanan lunas.
4. Penjelasan **deteksi pembayaran** (tanpa membuka detail internal yang tidak perlu): pembayaran dicocokkan dari mutasi ShopeePay merchant berdasarkan nominal dan rentang waktu tagihan; satu transaksi hanya bisa melunasi satu tagihan; tagihan yang tidak dibayar kedaluwarsa otomatis.
5. Siklus hidup tagihan: `pending` → `paid` atau `expired` (diagram status).
6. Tiga cara menampilkan pembayaran: popup (`checkout.js`), halaman bayar (`redirect_url`), atau tampilkan sendiri QR dari `qris_string` / `qris_image_base64`.
7. Keamanan: daftar singkat (fakta bagian 7.9).
8. CTA ke `/dokumentasi/mulai-cepat`.

### 5.3 `/solusi` — Fungsi & kegunaan
1. Hero: "Satu gateway untuk semua tempat kamu menerima QRIS".
2. Kartu kasus pakai (sesuaikan dengan `UseCasesSection` yang ada): kasir/POS, toko online & checkout web, aplikasi booking/reservasi, tagihan & invoice manual, event & tiket, SaaS dengan banyak klien (satu organisasi banyak merchant, banyak aplikasi per merchant).
3. Fitur console (dashboard) yang relevan bagi pemilik usaha: banyak merchant & aplikasi, mode test/sandbox, tampilan checkout (warna brand, terang/gelap), tim dengan peran (Owner/Admin/Developer/Viewer), log webhook + kirim ulang, ekspor transaksi CSV, notifikasi email saat merchant terputus.
4. Perbandingan singkat "QRIS statis biasa vs Crave Pay" (tabel 2 kolom).
5. FAQ ringkas khusus solusi (3–5 pertanyaan) + CTA.

---

## 6. Dokumentasi developer (`/dokumentasi`)

### 6.1 Tata letak
- Desktop: **sidebar kiri** (daftar halaman, dikelompokkan), **konten tengah**, **daftar isi kanan** (heading `h2`/`h3` halaman aktif, sorot heading yang sedang dibaca). Ponsel: sidebar jadi tombol "Menu dokumentasi" (drawer), daftar isi disembunyikan.
- Tiap halaman dokumentasi = satu `slug` (`/dokumentasi/:slug`); `/dokumentasi` menampilkan halaman "Pengenalan".
- Heading punya `id` (slug teks) dan ikon tautan "#" untuk menyalin tautan; daftar isi melompat ke heading itu (beri jarak supaya heading tidak tertutup navbar, mis. `scroll-margin-top`).
- Tombol "Sebelumnya / Berikutnya" di bawah tiap halaman.
- Kotak kode: label bahasa, tombol salin, dan tab bila ada beberapa bahasa (cURL / Node.js / PHP).
- Callout: `info`, `peringatan`, `bahaya` (mis. "jangan taruh secret key di browser").
- Kotak pencarian sederhana di sidebar (filter judul & heading di sisi klien; tidak perlu backend).
- Simpan konten dokumentasi sebagai **data/komponen TypeScript** di `src/content/docs/` (satu file per halaman), bukan dikodekan langsung di komponen layout.

### 6.2 Daftar halaman dokumentasi (slug → isi)
**Memulai**
1. `pengenalan` — apa yang bisa dilakukan API, konsep singkat, tautan ke mulai cepat.
2. `mulai-cepat` — dari nol sampai tagihan pertama lunas dalam mode test: minta akses → buat aplikasi test (boleh pakai merchant **Sandbox**) → `POST /invoices` → buka `redirect_url` → `POST /invoices/{id}/simulate` → terima webhook.
3. `konsep` — organisasi, merchant (dan merchant sandbox), aplikasi, secret key, client key, token checkout, tagihan, mode live/test, webhook.

**Integrasi**
4. `autentikasi` — header `Authorization: Bearer <secret key>`; prefix key; client key hanya untuk browser; rotasi key dari console; key yang dirotasi langsung tidak berlaku.
5. `membuat-tagihan` — `POST /api/v2/invoices`, aturan field, idempotensi `order_id`, contoh respons lengkap.
6. `cek-status` — `GET /api/v2/invoices/{id}`, polling (mis. tiap 3 detik), field `warning`.
7. `popup-checkout` — `checkout.js` + `CravePay.open(token, { onSuccess, onExpired, onClose })`, alur server → token → browser.
8. `halaman-bayar` — `redirect_url`, redirect 303 dari server.
9. `qr-sendiri` — menampilkan QR sendiri dari `qris_string` atau `qris_image_base64`.
10. `webhook` — event, header, payload, verifikasi tanda tangan (Node.js dan PHP), percobaan ulang, idempotensi (pakai `X-CravePay-Event-Id`), balas 2xx cepat, log & kirim ulang di console.
11. `mode-test` — key test, QR palsu, simulasi, sandbox, perbedaan dengan live.

**Referensi**
12. `referensi-api` — semua endpoint publik dalam tabel + detail request/response.
13. `kode-error` — tabel kode error.
14. `batasan` — batas nominal, masa berlaku, panjang field, dll.
15. `keamanan` — praktik terbaik.
16. `pertanyaan-umum` — troubleshooting (merchant terputus, tagihan tidak lunas padahal sudah bayar, webhook gagal, dsb.).

### 6.3 Contoh kode
- Gunakan `https://crave-payment-services-57oz.vercel.app/api/v2` sebagai base URL (ambil dari `GATEWAY_API` di `src/content/integration.ts`, jangan ditulis berulang).
- Contoh Node.js (fetch, Express) dan cURL wajib; PHP untuk verifikasi webhook.
- Nominal selalu diambil dari database pesanan di server, tidak pernah dari browser.

---

## 7. Fakta produk (sumber kebenaran — jangan menyimpang)

### 7.1 Umum
- Domain console & halaman bayar: `https://pay.craveservices.my.id`. Base URL API: `https://crave-payment-services-57oz.vercel.app/api/v2`.
- Akses console hanya lewat undangan / persetujuan permintaan akses (`/minta-akses`). Pemohon yang disetujui mendapat **organisasi sendiri** sebagai Owner.
- Merchant saat ini: **ShopeePay** (login Shopee Partner + OTP via WhatsApp/SMS). GoPay, DANA, OVO **belum** tersedia sebagai merchant (pelanggan tetap bisa membayar dari aplikasi apa pun yang mendukung QRIS).
- Dana pelanggan masuk langsung ke ShopeePay merchant; Crave Pay tidak menampung dana.
- Merchant live butuh **QRIS statis** toko (diatur di console) untuk membuat QR dinamis bernominal.
- Peran tim: **Owner** (semua akses), **Admin** (merchant, API key, anggota kecuali owner), **Developer** (API key & webhook, lihat data), **Viewer** (hanya melihat).

### 7.2 Key
| Jenis | Prefix | Dipakai di | Catatan |
|---|---|---|---|
| Secret key live | `pgk_` | server | ditampilkan sekali; gateway hanya menyimpan hash |
| Secret key test | `pgk_test_` | server | untuk mode test |
| Client key live | `pgk_pub_` | browser (`checkout.js`) | publik, bisa dilihat lagi di console |
| Client key test | `pgk_pub_test_` | browser | |
| Secret webhook | `whsec_` | server penerima webhook | ditampilkan sekali saat URL webhook diatur |
| Token checkout | `ctk_` | dikembalikan saat membuat tagihan | satu token per tagihan |

Kirim secret key dengan header `Authorization: Bearer <secret key>`.

### 7.3 Endpoint publik
**`POST /api/v2/invoices`** — buat tagihan (secret key).
Request JSON:
| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| `order_id` | string | ya | 1–100 karakter; unik per aplikasi |
| `amount` | integer (Rupiah) | ya | 1 – 100.000.000 |
| `expires_in_minutes` | integer | tidak | 1–60, bawaan **10** |

- Respons **201** (baru) atau **200** (order_id sama sudah ada dengan nominal sama → tagihan lama dikembalikan, idempotent). `order_id` sama dengan nominal berbeda → **409 `ORDER_EXISTS`**.
- Field respons: `id` (`inv_…`), `order_id`, `amount`, `status` (`pending`), `qris_string`, `qris_image_base64` (data URL PNG), `created_at`, `expires_at`, `mode` (`live`/`test`), `token` (`ctk_…`), `redirect_url` (`https://pay.craveservices.my.id/i/{token}?ck={client_key}`), dan kadang `warning` (`CHECKOUT_TOKEN_UNAVAILABLE` / `CLIENT_KEY_MISSING`).
- Live: merchant harus terhubung (`503 MERCHANT_DISCONNECTED`) dan punya QRIS statis (`503 QRIS_NOT_SET`).

**`GET /api/v2/invoices/{id}`** — status tagihan (secret key aplikasi pemilik tagihan).
- `status`: `pending` | `paid` | `expired`. Bila `paid`: `paid_at`, `transaction_id`, `payment_type`.
- Saat `pending` dan Shopee sedang tidak bisa dicek, respons tetap 200 dengan `warning`: `MERCHANT_DISCONNECTED`, `SHOPEE_UNAVAILABLE`, atau `SESSION_INVALID`. Coba lagi nanti.
- Tagihan tidak dikenal → 404 `NOT_FOUND`.

**`GET /api/v2/merchant`** — info merchant aplikasi: `{ "merchant": { "name", "status", "static_qris_set" } }`.

**`POST /api/v2/invoices/{id}/simulate`** — hanya **secret key test**. Body `{ "status": "paid" | "expired" }` (bawaan `paid`). Hasil lunas: `transaction_id` berawalan `TEST`, `payment_type` = `SIMULATED`. Key live → 403 `LIVE_MODE`; tagihan bukan pending → 409 `NOT_PENDING`.

`GET /api/v2/checkout/{token}` dipakai internal oleh popup/halaman bayar (header `X-Client-Key`); cukup disebut, tidak perlu dijelaskan sebagai API yang dipanggil developer.

### 7.4 Format error
Semua error: `{ "success": false, "code": "KODE", "error": "Pesan dalam bahasa Indonesia" }`.
Kode yang perlu didokumentasikan: `UNAUTHORIZED` (401, key kosong/salah), `INVALID_JSON` (400), `INVALID` (400, validasi field), `ORDER_EXISTS` (409), `MERCHANT_DISCONNECTED` (503), `QRIS_NOT_SET` (503), `NOT_FOUND` (404), `LIVE_MODE` (403), `NOT_PENDING` (409), `QRIS_ERROR` (500), `STORE_ERROR` (500, coba lagi).

### 7.5 Mode test
- Aplikasi mode test tidak pernah mengecek Shopee, tidak butuh merchant terhubung atau QRIS statis.
- QR test berisi teks `CRAVEPAY-TEST|…` yang **tidak bisa dibayar** (aman discan).
- Lunas/kedaluwarsa hanya lewat simulasi (API di atas atau tombol di console). Tagihan test tetap kedaluwarsa otomatis.
- Webhook tetap terkirim, payload membawa `"mode": "test"`.
- Bisa memakai merchant **Sandbox** (dibuat otomatis per organisasi) sehingga bisa dicoba sebelum menghubungkan ShopeePay. Sandbox hanya untuk aplikasi test.
- Halaman bayar menampilkan pita "MODE TEST".

### 7.6 Checkout popup (`checkout.js`)
```html
<script src="https://pay.craveservices.my.id/checkout.js" data-client-key="pgk_pub_..."></script>
<script>
  // token didapat dari server-mu (hasil POST /invoices), bukan dibuat di browser
  CravePay.open(token, {
    onSuccess: (result) => {},  // hanya untuk tampilan; konfirmasi lunas tetap dari webhook/server
    onExpired: (result) => {},
    onClose: () => {},
  });
</script>
```
- Popup berjalan di iframe dari domain Crave Pay. `CravePay.open` melempar error bila `data-client-key` atau token kosong.
- Tampilan popup mengikuti tema merchant (diatur di console: warna brand, terang/gelap, sudut, elemen tampil). Di ponsel tampil layar penuh, di tablet/desktop berupa kartu di tengah.
- Alur pembayaran di popup: pilih metode (QRIS / GoPay / OVO / DANA / ShopeePay — semuanya membayar lewat QR yang sama, hanya petunjuknya berbeda) → kartu QRIS dengan hitung mundur, tombol Bagikan & Unduh QR.

### 7.7 Halaman bayar (redirect)
- Arahkan pelanggan ke `redirect_url` dari respons pembuatan tagihan (mis. `res.redirect(303, redirect_url)`).
- Token tetap bisa dibuka sampai 1 jam setelah tagihan kedaluwarsa (untuk menampilkan status akhir).

### 7.8 Webhook
- Diatur per aplikasi di console (URL harus **https** ke alamat publik; localhost/IP privat ditolak).
- Event: `invoice.paid`, `invoice.expired`, dan `ping` (dikirim dari tombol uji di console, data `{ "app_id" }`).
- Header: `Content-Type: application/json`, `User-Agent: CravePay-Webhooks/1`, `X-CravePay-Event` (jenis event), `X-CravePay-Event-Id` (`evt_…`, unik; pakai untuk idempotensi), `X-CravePay-Signature`.
- Body:
  ```json
  {
    "id": "evt_...",
    "type": "invoice.paid",
    "created_at": "2026-10-21T09:00:00Z",
    "data": {
      "id": "inv_...", "order_id": "INV-1029", "amount": 25000, "status": "paid",
      "created_at": "...", "expires_at": "...", "mode": "live",
      "paid_at": "...", "transaction_id": "...", "payment_type": "..."
    }
  }
  ```
  `paid_at`, `transaction_id`, `payment_type` hanya ada bila lunas. **Perhatikan: data tagihan ada di `body.data`**, bukan di root body.
- Tanda tangan: `X-CravePay-Signature: t=<unix detik>,v1=<hex>` dengan `v1 = HMAC-SHA256(secret_webhook, "<t>.<raw body>")`. Secret dipakai apa adanya, termasuk awalan `whsec_`. Verifikasi dengan raw body (sebelum di-parse), bandingkan dengan perbandingan waktu-konstan, dan tolak bila `t` terlalu lama (mis. > 5 menit).
- Hanya balasan **2xx** dianggap berhasil; redirect tidak diikuti; batas waktu kirim beberapa detik — balas cepat lalu proses di belakang.
- Percobaan ulang otomatis bila gagal: setelah 1 menit, 5 menit, 15 menit, 30 menit, 1 jam, 3 jam, 6 jam, 12 jam, lalu ditandai gagal (±1 hari total).
- Satu event per (tagihan, jenis event) — tidak dikirim dobel oleh gateway, tetapi kiriman ulang manual/otomatis bisa sampai lebih dari sekali, jadi penerima harus idempotent.
- Console: menu ⋯ aplikasi → **Log webhook** (50 event terbaru, kode HTTP terakhir, error, payload) dan **Kirim ulang sekarang**.
- Pengecekan status berjalan otomatis tiap menit di server, jadi webhook tetap terkirim walau tidak ada yang membuka popup.

### 7.9 Keamanan (untuk halaman cara kerja & dokumentasi)
- Secret key hanya di server (env, mis. `CRAVEPAY_SECRET_KEY`); gateway hanya menyimpan hash secret key.
- Client key aman di browser, hanya bisa membuka tagihan lewat token milik aplikasinya.
- Sesi Shopee merchant disimpan terenkripsi; password Shopee & OTP tidak disimpan.
- Nominal tagihan selalu dari server/database, bukan dari browser.
- Percayai webhook bertanda tangan atau cek status dari server; jangan percaya `onSuccess` di browser untuk menandai lunas.
- Bila sesi Shopee merchant habis, tagihan baru live ditolak sampai login ulang OTP; owner & admin mendapat email.

### 7.10 Batasan ringkas
- `amount` 1 – 100.000.000; `order_id` ≤ 100 karakter; `expires_in_minutes` 1–60 (bawaan 10).
- Webhook URL ≤ 500 karakter, https, publik.
- Maks. 10 organisasi milik sendiri per pengguna.

### 7.11 Ketidaksesuaian yang sudah diketahui (perbaiki sambil jalan)
Di `src/content/integration.ts`:
- Komentar `// pgk_live_…` salah; secret key live berawalan `pgk_` (test: `pgk_test_`).
- `WEBHOOK_SERVER` membaca `req.body.order_id` / `req.body.status`, padahal payload asli ada di `req.body.data.order_id` / `req.body.data.status`, dan contohnya belum memverifikasi tanda tangan. Perbaiki contoh itu (dipakai juga di halaman Tampilan Checkout di dashboard; perubahan teks contoh boleh).

Contoh verifikasi Node.js yang benar (boleh dipakai di dokumentasi):
```js
import crypto from "node:crypto";
import express from "express";

app.post("/api/webhooks/crave-pay", express.raw({ type: "application/json" }), (req, res) => {
  const header = req.get("X-CravePay-Signature") || "";
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  const expected = crypto.createHmac("sha256", process.env.CRAVEPAY_WEBHOOK_SECRET).update(`${parts.t}.${req.body}`).digest("hex");
  const got = Buffer.from(parts.v1 || "");
  // panjang dicek dulu: timingSafeEqual melempar error bila panjang berbeda
  const ok = got.length === expected.length && crypto.timingSafeEqual(Buffer.from(expected), got);
  const fresh = Math.abs(Date.now() / 1000 - Number(parts.t)) < 300;
  if (!ok || !fresh) return res.sendStatus(400);

  const event = JSON.parse(req.body.toString());
  res.sendStatus(200); // balas cepat, proses setelahnya
  if (event.type === "invoice.paid") markOrderPaid(event.data.order_id, event.id); // idempotent per event.id
});
```

---

## 8. Kriteria selesai (cek semuanya)
- [ ] `/tentang`, `/cara-kerja`, `/solusi`, `/dokumentasi`, `/dokumentasi/<slug>` (semua slug di 6.2) bisa dibuka langsung dan lewat navbar.
- [ ] Navbar: setiap menu (desktop & ponsel) mengarah ke halamannya; item aktif sesuai halaman (termasuk sub-halaman dokumentasi); logo ke `/`; menu ponsel menutup setelah pindah halaman; tidak ada lagi `href="#..."` di navbar.
- [ ] Footer memakai tautan rute baru.
- [ ] Pindah halaman mulai dari atas; `/dokumentasi/webhook#tanda-tangan` melompat ke heading itu tanpa tertutup navbar.
- [ ] Judul tab & meta description berbeda per halaman.
- [ ] Isi dokumentasi cocok dengan **Fakta produk** (cek ulang endpoint, field, kode error, angka).
- [ ] Contoh kode bisa disalin; contoh webhook memakai `body.data` dan memverifikasi tanda tangan.
- [ ] Rapi di 375px, 768px, 1440px; tidak ada scroll horizontal; sidebar dokumentasi jadi drawer di ponsel.
- [ ] Aksesibel: satu `h1` per halaman, urutan heading benar, tombol/ikon punya label, kontras cukup, fokus keyboard terlihat, animasi hormat `prefers-reduced-motion`.
- [ ] `npm run build` lulus tanpa error TypeScript; tidak ada error di console browser.
- [ ] Dashboard, halaman bayar, dan alur login tidak berubah perilakunya.

## 9. Cara mengerjakan & menyerahkan
1. Buat branch `feat/halaman-marketing-dokumentasi` dari `main`.
2. Kerjakan bertahap dan commit per bagian (tautan navbar & layout → halaman Tentang/Cara Kerja/Solusi → kerangka dokumentasi → isi dokumentasi → perbaikan `integration.ts`). Pesan commit dalam Bahasa Indonesia, format `feat(landing): ...` / `feat(docs): ...` / `fix(...): ...`.
3. Jalankan `npm run dev`, periksa setiap halaman di tiga ukuran layar, lalu `npm run build`.
4. Buka PR ke `main` di `caidenrev/crave-pay-console` dengan ringkasan: halaman yang ditambah, perubahan navbar, cara mengujinya, dan tangkapan layar (desktop + ponsel).
5. Jangan menyentuh repo gateway `crave-payment-services`, jangan mengubah env/secret, jangan push ke `main` langsung.

## 10. Di luar cakupan
- Mengubah desain/animasi navbar dan efek scroll landing (sudah ada; cukup ubah tujuan tautannya).
- Mengubah API/gateway, menambah endpoint, atau menulis backend.
- Blog, multi-bahasa, CMS, pencarian server-side.
- Mengubah dashboard console dan halaman bayar.
