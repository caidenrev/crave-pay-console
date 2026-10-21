# Crave Pay — daftar tugas

Status: ✅ selesai · 🚧 sedang dikerjakan · ⏳ menunggu langkah pemilik akun · ⬜ belum

## Sedang berjalan
1. 🚧 **Form permintaan akses** (kode selesai, tinggal merge PR gateway lalu console)
   - Halaman `/minta-akses` (tombol "Mulai Sekarang" & "Minta akses" mengarah ke sini)
   - Email pemberitahuan ke founder lewat Resend → butuh `RESEND_API_KEY` di env gateway
   - Tab Tim: daftar Menunggu / Disetujui / Ditolak; setujui = organisasi baru milik pemohon + undangan owner
2. ⏳ **Uji coba fitur Tim** (undang → atur password → status Aktif → ganti peran → keluarkan)
3. ⏳ **Uji coba mode test dengan gateway asli** (buat aplikasi test → tagihan uji → simulasi → webhook masuk)

## Berikutnya
1. ⬜ **Atur tampilan checkout dari console**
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
   - Pilih organisasi di console (pemohon yang disetujui bisa punya lebih dari satu org)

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
- ✅ Mode test / sandbox: key `pgk_test_…`, QR palsu, simulasi lunas/kedaluwarsa + webhook, pita "MODE TEST"

## Beres-beres keamanan (pemilik akun)
- ⬜ Reset password Neon `neondb_owner` (kabari dulu, gateway langsung di-redeploy)
- ⬜ Ganti `CRON_SECRET` (sempat ter-paste di chat) dan perbarui di cron-job.org
- ⬜ Hapus `D:\crave-payment-services\.env.cron.local`
- ⬜ Hapus branch tes di Neon
- ⬜ Hapus project Vercel kedua yang tidak terpakai
