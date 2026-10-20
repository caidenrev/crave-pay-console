# Crave Pay — daftar tugas

Status: ✅ selesai · 🚧 sedang dikerjakan · ⬜ belum

## Sudah jalan
- ✅ Login console (Supabase, hanya lewat undangan)
- ✅ Organisasi + peran (owner, admin, developer, viewer) di gateway
- ✅ Hubungkan merchant ShopeePay lewat OTP (dua langkah, bisa coba lagi)
- ✅ API key per merchant: buat, ganti nama, ganti secret/client key, hapus
- ✅ Webhook bertanda tangan (HMAC) + ping uji + pengiriman ulang otomatis (cron)
- ✅ Kelola merchant: QRIS statis, login ulang, logout, hapus dari organisasi
- ✅ Popup / halaman checkout (client key + token per transaksi)

## Berikutnya
1. 🚧 **Undang anggota tim + halaman Team**
   - Undang lewat email (link sekali pakai), pilih peran
   - Daftar anggota: status (diundang / aktif), ganti peran, keluarkan, kirim ulang undangan
   - Butuh: `SUPABASE_SERVICE_ROLE_KEY` di env gateway (Vercel), SMTP Resend di Supabase (supaya email tidak kena batas kirim)
2. ⬜ **Mode test / sandbox**
   - API key test, tagihan uji tanpa uang sungguhan, tombol "Simulasikan bayar" (memicu webhook)
3. ⬜ **Form permintaan akses di landing page**
   - Nama, email, HP, alasan → email ke founder (Resend) + daftar di console, tombol "Undang"
4. ⬜ **Atur tampilan checkout dari console**
   - Warna, logo, nama toko per merchant (gateway sudah mendukung)
5. ⬜ **Log webhook + kirim ulang manual**
   - Daftar pengiriman per aplikasi (status, kode respons, waktu), tombol kirim ulang
6. ⬜ **Hal kecil**
   - "Terakhir dipakai" untuk API key
   - Notifikasi saat sesi merchant terputus
   - Ekspor transaksi ke CSV
   - Pilih / buat organisasi (sekarang otomatis org pertama)

## Beres-beres (dikerjakan pemilik akun)
- ⬜ Reset password Neon `neondb_owner` (kabari dulu, gateway langsung di-redeploy)
- ⬜ Ganti `CRON_SECRET` (sempat ter-paste di chat) dan perbarui di cron-job.org
- ⬜ Hapus `D:\crave-payment-services\.env.cron.local`
- ⬜ Hapus branch tes di Neon
- ⬜ Hapus project Vercel kedua yang tidak terpakai
