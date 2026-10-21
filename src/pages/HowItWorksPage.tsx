import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Server,
  QrCode,
  Smartphone,
  Wallet,
  RefreshCw,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Lock,
  Layers,
  ExternalLink,
  FileCode,
  type LucideIcon,
} from "lucide-react";
import { MarketingLayout, PageHero, Section, StepCard, FeatureCard, CtaSection } from "../components/marketing";

const code = "font-mono text-[11.5px] px-1 py-0.5 rounded bg-white/10 text-[#BFDBFF]";

const flow: { icon: LucideIcon; title: string; body: ReactNode; foot: string }[] = [
  {
    icon: Server,
    title: "Aplikasimu membuat tagihan",
    body: (
      <>
        Server-mu memanggil <code className={code}>POST /invoices</code> dengan <code className={code}>order_id</code> dan nominal, memakai secret key.
      </>
    ),
    foot: "Secret key hanya di server",
  },
  {
    icon: QrCode,
    title: "QR dinamis dibuat",
    body: "Crave Pay membuat QRIS nominal pas dari QRIS statis tokomu, lengkap dengan token checkout dan URL bayar.",
    foot: "Nominal pas & batas waktu",
  },
  {
    icon: Smartphone,
    title: "Pelanggan scan & bayar",
    body: "Pelanggan scan dari e-wallet atau mobile banking apa pun. Nominal sudah terisi, tinggal konfirmasi.",
    foot: "Tanpa ketik nominal",
  },
  {
    icon: Wallet,
    title: "Uang masuk ke tokomu",
    body: "Dana langsung masuk ke saldo ShopeePay merchant. Crave Pay tidak menampung atau menahan uangmu.",
    foot: "Rp0 potongan Crave Pay",
  },
  {
    icon: RefreshCw,
    title: "Mutasi dicocokkan",
    body: (
      <>
        Gateway menemukan transaksi masuk yang cocok dengan nominal dan waktu tagihan, lalu menandainya <code className={code}>paid</code>.
      </>
    ),
    foot: "Satu mutasi, satu tagihan",
  },
  {
    icon: Send,
    title: "Webhook ke server-mu",
    body: (
      <>
        Server-mu menerima event <code className={code}>invoice.paid</code> bertanda tangan HMAC-SHA256, lalu memproses pesanan.
      </>
    ),
    foot: "Pesanan lunas",
  },
];

const lifecycle = [
  {
    icon: Clock,
    status: "pending",
    title: "Menunggu pembayaran",
    body: "Tagihan baru dibuat. QR aktif dan bisa discan sampai batas waktunya habis.",
  },
  {
    icon: CheckCircle2,
    status: "paid",
    title: "Lunas",
    body: (
      <>
        Mutasi yang cocok ditemukan. <code className="font-mono text-[11.5px]">paid_at</code> dicatat dan webhook{" "}
        <code className="font-mono text-[11.5px]">invoice.paid</code> dikirim.
      </>
    ),
    highlight: true,
  },
  {
    icon: RefreshCw,
    status: "expired",
    title: "Kedaluwarsa",
    body: (
      <>
        Batas waktu lewat tanpa pembayaran. QR tidak berlaku lagi dan webhook <code className="font-mono text-[11.5px]">invoice.expired</code> dikirim.
      </>
    ),
  },
];

const displayModes = [
  {
    icon: Layers,
    title: "Popup checkout.js",
    body: "Modal pembayaran muncul di atas situsmu lewat iframe terisolasi, mengikuti tema yang kamu atur di console.",
    to: "/dokumentasi/popup-checkout",
    link: "Panduan popup",
  },
  {
    icon: ExternalLink,
    title: "Halaman bayar (redirect_url)",
    body: "Arahkan pelanggan ke URL dari API. Halaman bayar siap pakai, responsif, dan sudah ada hitung mundurnya.",
    to: "/dokumentasi/halaman-bayar",
    link: "Panduan halaman bayar",
  },
  {
    icon: FileCode,
    title: "Render QR sendiri",
    body: "Pakai qris_string untuk mencetak QR di struk printer thermal atau menampilkannya di aplikasi mobile.",
    to: "/dokumentasi/qr-sendiri",
    link: "Panduan QR sendiri",
  },
];

export default function HowItWorksPage() {
  return (
    <MarketingLayout
      title="Cara Kerja — Bagaimana Crave Pay Bekerja"
      description="Pelajari alur lengkap kerja Crave Pay: pembuatan tagihan, deteksi mutasi ShopeePay otomatis, webhook, siklus hidup status tagihan, dan 3 cara menampilkan pembayaran."
    >
      <PageHero
        eyebrow="Cara kerja"
        title={
          <>
            Dari tagihan sampai lunas, <br className="hidden sm:inline" />
            semuanya otomatis
          </>
        }
        subtitle="Crave Pay menghubungkan aplikasimu, mutasi ShopeePay tokomu, dan pelanggan. Uang tetap langsung ke tokomu."
        actions={[
          { label: "Mulai Integrasi", to: "/dokumentasi/mulai-cepat", primary: true },
          { label: "Minta Akses", to: "/minta-akses" },
        ]}
      />

      {/* Alur */}
      <Section
        variant="navy"
        eyebrow="Alur pembayaran"
        title="Enam langkah, tanpa campur tangan"
        description="Dari pelanggan checkout sampai pesanan terkonfirmasi di database aplikasimu."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {flow.map((f, i) => (
            <div key={f.title} className="rounded-[22px] bg-[#22427A]/85 backdrop-blur-sm border border-white/10 p-6 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-9 h-9 rounded-xl bg-[#8EC5FF] text-[#16325B] flex items-center justify-center">
                    <f.icon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="text-[13px] font-bold text-blue-200/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="text-[16.5px] font-semibold text-white tracking-tight">{f.title}</h3>
                <p className="text-[13px] text-blue-100/65 leading-[1.65] mt-2">{f.body}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 text-[12px] text-blue-200/70">{f.foot}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Langkah memulai */}
      <Section
        variant="muted"
        eyebrow="Mulai"
        title="Lima langkah untuk mulai"
        description="Urutan dari minta akses sampai pesanan pertama tertandai lunas otomatis."
      >
        <div className="space-y-4">
          <StepCard
            step={1}
            tag="Akses"
            title="Minta akses & masuk ke console"
            description="Isi formulir permintaan akses. Setelah disetujui, kamu menerima email undangan dan organisasi sendiri sebagai Owner."
          />
          <StepCard
            step={2}
            tag="Merchant"
            title="Hubungkan ShopeePay & QRIS statis"
            description="Di menu Merchant, login Shopee Partner dengan OTP lewat WhatsApp atau SMS, lalu unggah atau tempel QRIS statis tokomu sebagai dasar QR dinamis."
          />
          <StepCard
            step={3}
            tag="API key"
            title="Buat aplikasi & ambil API key"
            description="Kamu mendapat secret key (pgk_) untuk server dan client key (pgk_pub_) untuk browser. Mode test bisa langsung dicoba dengan merchant Sandbox, tanpa ShopeePay sungguhan."
          />
          <StepCard
            step={4}
            tag="Integrasi"
            title="Buat tagihan & tampilkan ke pembeli"
            description="Panggil POST /api/v2/invoices dari backend saat pesanan dibuat. Tampilkan lewat popup checkout.js, redirect_url, atau render QR sendiri."
          />
          <StepCard
            step={5}
            tag="Webhook"
            title="Terima webhook & tandai lunas"
            description="Atur URL webhook HTTPS di console. Saat pembayaran terdeteksi, server-mu menerima invoice.paid. Verifikasi tanda tangannya, lalu tandai pesanan lunas."
          />
        </div>
      </Section>

      {/* Deteksi */}
      <Section eyebrow="Deteksi pembayaran" title="Bagaimana lunas terdeteksi?" description="Prinsip pencocokan mutasi yang dipakai gateway.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FeatureCard
            icon={CheckCircle2}
            title="Nominal & waktu"
            description="Gateway membaca mutasi ShopeePay merchant secara berkala dan mencocokkan nominal transaksi masuk dengan tagihan pending yang masih aktif."
          />
          <FeatureCard
            icon={ShieldCheck}
            title="Satu mutasi, satu tagihan"
            description="Setiap mutasi hanya bisa melunasi satu tagihan. Dua pesanan tidak bisa mengklaim pembayaran yang sama."
          />
          <FeatureCard
            icon={Clock}
            title="Kedaluwarsa otomatis"
            description="Setiap tagihan punya batas waktu. Tagihan yang tidak dibayar tepat waktu menjadi expired, sehingga tidak tercocokkan dengan mutasi yang salah."
          />
        </div>
      </Section>

      {/* Status */}
      <Section variant="muted" eyebrow="Status tagihan" title="Tiga status, alurnya jelas" description="Tagihan selalu dimulai dari pending, lalu berakhir paid atau expired.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {lifecycle.map((s) => (
            <div
              key={s.status}
              className={`rounded-[22px] p-6 ${
                s.highlight ? "bg-[#16325B] text-white shadow-[0_14px_45px_rgba(22,50,91,0.25)]" : "bg-white border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.035)]"
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${s.highlight ? "bg-[#8EC5FF] text-[#16325B]" : "bg-[#F1F4FA] text-[#16325B]"}`}>
                  <s.icon className="w-[18px] h-[18px]" />
                </span>
                <code className={`font-mono text-[12px] ${s.highlight ? "text-[#8EC5FF]" : "text-[#8A93A6]"}`}>{s.status}</code>
              </div>
              <h3 className={`text-[16.5px] font-semibold tracking-tight ${s.highlight ? "text-white" : "text-[#0F172A]"}`}>{s.title}</h3>
              <p className={`text-[13px] leading-[1.65] mt-2 ${s.highlight ? "text-blue-100/70" : "text-[#667085]"}`}>{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 3 cara menampilkan */}
      <Section eyebrow="Tampilan pembayaran" title="Tiga cara menampilkan QR" description="Pilih yang paling cocok dengan alur toko atau aplikasimu.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {displayModes.map((m) => (
            <FeatureCard key={m.title} icon={m.icon} title={m.title} description={m.body}>
              <Link to={m.to} className="text-[13px] font-medium text-[#16325B] hover:text-[#2D5AA0] inline-flex items-center gap-1.5 transition-colors">
                {m.link}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* Keamanan */}
      <Section variant="muted" eyebrow="Keamanan" title="Dijaga di setiap titik" description="Kunci, sesi merchant, dan webhook dilindungi dengan cara yang berbeda.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FeatureCard
            icon={Lock}
            title="Secret key hanya di server"
            description="Simpan pgk_ di environment variable server. Gateway hanya menyimpan hash-nya, bukan kunci aslinya."
          />
          <FeatureCard
            icon={ShieldCheck}
            title="Sesi Shopee terenkripsi"
            description="Token sesi merchant disimpan terenkripsi. Password akun dan kode OTP tidak pernah disimpan."
          />
          <FeatureCard
            icon={Send}
            title="Webhook bertanda tangan"
            description="Setiap webhook membawa header X-CravePay-Signature (HMAC + timestamp) agar server-mu bisa memastikan pengirimnya asli."
          />
        </div>
      </Section>

      <CtaSection
        eyebrow="Mode test"
        title="Coba alurnya tanpa uang sungguhan"
        description="Merchant Sandbox otomatis tersedia untuk mencoba pembuatan tagihan dan simulasi pembayaran sebelum menghubungkan ShopeePay."
        primaryAction={{ label: "Panduan Mulai Cepat", to: "/dokumentasi/mulai-cepat" }}
        secondaryAction={{ label: "Minta Akses", to: "/minta-akses" }}
      />
    </MarketingLayout>
  );
}
