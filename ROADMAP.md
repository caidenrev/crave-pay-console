# Crave Pay — daftar tugas

Status: ✅ selesai · 🚧 sedang dikerjakan · ⏳ menunggu langkah pemilik akun · ⬜ belum

## Sedang berjalan
1. ⏳ **Uji coba** fitur Tim, mode test, permintaan akses, tema checkout, dan log webhook dengan gateway asli

## Berikutnya
1. ⬜ **Penyedia merchant lain**: GoPay / DANA / OVO (sekarang "Segera hadir")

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
- ✅ Log webhook per aplikasi + kirim ulang manual
- ✅ Panduan dashboard untuk pengguna baru (tur 9 langkah, bisa dibuka lagi dari menu profil)
- ✅ Navbar landing mengikuti landing Crave (kapsul mengambang, menu bernomor) + smooth scroll Lenis
- ✅ Buat organisasi sendiri (menu profil & layar tanpa organisasi) + merchant sandbox untuk aplikasi test tanpa merchant
- ✅ "Terakhir dipakai" untuk API key, email ke owner/admin saat merchant terputus, ekspor transaksi CSV, pilih organisasi
- ✅ Kartu bayar memakai logo Crave Pay di samping nama toko (logo kustom tidak dipakai)
- ✅ Avatar ilustrasi acak untuk tiap pengguna
- ✅ Halaman Tentang, Cara Kerja, Solusi, dan Dokumentasi (16 halaman), senada dengan landing
- ✅ Status merchant "Terputus" (sengaja logout) dibedakan dari "Perlu Login" (sesi habis)
- ✅ Mode test / sandbox: key `pgk_test_…`, QR palsu, simulasi lunas/kedaluwarsa + webhook, pita "MODE TEST"

## Beres-beres keamanan (pemilik akun)
- ⬜ Reset password Neon `neondb_owner` (kabari dulu, gateway langsung di-redeploy)
- ⬜ Ganti `CRON_SECRET` (sempat ter-paste di chat) dan perbarui di cron-job.org
- ⬜ Hapus `D:\crave-payment-services\.env.cron.local`
- ⬜ Hapus branch tes di Neon
- ⬜ Hapus project Vercel kedua yang tidak terpakai
