# Crave Pay Console

Dashboard mandiri untuk payment gateway QRIS Crave (`crave-payment-services`), di repo dan domain sendiri.

- `/` — landing page (versi kasar)
- `/dashboard` — dashboard: Ringkasan, Merchant, Transaksi, API Key, Analitik

> **Status: mode demo.** Semua angka di dashboard adalah data contoh dari `src/lib/data.ts`.
> Belum ada login dan belum terhubung ke gateway.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # hasil di dist/
```

Stack: Vite + React 18 + TypeScript + Tailwind CSS 4 + lucide-react. `vercel.json` sudah mengarahkan semua rute ke SPA.

## Struktur

| File | Isi |
| --- | --- |
| `src/pages/Dashboard.tsx` | Dashboard (desain 3 kolom, kartu, modal) |
| `src/pages/Landing.tsx` | Landing page |
| `src/components/art.tsx` | Logo, avatar, ilustrasi, donut chart dari desain |
| `src/lib/data.ts` | Tipe data + data contoh + perhitungan (volume, status, mingguan) |

## Langkah berikutnya (Fase 1)

1. Login & organisasi (mis. Supabase Auth) + peran Owner/Admin/Developer/Viewer.
2. Di gateway: `org_id` pada merchant/aplikasi/tagihan + API internal untuk konsol.
3. Ganti data contoh di `src/lib/data.ts` dengan panggilan API konsol.
4. Hubungkan merchant lewat OTP sungguhan (sekarang langkah OTP masih simulasi).
