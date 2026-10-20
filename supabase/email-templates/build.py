"""Membuat template email Supabase Auth bergaya Crave Pay.

Jalankan:  python supabase/email-templates/build.py
Hasil: satu file .html per template di folder ini. Salin isi tiap file ke
Supabase → Authentication → Emails → (template) → Body (Source), dan subjek
dari SUBJECTS di README.md.

Semua gaya ditulis inline + tabel, supaya tampil sama di Gmail, Outlook, dan
aplikasi email di HP. Variabel {{ .X }} diisi Supabase saat email dikirim.
"""

from pathlib import Path

HERE = Path(__file__).parent
LOGO = "https://pay.craveservices.my.id/email/logo-mark.png"
SITE = "https://pay.craveservices.my.id"

BLUE = "#2D3FE7"
INK = "#0F172A"
BODY = "#475569"
MUTED = "#64748B"
BG = "#F3F6FA"
LINE = "#E2E8F0"
FONT = "'Plus Jakarta Sans', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"


def button(label: str, url: str = "{{ .ConfirmationURL }}") -> str:
    # tombol "anti-peluru": tabel + link, tetap berupa tombol di Outlook
    return f"""
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 8px;">
                <tr>
                  <td align="center" bgcolor="{BLUE}" style="border-radius:12px;">
                    <a href="{url}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:{FONT};font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:12px;">{label}</a>
                  </td>
                </tr>
              </table>"""


def fallback_link(url: str = "{{ .ConfirmationURL }}") -> str:
    return f"""
              <p style="margin:20px 0 0;font-family:{FONT};font-size:12px;line-height:1.6;color:{MUTED};">
                Tombol tidak berfungsi? Salin link ini ke browser:<br>
                <a href="{url}" style="color:{BLUE};word-break:break-all;">{url}</a>
              </p>"""


def note(text: str) -> str:
    return f"""
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
                <tr>
                  <td style="background:{BG};border-radius:14px;padding:14px 16px;font-family:{FONT};font-size:12.5px;line-height:1.6;color:{BODY};">{text}</td>
                </tr>
              </table>"""


def page(preheader: str, eyebrow: str, title: str, content: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>{title}</title>
</head>
<body style="margin:0;padding:0;background:{BG};">
  <!-- teks pratinjau di daftar kotak masuk -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">{preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:{BG};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;">
          <!-- logo -->
          <tr>
            <td style="padding:0 4px 20px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="vertical-align:middle;"><img src="{LOGO}" width="28" height="28" alt="" style="display:block;border:0;"></td>
                  <td style="vertical-align:middle;padding-left:10px;font-family:{FONT};font-size:18px;font-weight:800;color:{INK};letter-spacing:-0.2px;">Crave Pay</td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- kartu -->
          <tr>
            <td style="background:#FFFFFF;border-radius:24px;padding:36px 32px;border:1px solid {LINE};">
              <p style="margin:0 0 8px;font-family:{FONT};font-size:12px;font-weight:700;letter-spacing:0.6px;text-transform:uppercase;color:{BLUE};">{eyebrow}</p>
              <h1 style="margin:0 0 14px;font-family:{FONT};font-size:22px;line-height:1.3;font-weight:800;color:{INK};">{title}</h1>{content}
            </td>
          </tr>
          <!-- kaki -->
          <tr>
            <td style="padding:22px 8px 0;font-family:{FONT};font-size:11.5px;line-height:1.6;color:{MUTED};text-align:center;">
              Crave Pay · Gateway pembayaran QRIS ShopeePay untuk toko dan aplikasi<br>
              <a href="{SITE}" style="color:{MUTED};text-decoration:underline;">pay.craveservices.my.id</a> · Email ini dikirim otomatis, mohon tidak dibalas.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
"""


def para(text: str) -> str:
    return f"""
              <p style="margin:0 0 12px;font-family:{FONT};font-size:14.5px;line-height:1.65;color:{BODY};">{text}</p>"""


def strong(text: str) -> str:
    return f'<strong style="color:{INK};">{text}</strong>'


TEMPLATES = {
    "invite": (
        "Kamu diundang ke Crave Pay Console",
        "Undangan tim",
        "Kamu diundang ke Crave Pay",
        para(
            "{{ if .Data.invited_by }}"
            + strong("{{ .Data.invited_by }}")
            + " mengundangmu{{ else }}Kamu diundang{{ end }} bergabung ke "
            + "{{ if .Data.org_name }}"
            + strong("{{ .Data.org_name }}")
            + "{{ else }}organisasi{{ end }} di Crave Pay Console"
            + "{{ if .Data.role_label }} sebagai "
            + strong("{{ .Data.role_label }}")
            + "{{ end }}."
        )
        + para("Di console kamu bisa memantau transaksi QRIS, mengelola merchant ShopeePay, dan membuat API key untuk aplikasimu.")
        + button("Terima undangan &amp; atur password")
        + note("Link ini sekali pakai dan punya batas waktu. Undangan untuk " + strong("{{ .Email }}") + ". Kalau kamu tidak merasa diundang, abaikan email ini.")
        + fallback_link(),
    ),
    "confirm-signup": (
        "Konfirmasi alamat email akun Crave Pay",
        "Konfirmasi email",
        "Satu langkah lagi",
        para("Konfirmasi bahwa " + strong("{{ .Email }}") + " adalah alamat email kamu untuk menyelesaikan pembuatan akun Crave Pay.")
        + button("Konfirmasi email")
        + note("Kalau kamu tidak membuat akun Crave Pay, abaikan email ini. Tidak ada akun yang aktif tanpa konfirmasi.")
        + fallback_link(),
    ),
    "magic-link": (
        "Link masuk ke Crave Pay Console",
        "Masuk tanpa password",
        "Link masuk kamu",
        para("Klik tombol di bawah untuk masuk ke Crave Pay Console sebagai " + strong("{{ .Email }}") + ".")
        + button("Masuk ke console")
        + note("Link ini sekali pakai dan cepat kedaluwarsa. Jangan teruskan email ini ke siapa pun. Kalau kamu tidak meminta link masuk, abaikan saja; akunmu tetap aman.")
        + fallback_link(),
    ),
    "change-email": (
        "Konfirmasi email baru akun Crave Pay",
        "Ganti email",
        "Konfirmasi email baru",
        para("Ada permintaan mengganti email akun Crave Pay dari " + strong("{{ .Email }}") + " menjadi " + strong("{{ .NewEmail }}") + ".")
        + para("Konfirmasi supaya perubahan ini berlaku.")
        + button("Konfirmasi email baru")
        + note("Tidak merasa meminta perubahan ini? Abaikan email ini dan segera ganti password akunmu.")
        + fallback_link(),
    ),
    "reset-password": (
        "Atur ulang password Crave Pay",
        "Keamanan akun",
        "Atur ulang password",
        para("Kami menerima permintaan mengatur ulang password untuk " + strong("{{ .Email }}") + ". Klik tombol di bawah untuk membuat password baru.")
        + button("Buat password baru")
        + note("Link ini sekali pakai dan cepat kedaluwarsa. Kalau kamu tidak meminta reset password, abaikan email ini; password lamamu tetap berlaku.")
        + fallback_link(),
    ),
    "reauthentication": (
        "Kode verifikasi Crave Pay kamu",
        "Verifikasi identitas",
        "Kode verifikasi",
        para("Masukkan kode berikut di Crave Pay Console untuk melanjutkan tindakan yang membutuhkan verifikasi.")
        + f"""
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0 8px;">
                <tr>
                  <td align="center" style="background:{BG};border-radius:16px;padding:20px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',monospace;font-size:32px;font-weight:700;letter-spacing:10px;color:{INK};">{{{{ .Token }}}}</td>
                </tr>
              </table>"""
        + note("Kode ini cepat kedaluwarsa. Tim Crave Pay tidak pernah meminta kode ini lewat chat atau telepon; jangan berikan ke siapa pun."),
    ),
}

SUBJECTS = {
    "invite": "Kamu diundang ke {{ if .Data.org_name }}{{ .Data.org_name }} di {{ end }}Crave Pay",
    "confirm-signup": "Konfirmasi email akun Crave Pay",
    "magic-link": "Link masuk Crave Pay kamu",
    "change-email": "Konfirmasi email baru akun Crave Pay",
    "reset-password": "Atur ulang password Crave Pay",
    "reauthentication": "{{ .Token }} adalah kode verifikasi Crave Pay kamu",
}

if __name__ == "__main__":
    for name, (pre, eyebrow, title, content) in TEMPLATES.items():
        (HERE / f"{name}.html").write_text(page(pre, eyebrow, title, content), encoding="utf-8", newline="\n")
        print("ditulis", name + ".html")
