import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, KeyRound, QrCode, ShieldCheck, Store, Webhook, Zap } from "lucide-react";
import { BrandLogoIcon, PromoIllustration } from "../components/art";

const features = [
  {
    icon: QrCode,
    title: "QRIS nominal pas",
    body: "QR dibuat dari QRIS statis tokomu dengan nominal terkunci. Pelanggan tinggal scan, tidak perlu mengetik angka.",
  },
  {
    icon: Zap,
    title: "Terkonfirmasi otomatis",
    body: "Gateway membaca mutasi ShopeePay dan menandai tagihan lunas dalam hitungan detik. Satu pembayaran hanya melunasi satu tagihan.",
  },
  {
    icon: Store,
    title: "Uang langsung ke tokomu",
    body: "Dana masuk ke ShopeePay merchant-mu sendiri, tidak lewat rekening kami. Tidak ada potongan per transaksi.",
  },
  {
    icon: KeyRound,
    title: "API sederhana",
    body: "Dua endpoint: buat tagihan dan cek status. API key terpisah untuk mode test dan live.",
  },
  {
    icon: Webhook,
    title: "Webhook (segera)",
    body: "Aplikasimu diberi kabar saat tagihan lunas atau kedaluwarsa, lengkap dengan tanda tangan untuk verifikasi.",
  },
  {
    icon: ShieldCheck,
    title: "Aman sejak awal",
    body: "Sesi Shopee terenkripsi, API key disimpan sebagai hash, dan 2FA untuk akun yang bisa menghubungkan merchant.",
  },
];

const steps = [
  { title: "Hubungkan toko ShopeePay", body: "Login OTP sekali dari dashboard, lalu tempel QRIS statis toko." },
  { title: "Buat API key", body: "Mulai dari mode test, coba alur bayar tanpa uang sungguhan." },
  { title: "Tagih dari aplikasimu", body: "Buat tagihan, tampilkan QR, dan tandai pesanan lunas saat status berubah." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F3F6FA] text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <header className="sticky top-0 z-30 bg-[#F3F6FA]/85 backdrop-blur">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <BrandLogoIcon />
            <span className="text-[18px] font-extrabold tracking-tight">Crave Pay</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-[13.5px] font-semibold text-[#334155]">
            <a href="#fitur" className="hover:text-[#2D3FE7]">Fitur</a>
            <a href="#cara-kerja" className="hover:text-[#2D3FE7]">Cara kerja</a>
            <a href="#developer" className="hover:text-[#2D3FE7]">Developer</a>
            <a href="#harga" className="hover:text-[#2D3FE7]">Harga</a>
          </nav>
          <Link
            to="/dashboard"
            className="bg-[#2D3FE7] hover:bg-[#1E2FD6] text-white text-[13px] font-bold px-4 py-2.5 rounded-[12px] shadow-[0_4px_12px_rgba(45,63,231,0.3)] transition-colors"
          >
            Buka Dashboard
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1180px] px-4 sm:px-6 pt-10 pb-16 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#2D3FE7] bg-[#DCE2FF] px-3 py-1.5 rounded-full">
              Payment gateway QRIS untuk UMKM & SaaS
            </span>
            <h1 className="mt-5 text-[40px] sm:text-[52px] font-extrabold leading-[1.05] tracking-tight text-balance">
              Terima QRIS dengan nominal pas, lunas terdeteksi otomatis.
            </h1>
            <p className="mt-5 text-[16px] text-[#475569] max-w-[54ch]">
              Hubungkan toko ShopeePay-mu, buat tagihan dari aplikasi apa pun, dan biarkan Crave Pay memastikan setiap pembayaran masuk ke pesanan yang benar.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/dashboard" className="bg-[#2D3FE7] hover:bg-[#1E2FD6] text-white text-[14px] font-bold px-5 py-3 rounded-[14px] inline-flex items-center gap-2 transition-colors">
                Coba dashboard demo <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a href="#developer" className="bg-white hover:bg-[#E2E8F0] text-[#0F172A] text-[14px] font-bold px-5 py-3 rounded-[14px] transition-colors">
                Lihat API
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-[#334155]">
              {["Tanpa potongan per transaksi", "Dana langsung ke tokomu", "Mode test untuk developer"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E]" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#2D3FE7] rounded-[28px] p-6 text-white shadow-[0_24px_60px_-24px_rgba(45,63,231,0.6)]">
            <div className="bg-white rounded-[20px] p-5 text-[#0F172A]">
              <div className="flex items-center justify-between text-[12px] text-[#64748B] font-medium">
                <span>Booking Lapangan · INV-2041</span>
                <span className="bg-[#FEF3C7] text-[#D97706] font-bold px-2.5 py-1 rounded-full">Menunggu</span>
              </div>
              <div className="mt-3 text-[30px] font-extrabold tracking-tight">Rp150.000</div>
              <div className="mt-4 grid grid-cols-[120px_1fr] gap-4 items-center">
                <div className="aspect-square rounded-[14px] bg-[#F3F6FA] grid place-items-center" aria-hidden="true">
                  <QrCode className="w-20 h-20 text-[#0F172A]" strokeWidth={1.4} />
                </div>
                <div className="text-[12.5px] text-[#475569] space-y-1.5">
                  <p>Scan dengan GoPay, OVO, DANA, ShopeePay, atau mobile banking.</p>
                  <p className="font-semibold text-[#0F172A]">Berlaku 10 menit</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[13px] font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E]" /> Status berubah jadi Lunas begitu mutasi masuk
            </div>
            <div className="-mx-2 -mb-6 mt-2">
              <PromoIllustration />
            </div>
          </div>
        </section>

        {/* Fitur */}
        <section id="fitur" className="bg-white">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-16">
            <h2 className="text-[30px] font-extrabold tracking-tight max-w-[28ch]">Yang kamu dapat</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div key={f.title} className="rounded-[20px] bg-[#F3F6FA] p-5">
                  <div className="w-9 h-9 rounded-full bg-[#2D3FE7] text-white grid place-items-center">
                    <f.icon className="w-4 h-4" />
                  </div>
                  <h3 className="mt-4 text-[15.5px] font-bold">{f.title}</h3>
                  <p className="mt-1.5 text-[13.5px] text-[#475569]">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cara kerja */}
        <section id="cara-kerja" className="mx-auto max-w-[1180px] px-4 sm:px-6 py-16">
          <h2 className="text-[30px] font-extrabold tracking-tight">Mulai dalam tiga langkah</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-[20px] bg-white p-5">
                <span className="w-8 h-8 rounded-full bg-[#22C55E] text-[#0F172A] font-extrabold grid place-items-center text-[14px]">{i + 1}</span>
                <h3 className="mt-4 text-[15.5px] font-bold">{s.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-[#475569]">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Developer */}
        <section id="developer" className="bg-[#0F172A] text-white">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-16 grid gap-8 lg:grid-cols-[1fr_1.2fr] items-center">
            <div>
              <h2 className="text-[30px] font-extrabold tracking-tight">Untuk developer</h2>
              <p className="mt-3 text-[15px] text-[#CBD5E1] max-w-[46ch]">
                Panggil dari server aplikasimu dengan API key. Tagihan dengan order ID yang sama tidak akan dobel, dan status lunas hanya muncul sekali.
              </p>
            </div>
            <pre className="bg-[#16325B] rounded-[20px] p-5 text-[12px] leading-relaxed overflow-x-auto font-mono text-[#DCE2FF]">{`POST /api/v2/invoices
Authorization: Bearer pgk_test_…

{ "order_id": "INV-001", "amount": 25000 }

→ { "id": "inv_…", "status": "pending",
    "qris_string": "000201…", "expires_at": "…" }

GET /api/v2/invoices/inv_…
→ { "status": "paid", "paid_at": "…" }`}</pre>
          </div>
        </section>

        {/* Harga */}
        <section id="harga" className="mx-auto max-w-[1180px] px-4 sm:px-6 py-16">
          <div className="rounded-[28px] bg-[#2D3FE7] text-white p-8 sm:p-10 grid gap-6 md:grid-cols-[1.4fr_1fr] items-center">
            <div>
              <h2 className="text-[28px] font-extrabold tracking-tight">Gratis selama masa uji coba</h2>
              <p className="mt-2 text-[15px] text-[#DCE2FF] max-w-[50ch]">
                Paket berlangganan bulanan sedang disiapkan. Tidak ada biaya per transaksi, karena uang langsung masuk ke tokomu.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Link to="/dashboard" className="bg-[#22C55E] hover:bg-[#16A34A] text-[#0F172A] text-[14px] font-bold px-5 py-3 rounded-[14px] transition-colors">
                Coba dashboard demo
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E8F0]">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#64748B]">
          <span>© {new Date().getFullYear()} Crave Pay · bagian dari Crave Services</span>
          <span>support@craveservices.my.id</span>
        </div>
      </footer>
    </div>
  );
}
