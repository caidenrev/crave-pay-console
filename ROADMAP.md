# Crave Pay — daftar tugas

Status: ✅ selesai · 🚧 sedang dikerjakan · ⏳ menunggu langkah pemilik akun · ⬜ belum

## Sedang berjalan
1. 🚧 **Log webhook + kirim ulang manual** (kode selesai, tinggal merge PR gateway lalu console)
   - Menu ⋯ aplikasi → "Log webhook": 50 event terbaru, kode HTTP terakhir, error, payload
   - Tombol "Kirim ulang sekarang" (juga untuk replay event yang sudah terkirim)
2. ⏳ **Uji coba** fitur Tim, mode test, permintaan akses, dan tema checkout dengan gateway asli

## Berikutnya
1. ⬜ **Unggah logo merchant** untuk checkout (sekarang URL https)
2. ⬜ **Hal kecil**
   - "Terakhir dipakai" untuk API key
   - Notifikasi saat sesi merchant terputus
   - Ekspor transaksi ke CSV
   - Pilih / buat organisasi (pemohon yang disetujui bisa punya lebih dari satu org)
   - Label status merchant "Terputus" (setelah logout) dibedakan dari "Perlu Login"
   - Mode test tanpa merchant sama sekali (sekarang aplikasi test tetap menempel ke merchant org)
   - Penyedia merchant lain: GoPay / DANA / OVO (sekarang "Segera hadir")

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
- ✅ Form permintaan akses (`/minta-akses`) + tinjau & setujui di tab Tim (organisasi baru milik pemohon)
- ✅ Kartu bayar baru (pilih metode → kartu QRIS), logo e-wallet asli, layar penuh di ponsel
- ✅ Tampilan checkout disimpan di gateway per merchant (Simpan / Batalkan / Bawaan)
- ✅ Menu atas dashboard tidak menimpa kartu (bentuk L hanya mulai 1280px)
- ✅ Mode test / sandbox: key `pgk_test_…`, QR palsu, simulasi lunas/kedaluwarsa + webhook, pita "MODE TEST"

## Beres-beres keamanan (pemilik akun)
- ⬜ Reset password Neon `neondb_owner` (kabari dulu, gateway langsung di-redeploy)
- ⬜ Ganti `CRON_SECRET` (sempat ter-paste di chat) dan perbarui di cron-job.org
- ⬜ Hapus `D:\crave-payment-services\.env.cron.local`
- ⬜ Hapus branch tes di Neon
- ⬜ Hapus project Vercel kedua yang tidak terpakai
