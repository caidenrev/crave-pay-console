# Crave Pay — daftar tugas

Status: ✅ selesai · 🚧 sedang dikerjakan · ⏳ menunggu langkah pemilik akun · ⬜ belum

## Mulai besok: selesaikan fitur Tim (urut)
1. ⏳ Pasang `SUPABASE_SERVICE_ROLE_KEY` di gateway (jalankan sendiri di `D:\crave-payment-services`, jangan tempel kunci di chat):
   `vercel env add SUPABASE_SERVICE_ROLE_KEY production --sensitive`
2. ⏳ Merge PR gateway [#9](https://github.com/caidenrev/crave-payment-services/pull/9): data org/pengundang/peran di email undangan
3. ⏳ Merge PR console [#10](https://github.com/caidenrev/crave-pay-console/pull/10): tab Tim + template email + logo email
4. ⏳ Pasang SMTP Resend di Supabase (Authentication → Emails → SMTP Settings):
   host `smtp.resend.com`, port `465`, user `resend`, password = API key Resend, pengirim `no-reply@craveservices.my.id`
5. ⏳ Tempel 6 template email ke Supabase (subject + body), panduan di `supabase/email-templates/README.md`
6. ⬜ Uji coba bareng: undang satu email ke tim → cek email masuk → atur password → status jadi "Aktif" → ganti peran → keluarkan

## Berikutnya
1. ⬜ **Mode test / sandbox**
   - API key test, tagihan uji tanpa uang sungguhan, tombol "Simulasikan bayar" (memicu webhook)
2. ⬜ **Form permintaan akses di landing page**
   - Nama, email, HP, alasan → email ke founder (Resend) + daftar di console, tombol "Undang" (pakai fitur Tim)
3. ⬜ **Atur tampilan checkout dari console**
   - Warna, logo, nama toko per merchant (gateway sudah mendukung)
4. ⬜ **Log webhook + kirim ulang manual**
   - Daftar pengiriman per aplikasi (status, kode respons, waktu), tombol kirim ulang
5. ⬜ **Hal kecil**
   - "Terakhir dipakai" untuk API key
   - Notifikasi saat sesi merchant terputus
   - Ekspor transaksi ke CSV
   - Pilih / buat organisasi (sekarang otomatis org pertama)
   - Label status merchant "Terputus" (setelah logout) dibedakan dari "Perlu Login"

## Sudah jalan
- ✅ Login console (Supabase, hanya lewat undangan)
- ✅ Organisasi + peran (owner, admin, developer, viewer)
- ✅ Hubungkan merchant ShopeePay lewat OTP (dua langkah, bisa coba lagi, tidak kena batas 8 detik)
- ✅ API key per merchant: buat, ganti nama, ganti secret/client key, hapus
- ✅ Webhook bertanda tangan (HMAC) + ping uji + pengiriman ulang otomatis (cron)
- ✅ Kelola merchant di tab Merchant: QRIS statis, login ulang, logout, hapus dari organisasi
- ✅ Popup / halaman checkout (client key + token per transaksi)
- 🚧 Tim: undang anggota, ganti peran, kirim ulang undangan, keluarkan, keluar (kode selesai, tinggal langkah 1–6 di atas)

## Beres-beres keamanan (pemilik akun)
- ⬜ Reset password Neon `neondb_owner` (kabari dulu, gateway langsung di-redeploy)
- ⬜ Ganti `CRON_SECRET` (sempat ter-paste di chat) dan perbarui di cron-job.org
- ⬜ Hapus `D:\crave-payment-services\.env.cron.local`
- ⬜ Hapus branch tes di Neon
- ⬜ Hapus project Vercel kedua yang tidak terpakai
