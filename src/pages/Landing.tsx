import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Compass,
  Gift,
  Store,
  Plus,
  Minus,
  Mail,
  ArrowUpRight,
  CheckCircle2,
  Wallet,
  Coffee,
  CalendarDays,
  ShoppingBag,
  GraduationCap,
  Ticket,
  Shirt,
  Home,
  Wrench,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { BrandLogoIcon } from "../components/art";

/*
 * Landing page Crave Pay — desain mengikuti referensi (versi hijau), warnanya diganti biru:
 *   hijau tua #1E4337 → navy #16325B · lime #C8F558 → biru muda #8EC5FF
 */

// ---------------------------------------------------------------------------
// Latar ubin membulat (mosaik) seperti referensi
// ---------------------------------------------------------------------------
interface TileGridProps {
  variant: "light" | "dark";
  rows?: number;
  cols?: number;
}

const TileGridBackground: React.FC<TileGridProps> = ({ variant, rows = 8, cols = 14 }) => {
  const getTileStyle = (r: number, c: number) => {
    const seed = (r * 17 + c * 31 + r * c * 7) % 19;
    if (variant === "light") {
      if (seed === 0 || seed === 5) return "bg-white/75";
      if (seed === 1 || seed === 8 || seed === 14) return "bg-white/55";
      if (seed === 2 || seed === 11) return "bg-[#E6ECF6]/65";
      if (seed === 3 || seed === 9) return "bg-white/35";
      if (seed === 6 || seed === 15) return "bg-[#E8EEF8]/50";
      return "bg-white/20";
    }
    if (seed === 0 || seed === 7) return "bg-white/[0.045]";
    if (seed === 2 || seed === 11) return "bg-white/[0.03]";
    if (seed === 4 || seed === 13) return "bg-black/[0.06]";
    if (seed === 6 || seed === 16) return "bg-white/[0.02]";
    return "bg-white/[0.01]";
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      <div
        className="grid gap-[6px] w-[1500px] left-1/2 -translate-x-1/2 relative"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(100px, 1fr))` }}
      >
        {Array.from({ length: rows * cols }).map((_, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          return <div key={idx} className={`h-[102px] rounded-[18px] transition-colors duration-700 ${getTileStyle(r, c)}`} />;
        })}
      </div>
      {variant === "light" ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 35%, rgba(241,244,250,0.55) 80%, rgba(241,244,250,0.92) 100%)",
          }}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 50% 50%, transparent 40%, rgba(22,50,91,0.6) 90%, rgba(22,50,91,0.92) 100%)",
          }}
        />
      )}
    </div>
  );
};

// Ikon gelombang nirsentuh pada kartu 3D
const ContactlessIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6 text-[#16325B]" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
    <path d="M8.5 14.5A4 4 0 0 1 8.5 9.5" />
    <path d="M11.5 16.5A7 7 0 0 1 11.5 7.5" />
    <path d="M14.5 18.5A10 10 0 0 1 14.5 5.5" />
    <path d="M17.5 20.5A13 13 0 0 1 17.5 3.5" />
  </svg>
);

// ---------------------------------------------------------------------------
// Logo Crave Pay (bentuk sama dengan logo pada referensi: lingkaran + nama)
// ---------------------------------------------------------------------------
const CraveLogo: React.FC<{ variant?: "dark" | "light" }> = ({ variant = "dark" }) => {
  const isDark = variant === "dark";
  return (
    <a href="#home" className="inline-flex items-center gap-2.5 group">
      <span
        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-transform group-hover:scale-105 ${
          isDark ? "bg-[#16325B]" : "bg-white"
        }`}
      >
        <BrandLogoIcon color={isDark ? "#FFFFFF" : "#2D3FE7"} size={18} />
      </span>
      <span className={`text-[22px] font-semibold tracking-[-0.02em] ${isDark ? "text-[#16325B]" : "text-white"}`}>Crave Pay</span>
    </a>
  );
};

/** Kartu QRIS miring 3D (pengganti kartu kredit pada referensi). */
const IsoCardContent: React.FC<{ tone: "light" | "dark"; store: string; amount: string }> = ({ tone, store, amount }) => {
  const dark = tone === "dark";
  return (
    <div className={`relative z-10 w-full h-full p-7 flex flex-col justify-between ${dark ? "text-[#1A2D5C]" : "text-white"}`}>
      <div className="flex items-start justify-between">
        <div className="rotate-90 opacity-90">
          <ContactlessIcon className={`w-6 h-6 ${dark ? "text-[#1A2D5C]" : "text-white"}`} />
        </div>
        <span className={`text-[24px] font-black italic tracking-wider ${dark ? "text-[#16325B]" : "text-white/90"}`}>QRIS</span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className={`text-[11.5px] tracking-[0.14em] uppercase font-medium ${dark ? "text-[#1A2D5C]/85" : "text-white/90"}`}>{store}</div>
          <div className={`text-[21px] font-semibold tracking-[0.06em] mt-1 ${dark ? "text-[#0F1F45]" : "text-white"}`}>{amount}</div>
        </div>
        <div className="text-right">
          <div className={`text-[10.5px] font-medium ${dark ? "text-[#1A2D5C]/80" : "text-white/85"}`}>Berlaku</div>
          <div className={`text-[19px] font-bold leading-tight mt-0.5 ${dark ? "text-[#0F1F45]" : "text-white"}`}>10:00</div>
        </div>
      </div>
    </div>
  );
};

const UseCaseIcon: React.FC<{ icon: LucideIcon }> = ({ icon: Icon }) => (
  <span className="w-10 h-10 rounded-full bg-[#E6ECF6] border border-gray-100 flex items-center justify-center text-[#16325B]">
    <Icon className="w-4.5 h-4.5" />
  </span>
);

// ---------------------------------------------------------------------------
// Halaman
// ---------------------------------------------------------------------------
export default function Landing() {
  const [activeNav, setActiveNav] = useState<string>("Beranda");
  const [openFaqIndex, setOpenFaqIndex] = useState<string>("left-1");
  const [emailInput, setEmailInput] = useState<string>("");
  const [newsletterNote, setNewsletterNote] = useState<string | null>(null);

  const navItems: { label: string; href: string }[] = [
    { label: "Beranda", href: "#home" },
    { label: "Tentang", href: "#about" },
    { label: "Fitur", href: "#features" },
    { label: "Cara kerja", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ];

  const leftFaqs = [
    {
      id: "left-0",
      question: "Bagaimana cara mulai memakai Crave Pay?",
      answer:
        "Buka dashboard, hubungkan toko ShopeePay-mu lewat OTP, tempel QRIS statis toko, lalu buat API key. Kamu bisa mencoba dulu di mode test tanpa uang sungguhan.",
    },
    {
      id: "left-1",
      question: "Apakah uang pembayaran lewat rekening Crave Pay?",
      answer:
        "Tidak. Pelanggan membayar langsung ke QRIS tokomu, jadi uang masuk ke ShopeePay merchant-mu sendiri. Crave Pay hanya membaca mutasi untuk menandai tagihan lunas.",
    },
    {
      id: "left-2",
      question: "Bagaimana pembayaran terdeteksi?",
      answer:
        "Gateway mencocokkan nominal, waktu, dan status transaksi di mutasi ShopeePay. Setiap transaksi hanya bisa melunasi satu tagihan, jadi pembayaran tidak tertukar antar pesanan.",
    },
    {
      id: "left-3",
      question: "Apakah ada potongan per transaksi?",
      answer:
        "Tidak ada potongan per transaksi dari Crave Pay. Selama masa uji coba gratis; paket berlangganan bulanan sedang disiapkan.",
    },
  ];

  const rightFaqs = [
    {
      id: "right-0",
      question: "Pelanggan bisa bayar pakai apa?",
      answer:
        "Semua aplikasi yang mendukung QRIS: GoPay, OVO, DANA, ShopeePay, LinkAja, dan mobile banking. Nominal sudah terkunci di QR, jadi pelanggan tidak perlu mengetik angka.",
    },
    {
      id: "right-1",
      question: "Apa yang terjadi kalau QR tidak dibayar?",
      answer:
        "Setiap tagihan berlaku 10 menit (bisa diatur 1 sampai 60 menit). Setelah itu statusnya kedaluwarsa dan aplikasimu bisa membuat QR baru.",
    },
    {
      id: "right-2",
      question: "Bisa dipakai di aplikasi buatan sendiri?",
      answer:
        "Bisa. Panggil dua endpoint dari server aplikasimu: buat tagihan dan cek status. Tagihan dengan order ID yang sama tidak akan dobel.",
    },
    {
      id: "right-3",
      question: "Apakah Crave Pay layanan resmi Shopee?",
      answer:
        "Bukan. Crave Pay terhubung ke akun Shopee Partner milikmu lewat login OTP. Sesi disimpan terenkripsi dan OTP tidak pernah disimpan.",
    },
  ];

  const useCasesRow1: { quote: string; name: string; role: string; icon: LucideIcon }[] = [
    { quote: "“Pesanan di kasir langsung lunas begitu pelanggan scan QR.”", name: "Kafe & resto", role: "QRIS di kasir", icon: Coffee },
    { quote: "“Slot lapangan baru terkunci setelah pembayaran masuk.”", name: "Booking lapangan", role: "Bayar saat reservasi", icon: CalendarDays },
    { quote: "“Checkout toko online tanpa transfer manual dan cek mutasi.”", name: "Toko online", role: "Pembayaran di checkout", icon: ShoppingBag },
    { quote: "“Pendaftaran kelas aktif otomatis setelah lunas.”", name: "Kursus & kelas", role: "Bayar biaya pendaftaran", icon: GraduationCap },
  ];

  const useCasesRow2: { quote: string; name: string; role: string; icon: LucideIcon }[] = [
    { quote: "“Tiket terkirim begitu QR dibayar, tanpa konfirmasi manual.”", name: "Event & tiket", role: "Penjualan tiket", icon: Ticket },
    { quote: "“Nota laundry ditandai lunas saat pelanggan mengambil cucian.”", name: "Laundry", role: "Bayar saat ambil", icon: Shirt },
    { quote: "“Tagihan sewa bulanan dengan nominal pas untuk tiap penyewa.”", name: "Kos & sewa", role: "Tagihan rutin", icon: Home },
    { quote: "“Teknisi kirim QR dari HP, pembayaran tercatat di sistem.”", name: "Jasa servis", role: "Bayar di lokasi", icon: Wrench },
    { quote: "“Pesanan katering dikonfirmasi setelah DP masuk.”", name: "Katering", role: "Uang muka pesanan", icon: UtensilsCrossed },
  ];

  const scrollTo = (label: string, href: string) => {
    setActiveNav(label);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-[#8EC5FF] selection:text-[#16325B]"
      style={{ fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      <style>{`
        .iso-card-stack { perspective: 1400px; transform-style: preserve-3d; }
        .iso-card {
          transform: rotateX(49deg) rotateZ(-36deg) skewX(4deg);
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: transform;
        }
        @media (max-width: 768px) {
          .iso-card { transform: scale(0.76) rotateX(49deg) rotateZ(-36deg) skewX(4deg); }
        }
        .no-scrollbar { scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* =================================================================== 1. HERO */}
      <section id="home" className="relative bg-[#F1F4FA] overflow-hidden pt-6 pb-20 lg:pb-24">
        <TileGridBackground variant="light" rows={9} cols={14} />

        <div className="relative z-10 max-w-[1220px] mx-auto px-6 sm:px-10">
          <header className="flex items-center justify-between py-2">
            <CraveLogo variant="dark" />

            <nav className="hidden md:flex items-center bg-white/55 backdrop-blur-md border border-white/90 rounded-full p-1.5 shadow-[0_2px_15px_rgba(0,0,0,0.025)]">
              {navItems.map((item) => {
                const isActive = activeNav === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => scrollTo(item.label, item.href)}
                    className={`px-6 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                      isActive ? "bg-white text-[#0F172A] shadow-[0_2px_8px_rgba(0,0,0,0.05)] font-semibold" : "text-[#3A4256] hover:text-[#0F172A]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <Link
              to="/dashboard"
              className="bg-white/95 hover:bg-white text-[#0F172A] border border-gray-200/80 rounded-full px-7 py-2.5 text-[13px] font-medium shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all hover:shadow-md active:scale-95"
            >
              Masuk
            </Link>
          </header>

          <div className="mt-12 lg:mt-16 relative">
            <h1 className="text-[44px] sm:text-[58px] lg:text-[68px] font-semibold text-[#0F172A] leading-[1.11] tracking-[-0.032em] max-w-[760px]">
              QRIS Nominal Pas untuk
              <br />
              Toko & Aplikasimu
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6 lg:mt-4">
              {/* KIRI */}
              <div className="lg:col-span-4 flex flex-col justify-between z-20">
                <div>
                  <p className="text-[#667085] text-[14.5px] leading-[1.6] max-w-[320px] font-normal">
                    Buat tagihan QRIS dari aplikasi apa pun, lunas terdeteksi otomatis, dan uang langsung masuk ke ShopeePay tokomu.
                  </p>
                  <div className="mt-7">
                    <Link
                      to="/dashboard"
                      className="inline-block bg-[#8EC5FF] hover:bg-[#7AB8FF] text-[#0F172A] font-medium text-[13.5px] px-7 py-3.5 rounded-full shadow-[0_14px_26px_-4px_rgba(110,170,255,0.8)] hover:shadow-[0_16px_30px_-3px_rgba(110,170,255,0.95)] transition-all duration-200 active:translate-y-0.5"
                    >
                      Mulai Sekarang
                    </Link>
                  </div>
                </div>

                <div className="mt-16 lg:mt-44 flex items-center gap-4">
                  <div className="flex items-center -space-x-3" aria-hidden="true">
                    {[
                      { t: "Go", bg: "bg-[#00AED6]" },
                      { t: "OVO", bg: "bg-[#4C3494]" },
                      { t: "DANA", bg: "bg-[#118EEA]" },
                    ].map((w) => (
                      <span
                        key={w.t}
                        className={`w-12 h-12 rounded-full border-[2.5px] border-white shadow-md ${w.bg} text-white text-[10.5px] font-extrabold flex items-center justify-center`}
                      >
                        {w.t}
                      </span>
                    ))}
                  </div>
                  <div>
                    <div className="text-[22px] font-bold text-[#16325B] leading-tight tracking-tight">Semua e-wallet</div>
                    <div className="text-[12.5px] text-[#667085] font-normal">dan mobile banking lewat QRIS</div>
                  </div>
                </div>
              </div>

              {/* TENGAH: 3 kartu QRIS miring */}
              <div className="lg:col-span-5 relative h-[390px] sm:h-[430px] lg:h-[420px] flex items-center justify-center lg:-mt-16 z-10">
                <div className="iso-card-stack relative w-[390px] h-[250px] select-none" aria-hidden="true">
                  <div
                    className="iso-card absolute w-[385px] h-[242px] rounded-[28px] pointer-events-none"
                    style={{
                      top: "158px",
                      left: "-22px",
                      background: "radial-gradient(ellipse at center, rgba(18,36,82,0.42) 0%, rgba(18,36,82,0.18) 55%, transparent 78%)",
                      filter: "blur(18px)",
                    }}
                  />

                  {/* KARTU 3 (bawah): biru muda dengan lengkung navy */}
                  <div
                    className="iso-card absolute w-[385px] h-[242px] rounded-[26px] overflow-hidden shadow-[0_22px_40px_rgba(16,32,80,0.28)] border border-[#9CCBFF]/60"
                    style={{ top: "132px", left: "-14px", background: "linear-gradient(135deg, #9CCBFF 0%, #7FB2FF 65%, #6A9EFF 100%)" }}
                  >
                    <div className="absolute -right-12 -top-10 w-[230px] h-[230px] rounded-full bg-[#4C6FE0]/55" />
                    <div className="absolute -right-16 -bottom-16 w-[235px] h-[235px] rounded-full bg-[#1E3A75]" />
                    <IsoCardContent tone="light" store="Booking Lapangan" amount="Rp 250.000" />
                  </div>

                  {/* KARTU 2 (tengah): navy dengan lengkung biru muda */}
                  <div
                    className="iso-card absolute w-[385px] h-[242px] rounded-[26px] overflow-hidden shadow-[0_20px_38px_rgba(12,26,64,0.32)] border border-white/15"
                    style={{ top: "66px", left: "-7px", background: "linear-gradient(135deg, #2F4E8C 0%, #233F78 60%, #1A3163 100%)" }}
                  >
                    <div className="absolute -right-10 -top-10 w-[225px] h-[225px] rounded-full bg-[#6F8CF5]/60" />
                    <div className="absolute -right-16 -bottom-16 w-[235px] h-[235px] rounded-full bg-[#8FB5FF]" />
                    <IsoCardContent tone="light" store="Crave POS · Kasir 1" amount="Rp 27.500" />
                  </div>

                  {/* KARTU 1 (atas): kaca putih */}
                  <div
                    className="iso-card absolute w-[385px] h-[242px] rounded-[26px] overflow-hidden backdrop-blur-md border-[1.5px] border-white/90 shadow-[0_24px_48px_rgba(14,30,72,0.22),inset_0_1px_2px_rgba(255,255,255,0.95)]"
                    style={{
                      top: "0px",
                      left: "0px",
                      background: "linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.62) 50%, rgba(255,255,255,0.78) 100%)",
                    }}
                  >
                    <div className="pointer-events-none absolute -bottom-10 left-8 w-[265px] h-[195px] rounded-[28px] bg-[#2A4A8A]/55 blur-[14px]" />
                    <div className="pointer-events-none absolute -bottom-16 right-8 w-[140px] h-[140px] rounded-full bg-[#8EC5FF]/65 blur-[16px]" />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.12) 48%, rgba(255,255,255,0.45) 100%)" }}
                    />
                    <IsoCardContent tone="dark" store="Kopi Senja Dago" amount="Rp 150.000" />
                  </div>
                </div>
              </div>

              {/* KANAN: 3 kartu angka */}
              <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-center gap-4 z-20 lg:mt-10">
                {[
                  { value: "Rp0", label: "Potongan per transaksi" },
                  { value: "10 mnt", label: "Masa berlaku QR" },
                  { value: "1 : 1", label: "Satu bayar, satu tagihan" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="w-full sm:w-[192px] py-6 px-5 rounded-[22px] bg-gradient-to-b from-white/95 to-[#F4F6FB]/90 backdrop-blur-md border-[1.5px] border-white shadow-[0_10px_28px_rgba(15,30,70,0.055),inset_0_2px_4px_rgba(255,255,255,1)] text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-0.5"
                  >
                    <div className="text-[28px] sm:text-[33px] font-bold text-[#16325B] leading-none tracking-[-0.02em]">{stat.value}</div>
                    <div className="text-[12.5px] text-[#667085] font-normal mt-2">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== 2. BISA DIBAYAR DARI */}
      <section className="bg-white pt-16 pb-10">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <p className="text-center text-[12px] font-medium text-[#8A93A6] tracking-wide mb-6">Pelanggan bisa membayar dari aplikasi apa pun yang mendukung QRIS</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {[
              { label: "QRIS", cls: "text-[#E3161D] font-black tracking-tight" },
              { label: "GoPay", cls: "text-[#00AED6] font-extrabold" },
              { label: "OVO", cls: "text-[#4C3494] font-black tracking-wide" },
              { label: "DANA", cls: "text-[#118EEA] font-extrabold" },
              { label: "ShopeePay", cls: "text-[#EE4D2D] font-extrabold", wide: true },
            ].map((b) => (
              <div
                key={b.label}
                className={`h-[74px] rounded-2xl bg-white border border-gray-100 shadow-[0_6px_24px_rgba(0,0,0,0.03)] flex items-center justify-center px-6 hover:border-gray-200 transition ${
                  b.wide ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <span className={`text-[24px] select-none ${b.cls}`}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== 3. TENTANG */}
      <section id="about" className="bg-white py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-[28px] bg-white border border-gray-100 shadow-[0_14px_45px_rgba(0,0,0,0.055)] p-8 overflow-hidden">
                <div className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-2 p-4 opacity-50">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className={`rounded-xl h-20 ${i % 3 === 0 ? "bg-[#F2F5FB]" : i % 2 === 0 ? "bg-[#F7F9FD]" : "bg-transparent"}`} />
                  ))}
                </div>

                <div className="relative z-10">
                  <h3 className="text-center text-[22px] sm:text-[24px] font-semibold text-[#0F172A] leading-[1.28] tracking-tight">
                    Pantau Volume
                    <br />
                    Pembayaranmu
                  </h3>
                  <div className="mt-10 pt-6" aria-label="Contoh grafik volume mingguan" role="img">
                    <div className="grid grid-cols-4 gap-3.5 items-end h-[210px] px-1">
                      <div className="flex flex-col items-center h-full justify-end">
                        <div className="w-full h-[52%] rounded-xl bg-gradient-to-b from-[#2F4E8C] to-[#16325B] shadow-sm transition-all duration-300 hover:opacity-90" />
                      </div>
                      <div className="flex flex-col items-center h-full justify-end relative">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#8EC5FF] text-[#0F172A] text-[10.5px] font-semibold px-3 py-1 rounded-full shadow-[0_6px_16px_rgba(110,170,255,0.65)]">
                          +24,8% minggu ini
                        </div>
                        <div
                          className="w-full h-[82%] rounded-xl shadow-[0_10px_24px_rgba(110,170,255,0.45)] relative overflow-hidden"
                          style={{ background: "repeating-linear-gradient(-45deg, #8EC5FF, #8EC5FF 7px, #7AB8FF 7px, #7AB8FF 14px)" }}
                        />
                      </div>
                      <div className="flex flex-col items-center h-full justify-end">
                        <div className="w-full h-[40%] rounded-xl bg-gradient-to-b from-[#2F4E8C] to-[#16325B] shadow-sm transition-all duration-300 hover:opacity-90" />
                      </div>
                      <div className="flex flex-col items-center h-full justify-end">
                        <div className="w-full h-[62%] rounded-xl bg-gradient-to-b from-[#2F4E8C] to-[#16325B] shadow-sm transition-all duration-300 hover:opacity-90" />
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-3.5 px-1 mt-3 text-center">
                      <span className="text-[11.5px] text-[#6B7385] font-medium">Minggu 1</span>
                      <span className="text-[11.5px] text-[#0F172A] font-bold">Minggu 2</span>
                      <span className="text-[11.5px] text-[#6B7385] font-medium">Minggu 3</span>
                      <span className="text-[11.5px] text-[#6B7385] font-medium">Minggu 4</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="text-[12px] font-medium text-[#6B7385] tracking-wide">Tentang Kami</span>
              <h2 className="text-[30px] sm:text-[36px] font-semibold text-[#0F172A] tracking-[-0.025em] leading-[1.2] mt-2">
                Dibuat agar Setiap Tagihan Lunas Tanpa Ribet
              </h2>
              <p className="text-[#667085] text-[13.5px] leading-[1.65] mt-4 max-w-[580px]">
                Crave Pay lahir dari kasir Crave POS: kami butuh cara menerima QRIS dengan nominal pas tanpa mengecek mutasi satu per satu. Sekarang
                gateway yang sama bisa dipakai toko dan aplikasi lain.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 mt-9">
                {[
                  { icon: ShieldCheck, title: "Aman sejak awal", body: "Sesi Shopee terenkripsi, API key disimpan sebagai hash, dan OTP tidak pernah disimpan." },
                  { icon: Compass, title: "Dashboard sederhana", body: "Pantau tagihan, merchant, dan API key dari satu tempat yang mudah dipahami." },
                  { icon: Gift, title: "Tanpa potongan", body: "Tidak ada biaya per transaksi. Uang pelanggan masuk utuh ke tokomu." },
                  { icon: Store, title: "Untuk UMKM & SaaS", body: "Cocok untuk kasir toko maupun aplikasi yang menagih pelanggannya." },
                ].map((f) => (
                  <div className="flex items-start gap-3.5" key={f.title}>
                    <div className="w-7 h-7 rounded-lg bg-[#8EC5FF] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <f.icon className="w-4 h-4 text-[#16325B]" />
                    </div>
                    <div>
                      <h4 className="text-[15px] font-semibold text-[#0F172A]">{f.title}</h4>
                      <p className="text-[12.5px] text-[#667085] leading-[1.55] mt-1">{f.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== 4. FITUR (bento navy) */}
      <section id="features" className="relative bg-[#16325B] py-24 overflow-hidden text-white">
        <TileGridBackground variant="dark" rows={10} cols={14} />

        <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-[12px] font-medium text-blue-200/70 tracking-wide">Fitur</span>
              <h2 className="text-[32px] sm:text-[38px] font-semibold text-white leading-[1.18] tracking-[-0.02em] mt-1.5">
                Semua yang Kamu Butuhkan
                <br />
                untuk Menerima QRIS
              </h2>
            </div>
            <p className="text-[13px] text-blue-100/70 leading-[1.6] max-w-[390px]">
              Dari QR bernominal pas sampai deteksi pembayaran otomatis, semuanya berjalan tanpa kamu perlu mengecek mutasi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BentoCard title="Sesi Terenkripsi" body="Login Shopee disimpan terenkripsi di gateway dan diperbarui otomatis tanpa OTP ulang.">
              <svg className="w-28 h-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="blueShield" x1="20" y1="10" x2="100" y2="110" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#BFE0FF" />
                    <stop offset="55%" stopColor="#82B6FF" />
                    <stop offset="100%" stopColor="#4B7FE8" />
                  </linearGradient>
                </defs>
                <path d="M60 14L22 29V57C22 82.5 38.2 104.6 60 112C81.8 104.6 98 82.5 98 57V29L60 14Z" fill="url(#blueShield)" />
                <path d="M60 21L29 33.5V56.5C29 77.8 42.2 96.4 60 103C77.8 96.4 91 77.8 91 56.5V33.5L60 21Z" stroke="#DDEBFF" strokeOpacity="0.5" strokeWidth="2" />
                <rect x="45" y="56" width="30" height="24" rx="5" fill="#1B3470" />
                <path d="M51 56V48C51 43 55 39 60 39C65 39 69 43 69 48V56" stroke="#1B3470" strokeWidth="5" strokeLinecap="round" />
                <circle cx="60" cy="66" r="3" fill="#8EC5FF" />
                <path d="M60 68V73" stroke="#8EC5FF" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </BentoCard>

            <BentoCard title="QRIS Nominal Pas" body="QR dibuat dari QRIS statis tokomu dengan nominal terkunci. Pelanggan tinggal scan.">
              <svg className="w-28 h-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <path d="M22 38V26C22 23.8 23.8 22 26 22H38" stroke="#8EC5FF" strokeWidth="5" strokeLinecap="round" />
                <path d="M82 22H94C96.2 22 98 23.8 98 26V38" stroke="#8EC5FF" strokeWidth="5" strokeLinecap="round" />
                <path d="M22 82V94C22 96.2 23.8 98 26 98H38" stroke="#8EC5FF" strokeWidth="5" strokeLinecap="round" />
                <path d="M98 82V94C98 96.2 96.2 98 94 98H82" stroke="#8EC5FF" strokeWidth="5" strokeLinecap="round" />
                <rect x="33" y="33" width="20" height="20" rx="4" stroke="#8DBBFF" strokeWidth="4.5" />
                <rect x="40" y="40" width="6" height="6" rx="1.5" fill="#8EC5FF" />
                <rect x="67" y="33" width="20" height="20" rx="4" stroke="#8DBBFF" strokeWidth="4.5" />
                <rect x="74" y="40" width="6" height="6" rx="1.5" fill="#8EC5FF" />
                <rect x="33" y="67" width="20" height="20" rx="4" stroke="#8DBBFF" strokeWidth="4.5" />
                <rect x="40" y="74" width="6" height="6" rx="1.5" fill="#8EC5FF" />
                <rect x="66" y="67" width="8" height="8" rx="2" fill="#6FA6FF" />
                <rect x="79" y="67" width="8" height="8" rx="2" fill="#8EC5FF" />
                <rect x="66" y="79" width="21" height="8" rx="2" fill="#8DBBFF" />
                <rect x="18" y="57" width="84" height="6" rx="3" fill="#C2DEFF" />
              </svg>
            </BentoCard>

            <BentoCard title="Uang Langsung ke Tokomu" body="Pembayaran masuk ke ShopeePay merchant-mu sendiri, tidak lewat rekening kami.">
              <svg className="w-28 h-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <circle cx="44" cy="44" r="24" fill="url(#blueShield)" />
                <circle cx="44" cy="44" r="19" stroke="#1B3470" strokeOpacity="0.25" strokeWidth="2" />
                <text x="44" y="51" textAnchor="middle" fill="#16325B" fontSize="18" fontWeight="800">Rp</text>
                <circle cx="77" cy="77" r="24" fill="url(#blueShield)" />
                <circle cx="77" cy="77" r="19" stroke="#1B3470" strokeOpacity="0.25" strokeWidth="2" />
                <text x="77" y="84" textAnchor="middle" fill="#16325B" fontSize="18" fontWeight="800">Rp</text>
                <path d="M72 30H86V44" stroke="#8EC5FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M85 31L69 47" stroke="#8EC5FF" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M48 90H34V76" stroke="#8EC5FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M35 89L51 73" stroke="#8EC5FF" strokeWidth="4.5" strokeLinecap="round" />
              </svg>
            </BentoCard>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[765px] mx-auto mt-6">
            <BentoCard title="Dashboard & Analitik" body="Lihat volume, tingkat bayar, dan tagihan yang menunggu dari satu dashboard.">
              <svg className="w-28 h-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <path d="M22 24V96H98" stroke="#82B6FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="34" y="64" width="13" height="24" rx="3" fill="url(#blueShield)" />
                <rect x="55" y="50" width="13" height="38" rx="3" fill="url(#blueShield)" />
                <rect x="76" y="38" width="13" height="50" rx="3" fill="url(#blueShield)" />
                <path d="M38 48L59 35L82 24" stroke="#C2DEFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="38" cy="48" r="5" fill="#C2DEFF" stroke="#16325B" strokeWidth="2" />
                <circle cx="59" cy="35" r="5" fill="#C2DEFF" stroke="#16325B" strokeWidth="2" />
                <circle cx="82" cy="24" r="5" fill="#C2DEFF" stroke="#16325B" strokeWidth="2" />
              </svg>
            </BentoCard>

            <BentoCard title="API & Webhook" body="Dua endpoint untuk buat tagihan dan cek status, dengan key terpisah untuk test dan live.">
              <svg className="w-32 h-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]" viewBox="0 0 130 120" fill="none" aria-hidden="true">
                <path d="M65 42V22" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M44 50L26 36" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M86 50L104 36" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M44 74L26 88" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M86 74L104 88" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M65 78V98" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="65" cy="18" r="6" fill="#8EC5FF" />
                <circle cx="22" cy="33" r="6" fill="#8EC5FF" />
                <circle cx="108" cy="33" r="6" fill="#8EC5FF" />
                <circle cx="22" cy="91" r="6" fill="#8EC5FF" />
                <circle cx="108" cy="91" r="6" fill="#8EC5FF" />
                <circle cx="65" cy="102" r="6" fill="#8EC5FF" />
                <path
                  d="M46 74H83C90.2 74 96 68.4 96 61.5C96 55.2 91.1 50 84.8 49.2C82.4 41.6 75.2 36 66.5 36C56.2 36 47.8 43.9 47.1 54C40.9 55.1 36 60.4 36 66.8C36 70.8 40.5 74 46 74Z"
                  fill="url(#blueShield)"
                />
              </svg>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* =================================================================== 5. CARA KERJA */}
      <section id="how-it-works" className="bg-white py-24">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[12px] font-medium text-[#8A93A6]">Cara kerja</span>
            <h2 className="text-[30px] sm:text-[36px] font-semibold text-[#0F172A] tracking-[-0.025em] mt-1">Mulai Terima QRIS dalam 3 Langkah</h2>
            <p className="text-[13px] text-[#667085] mt-2">Pengaturan singkat, lalu biarkan gateway yang mengecek pembayaran.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 items-start">
            {/* LANGKAH 1 */}
            <div className="md:mt-0">
              <div className="rounded-[24px] bg-[#F5F7FC] border border-gray-100 p-6 h-[255px] relative overflow-hidden flex flex-col justify-end shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                <StepTiles even />
                <div className="relative z-10 bg-[#8EC5FF] text-[#0F172A] rounded-full py-3 px-5 shadow-[0_10px_24px_rgba(110,170,255,0.65)] flex items-center justify-center gap-2 font-semibold text-[12.5px] mx-auto w-full max-w-[240px] mb-3">
                  <Mail className="w-4 h-4 text-[#16325B]" />
                  <span>Daftar dengan email</span>
                </div>
                <div className="relative z-10 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                  <div className="h-8 rounded-lg bg-[#F2F5FA] px-3 flex items-center text-[11px] text-gray-400">Lalu hubungkan toko lewat OTP</div>
                  <div className="flex items-center justify-center gap-4 mt-3">
                    <span className="w-7 h-7 rounded-full bg-[#F2F5FA] flex items-center justify-center text-[10px] font-bold text-[#16325B]">WA</span>
                    <span className="w-7 h-7 rounded-full bg-[#F2F5FA] flex items-center justify-center text-[10px] font-bold text-[#16325B]">SMS</span>
                    <span className="w-7 h-7 rounded-full bg-[#F2F5FA] flex items-center justify-center text-[10px] font-bold text-[#E3161D]">QR</span>
                  </div>
                </div>
              </div>
              <h3 className="text-[16.5px] font-semibold text-[#0F172A] mt-5">Daftar & Hubungkan Toko</h3>
              <p className="text-[12.5px] text-[#667085] leading-[1.6] mt-1.5">
                Buat akun, login OTP ke Shopee Partner sekali, lalu tempel QRIS statis tokomu.
              </p>
            </div>

            {/* LANGKAH 2 */}
            <div className="md:mt-10">
              <div className="rounded-[24px] bg-[#F5F7FC] border border-gray-100 p-6 h-[255px] relative overflow-hidden flex flex-col justify-center shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                <StepTiles />
                <div className="relative z-10 bg-white/90 rounded-xl px-4 py-2.5 border border-gray-100 flex items-center justify-between mx-2 mb-2 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-4 rounded bg-gray-200" />
                    <div className="h-2 w-20 bg-gray-200 rounded-full" />
                  </div>
                  <div className="h-2 w-8 bg-gray-200 rounded-full" />
                </div>
                <div className="relative z-20 bg-[#8EC5FF] rounded-full py-3 px-5 shadow-[0_10px_24px_rgba(110,170,255,0.65)] flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[12px] font-black text-[#16325B]">KEY</span>
                    <div>
                      <div className="text-[11px] font-semibold text-[#0F172A] font-mono">pgk_test_••••</div>
                      <div className="text-[9.5px] text-[#16325B]/75">API key siap dipakai</div>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-[#16325B]" />
                </div>
                <div className="relative z-10 bg-white/95 rounded-xl px-4 py-2.5 border border-gray-100 flex flex-col gap-2.5 mx-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-[#2D3FE7] text-[8px] font-bold text-white">LIVE</span>
                      <div className="h-2 w-20 bg-gray-200 rounded-full" />
                    </div>
                    <div className="h-2 w-6 bg-gray-100 rounded-full" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-gray-400 text-[8px] font-bold text-white">TEST</span>
                      <div className="h-2 w-16 bg-gray-200 rounded-full" />
                    </div>
                    <div className="h-2 w-6 bg-gray-100 rounded-full" />
                  </div>
                </div>
              </div>
              <h3 className="text-[16.5px] font-semibold text-[#0F172A] mt-5">Buat API Key</h3>
              <p className="text-[12.5px] text-[#667085] leading-[1.6] mt-1.5">
                Mulai dari mode test untuk mencoba alur bayar, lalu buat key live saat siap.
              </p>
            </div>

            {/* LANGKAH 3 */}
            <div className="md:mt-20">
              <div className="rounded-[24px] bg-[#F5F7FC] border border-gray-100 p-6 h-[255px] relative overflow-hidden flex flex-col justify-center shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                <StepTiles even />
                <div className="relative z-10 bg-white/90 rounded-xl px-4 py-2.5 border border-gray-100 flex items-center justify-center gap-2 mx-4 mb-2.5 shadow-sm text-[11px] text-gray-500">
                  <Wallet className="w-3.5 h-3.5 text-gray-400" />
                  <span>Tagihan: Rp150.000</span>
                </div>
                <div className="relative z-20 bg-[#8EC5FF] rounded-full py-3 px-6 shadow-[0_10px_24px_rgba(110,170,255,0.65)] flex items-center justify-center gap-2 mb-2.5 font-semibold text-[12.5px] text-[#0F172A]">
                  <span>Tampilkan QR</span>
                  <ArrowUpRight className="w-4 h-4 text-[#16325B]" />
                </div>
                <div className="relative z-10 bg-white/95 rounded-xl px-4 py-2.5 border border-gray-100 flex items-center justify-center gap-2 mx-4 mb-2 shadow-sm text-[11px] text-gray-500">
                  <span>Status dicek otomatis</span>
                </div>
                <div className="relative z-10 bg-white/80 rounded-xl px-4 py-2 border border-gray-100 flex items-center justify-center gap-2 mx-6 shadow-sm text-[10.5px] text-gray-400">
                  <span>Lunas dalam hitungan detik</span>
                </div>
              </div>
              <h3 className="text-[16.5px] font-semibold text-[#0F172A] mt-5">Tagih dari Aplikasimu</h3>
              <p className="text-[12.5px] text-[#667085] leading-[1.6] mt-1.5">
                Buat tagihan, tampilkan QR, dan tandai pesanan lunas begitu statusnya berubah.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== 6. CONTOH PENGGUNAAN */}
      <section className="relative bg-[#F1F4FA] py-24 overflow-hidden">
        <TileGridBackground variant="light" rows={8} cols={14} />

        <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-10 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[12px] font-medium text-[#6B7385]">Contoh penggunaan</span>
              <h2 className="text-[32px] sm:text-[38px] font-semibold text-[#0F172A] leading-[1.18] tracking-[-0.025em] mt-1">
                Cocok untuk
                <br />
                Berbagai Jenis Usaha
              </h2>
            </div>
            <p className="text-[13px] text-[#667085] leading-[1.6] max-w-[360px]">
              Di mana pun ada tagihan dengan nominal jelas, Crave Pay bisa membuat QR-nya dan mengabari saat sudah dibayar.
            </p>
          </div>
        </div>

        <div className="relative z-10 space-y-5">
          <div className="flex gap-5 px-4 lg:-ml-28 overflow-x-auto no-scrollbar pb-1">
            {useCasesRow1.map((item) => (
              <UseCaseCard key={item.name} {...item} />
            ))}
          </div>
          <div className="flex gap-5 px-4 lg:-ml-64 overflow-x-auto no-scrollbar pt-1">
            {useCasesRow2.map((item) => (
              <UseCaseCard key={item.name} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== 7. FAQ */}
      <section id="faq" className="bg-white py-24">
        <div className="max-w-[1060px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[12px] font-medium text-[#8A93A6]">FAQ</span>
            <h2 className="text-[30px] sm:text-[36px] font-semibold text-[#0F172A] tracking-[-0.025em] mt-1">Yang Sering Ditanyakan</h2>
            <p className="text-[13px] text-[#667085] mt-2">Belum ketemu jawabannya? Tulis ke support@craveservices.my.id.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {[leftFaqs, rightFaqs].map((col, ci) => (
              <div className="space-y-3.5" key={ci}>
                {col.map((faq) => {
                  const isOpen = openFaqIndex === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`rounded-2xl border transition-all duration-200 ${
                        isOpen ? "bg-white border-gray-200 shadow-[0_8px_28px_rgba(0,0,0,0.04)]" : "bg-[#FAFBFE] border-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? "" : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                      >
                        <span className="text-[14px] font-semibold text-[#0F172A]">{faq.question}</span>
                        <span className="w-6 h-6 rounded-full flex items-center justify-center text-[#16325B] shrink-0">
                          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </span>
                      </button>
                      {isOpen && <div className="px-6 pb-5 text-[12.5px] text-[#667085] leading-[1.6]">{faq.answer}</div>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== 8. FOOTER */}
      <footer className="relative bg-[#16325B] text-white pt-20 pb-10 overflow-hidden">
        <TileGridBackground variant="dark" rows={6} cols={14} />

        <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col items-center text-center pb-14 border-b border-white/10">
            <CraveLogo variant="light" />
            <p className="text-[12.5px] text-blue-100/70 max-w-[320px] leading-[1.6] mt-3">
              QRIS nominal pas dengan konfirmasi otomatis, untuk toko dan aplikasi di Indonesia.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {["X", "IG", "In", "YT"].map((soc) => (
                <a
                  key={soc}
                  href="#home"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#8EC5FF] hover:text-[#0F172A] border border-white/10 flex items-center justify-center text-[11px] font-semibold transition-colors"
                >
                  {soc}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-14 border-b border-white/10">
            <div className="lg:col-span-5">
              <h4 className="text-[16px] font-semibold text-white">Dapatkan Kabar Fitur Terbaru</h4>
              <p className="text-[12px] text-blue-100/65 leading-[1.6] mt-2 max-w-[360px]">
                Webhook, link bayar, dan paket berlangganan sedang disiapkan. Tinggalkan email untuk dikabari.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (emailInput.trim()) {
                    setNewsletterNote("Daftar kabar belum dibuka. Sementara, tulis ke support@craveservices.my.id.");
                    setEmailInput("");
                  }
                }}
                className="mt-5 flex items-center gap-2.5 max-w-[390px]"
              >
                <input
                  id="newsletter-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Masukkan email"
                  aria-label="Email"
                  className="flex-1 min-w-0 bg-white/10 border border-white/15 rounded-full px-5 py-2.5 text-[12.5px] text-white placeholder:text-blue-100/50 focus:outline-none focus:border-[#8EC5FF]"
                />
                <button
                  type="submit"
                  className="bg-[#8EC5FF] hover:bg-[#7AB8FF] text-[#0F172A] font-semibold text-[12.5px] px-6 py-2.5 rounded-full shadow-[0_6px_18px_rgba(110,170,255,0.4)] transition-all shrink-0"
                >
                  Kabari Saya
                </button>
              </form>
              {newsletterNote && <p className="mt-3 text-[12px] text-blue-100/80" role="status">{newsletterNote}</p>}
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h5 className="text-[13px] font-semibold text-white mb-3.5">Halaman</h5>
                <ul className="space-y-2.5 text-[12px] text-blue-100/65">
                  {navItems.map((n) => (
                    <li key={n.label}>
                      <a href={n.href} className="hover:text-white transition">{n.label}</a>
                    </li>
                  ))}
                  <li>
                    <Link to="/dashboard" className="hover:text-white transition">Dashboard</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="text-[13px] font-semibold text-white mb-3.5">Produk</h5>
                <p className="text-[12px] text-blue-100/65 leading-[1.6]">
                  Bagian dari Crave Services,
                  <br />
                  bersama Crave POS
                  <br />
                  dan Crave Event.
                </p>
              </div>
              <div>
                <h5 className="text-[13px] font-semibold text-white mb-3.5">Kontak</h5>
                <ul className="space-y-2 text-[12px] text-blue-100/65">
                  <li>support@craveservices.my.id</li>
                  <li>craveservices.my.id</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11.5px] text-blue-100/55">
            <div>© {new Date().getFullYear()} Crave Services. Hak cipta dilindungi.</div>
            <div className="flex items-center gap-6">
              <a href="#home" className="hover:text-white transition">Kebijakan Privasi</a>
              <a href="#home" className="hover:text-white transition">Syarat & Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------ bagian berulang ------------------------------------ */

function BentoCard({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[22px] bg-[#22427A]/85 backdrop-blur-sm border border-white/10 p-6 shadow-xl flex flex-col justify-between">
      <div>
        <h3 className="text-[17px] font-semibold text-white">{title}</h3>
        <p className="text-[12px] text-blue-100/65 leading-[1.55] mt-1.5">{body}</p>
      </div>
      <div className="mt-5 h-[185px] rounded-[16px] bg-[#34558E]/75 border border-white/5 flex items-center justify-center">{children}</div>
    </div>
  );
}

function StepTiles({ even = false }: { even?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 grid grid-cols-3 gap-2 p-3 opacity-60">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className={`rounded-xl h-20 ${(i % 2 === 0) === even ? "bg-white/80" : "bg-[#E7ECF6]/60"}`} />
      ))}
    </div>
  );
}

function UseCaseCard({ quote, name, role, icon }: { quote: string; name: string; role: string; icon: LucideIcon }) {
  return (
    <div className="min-w-[300px] sm:min-w-[350px] bg-white rounded-[20px] p-6 border border-gray-100 shadow-[0_6px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between">
      <div>
        <span className="text-[28px] leading-none font-serif text-gray-300 select-none">❝</span>
        <p className="text-[14.5px] font-medium text-[#141A2A] leading-[1.5] mt-2">{quote}</p>
      </div>
      <div className="flex items-center gap-3 mt-6">
        <UseCaseIcon icon={icon} />
        <div>
          <div className="text-[13px] font-semibold text-[#0F172A]">{name}</div>
          <div className="text-[11px] text-[#6B7385]">{role}</div>
        </div>
      </div>
    </div>
  );
}
