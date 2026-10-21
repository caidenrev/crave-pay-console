# Crave Pay — daftar tugas

Status: ✅ selesai · 🚧 sedang dikerjakan · ⏳ menunggu langkah pemilik akun · ⬜ belum

## Sedang berjalan
1. 🚧 **Mode test / sandbox** (kode selesai, tinggal merge PR gateway lalu console)
   - Aplikasi live/test; key test `pgk_test_…` / `pgk_pub_test_…`
   - Tagihan test: QR palsu, tidak cek Shopee, tidak butuh merchant terhubung
   - Simulasi lunas/kedaluwarsa dari console dan `POST /api/v2/invoices/{id}/simulate`; webhook tetap terkirim (`"mode": "test"`)
   - Halaman bayar menampilkan pita "MODE TEST"; volume dashboard hanya menghitung live
2. ⏳ **Uji coba fitur Tim** (undang → atur password → status Aktif → ganti peran → keluarkan)

## Berikutnya
1. ⬜ **Form permintaan akses di landing page**
   - Nama, email, HP, alasan → email ke founder (Resend) + daftar di console, tombol "Undang" (pakai fitur Tim)
2. ⬜ **Atur tampilan checkout dari console**
   - Warna, logo, nama toko per merchant (gateway sudah mendukung)
3. ⬜ **Log webhook + kirim ulang manual**
   - Daftar pengiriman per aplikasi (status, kode respons, waktu), tombol kirim ulang
4. ⬜ **Hal kecil**
   - "Terakhir dipakai" untuk API key
   - Notifikasi saat sesi merchant terputus
   - Ekspor transaksi ke CSV
   - Pilih / buat organisasi (sekarang otomatis org pertama)
   - Label status merchant "Terputus" (setelah logout) dibedakan dari "Perlu Login"
   - Mode test tanpa merchant sama sekali (sekarang aplikasi test tetap menempel ke merchant org)

## Sudah jalan
- ✅ Login console (Supabase, hanya lewat undangan)
- ✅ Organisasi + peran (owner, admin, developer, viewer)
- ✅ Hubungkan merchant ShopeePay lewat OTP (dua langkah, bisa coba lagi, tidak kena batas 8 detik)
- ✅ API key per merchant: buat, ganti nama, ganti secret/client key, hapus
- ✅ Webhook bertanda tangan (HMAC) + ping uji + pengiriman ulang otomatis (cron)
- ✅ Kelola merchant di tab Merchant: QRIS statis, login ulang, logout, hapus dari organisasi
- ✅ Popup / halaman checkout (client key + token per transaksi)
- ✅ Tim: undang anggota (email Resend bergaya Crave Pay), ganti peran, kirim ulang undangan, keluarkan, keluar
- ✅ Template email Supabase (6 template, bahasa Indonesia) + SMTP Resend + domain terverifikasi

## Beres-beres keamanan (pemilik akun)
- ⬜ Reset password Neon `neondb_owner` (kabari dulu, gateway langsung di-redeploy)
- ⬜ Ganti `CRON_SECRET` (sempat ter-paste di chat) dan perbarui di cron-job.org
- ⬜ Hapus `D:\crave-payment-services\.env.cron.local`
- ⬜ Hapus branch tes di Neon
- ⬜ Hapus project Vercel kedua yang tidak terpakai
