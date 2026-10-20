# Template email Supabase Auth

Template email bergaya Crave Pay (biru `#2D3FE7`, latar `#F3F6FA`, kartu putih
membulat, bahasa Indonesia). Logo diambil dari
`https://pay.craveservices.my.id/email/logo-mark.png` (file `public/email/logo-mark.png`),
jadi pastikan console sudah ter-deploy sebelum mengirim email uji.

## Cara memasang

Supabase → **Authentication → Emails** → pilih template → isi **Subject** dari tabel
di bawah → tab **Source** di Body → hapus isi lama → tempel seluruh isi file `.html` → **Save**.

| Template di Supabase | File | Subject |
|---|---|---|
| Invite user | `invite.html` | `Kamu diundang ke {{ if .Data.org_name }}{{ .Data.org_name }} di {{ end }}Crave Pay` |
| Confirm sign up | `confirm-signup.html` | `Konfirmasi email akun Crave Pay` |
| Magic link or OTP | `magic-link.html` | `Link masuk Crave Pay kamu` |
| Change email address | `change-email.html` | `Konfirmasi email baru akun Crave Pay` |
| Reset password | `reset-password.html` | `Atur ulang password Crave Pay` |
| Reauthentication | `reauthentication.html` | `{{ .Token }} adalah kode verifikasi Crave Pay kamu` |

Email undangan menyebut organisasi, pengundang, dan peran
(`{{ .Data.org_name }}`, `{{ .Data.invited_by }}`, `{{ .Data.role_label }}`), yang
dikirim gateway saat mengundang anggota. Kalau datanya tidak ada, kalimatnya
otomatis jadi umum.

## Mengubah template

Edit `build.py` (warna, teks, tombol), lalu jalankan:

```bash
python supabase/email-templates/build.py
```

Semua gaya ditulis inline dan berbasis tabel supaya tampil sama di Gmail,
Outlook, dan aplikasi email di HP.
