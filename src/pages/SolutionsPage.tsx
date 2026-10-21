import { useState } from "react";
import {
  Coffee,
  ShoppingBag,
  CalendarDays,
  Ticket,
  Home,
  Check,
  X,
  Users,
  Palette,
  FileSpreadsheet,
  Bell,
  Sliders,
  Plus,
  Minus,
  Layers,
} from "lucide-react";
import {
  MarketingLayout,
  PageHero,
  Section,
  FeatureCard,
  CtaBanner,
} from "../components/marketing";

interface SolutionFaq {
  q: string;
  a: string;
}

const solutionFaqs: SolutionFaq[] = [
  {
    q: "Apakah Crave Pay bisa digunakan untuk bisnis dengan banyak cabang?",
    a: "Sangat bisa. Dalam satu organisasi Crave Pay, kamu dapat menghubungkan banyak merchant ShopeePay untuk masing-masing cabang, dan membuat aplikasi terpisah dengan API key serta konfigurasi webhook masing-masing.",
  },
  {
    q: "Apakah uang pembayaran aman dan tidak ditahan oleh Crave Pay?",
    a: "Sangat aman. Dana pembayaran pelanggan masuk langsung ke rekening saldo ShopeePay merchant tokomu. Crave Pay murni gateway perangkat lunak yang membaca mutasi untuk menandai status tagihan, tanpa pernah menampung atau menahan uangmu.",
  },
  {
    q: "Apakah pelanggan harus punya aplikasi ShopeePay untuk membayar?",
    a: "Tidak harus. QRIS adalah standar nasional Bank Indonesia. Pelanggan dapat memindai dan membayar menggunakan aplikasi apa pun yang mendukung QRIS: GoPay, OVO, DANA, LinkAja, BCA Mobile, Livin' Mandiri, BRImo, BNI Mobile, Jenius, Blu, dan puluhan aplikasi perbankan lainnya.",
  },
  {
    q: "Bagaimana jika koneksi kasir terputus saat pelanggan sedang membayar?",
    a: "Pengecekan mutasi dilakukan di server cloud Crave Pay secara otomatis setiap menit. Webhook akan tetap terkirim ke server-mu dan status tagihan tetap tercatat lunas di database, sehingga pesanan aman saat koneksi kasir kembali online.",
  },
  {
    q: "Apakah ada biaya bulanan atau potongan per transaksi dari Crave Pay?",
    a: "Crave Pay menerapkan Rp0 potongan per transaksi. Selama masa rilis ini layanan dapat digunakan secara gratis. Paket berlangganan bulanan tanpa potongan transaksi sedang disiapkan.",
  },
];

export default function SolutionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <MarketingLayout
      title="Solusi — Fungsi dan Kegunaan Crave Pay"
      description="Satu gateway QRIS nominal pas untuk kasir POS, e-commerce, sistem booking, tiket event, penagihan manual, dan platform SaaS di Indonesia."
    >
      {/* 1. HERO */}
      <PageHero
        eyebrow="Solusi Crave Pay"
        title={
          <>
            Satu Gateway untuk Semua Tempat <br className="hidden sm:inline" />
            Kamu Menerima QRIS
          </>
        }
        subtitle="Dari kasir meja toko fisik, toko online, sistem pemesanan tiket, hingga platform multi-tenant. Otomatiskan penerimaan pembayaran tanpa pusing cek mutasi."
        actions={[
          { label: "Minta Akses Sekarang", to: "/minta-akses", primary: true },
          { label: "Lihat Dokumentasi Teknis", to: "/dokumentasi", primary: false },
        ]}
      />

      {/* 2. KASUS PENGGUNAAN (USE CASES) */}
      <Section
        eyebrow="Kasus Penggunaan"
        title="Dirancang untuk Berbagai Model Bisnis"
        description="Penerimaan QRIS nominal pas dapat diterapkan di berbagai skenario transaksi sehari-hari."
        variant="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={Coffee}
            iconBg="bg-[#FEF3C7]"
            iconColor="text-[#D97706]"
            badge="Kasir & Retail"
            title="Kasir & POS Toko Fisik"
            description="Tampilkan QRIS dengan nominal belanja di layar monitor kedua atau cetak di kertas struk kasir. Begitu pelanggan scan, layar kasir langsung berubah menjadi lunas otomatis tanpa antrean menumpuk."
          />

          <FeatureCard
            icon={ShoppingBag}
            iconBg="bg-[#E0E7FF]"
            iconColor="text-[#2D3FE7]"
            badge="E-Commerce"
            title="Toko Online & Checkout Web"
            description="Sematkan popup modal checkout.js di website tokomu. Pelanggan menyelesaikan transaksi dalam 10 detik, pesanan otomatis berstatus diproses tanpa perlu upload bukti transfer."
          />

          <FeatureCard
            icon={CalendarDays}
            iconBg="bg-[#DCFCE7]"
            iconColor="text-[#16A34A]"
            badge="Booking & Reservasi"
            title="Sistem Reservasi & Lapangan"
            description="Kunci slot waktu booking lapangan futsal, badminton, atau studio foto hanya setelah QR dibayar tepat waktu. Hindari pemesanan fiktif (ghost booking) dengan timer kedaluwarsa otomatis."
          />

          <FeatureCard
            icon={Ticket}
            iconBg="bg-[#F3E8FF]"
            iconColor="text-[#8B5CF6]"
            badge="Event & Hiburan"
            title="Tiket Event & Seminar"
            description="Terbitkan e-tiket via email atau WhatsApp secara instan detik itu juga saat tagihan QRIS lunas terkonfirmasi oleh webhook."
          />

          <FeatureCard
            icon={Home}
            iconBg="bg-[#FFE4E6]"
            iconColor="text-[#E11D48]"
            badge="Tagihan Rutin"
            title="Invoice & Iuran Bulanan"
            description="Kirimkan link pembayaran via WhatsApp untuk tagihan sewa kos, langganan internet, atau iuran komunitas dengan nominal pas yang tidak tertukar antar penyewa."
          />

          <FeatureCard
            icon={Layers}
            iconBg="bg-[#CFFAFE]"
            iconColor="text-[#0891B2]"
            badge="SaaS & Platform"
            title="Platform SaaS Multi-Tenant"
            description="Kelola banyak merchant dan banyak aplikasi dalam satu akun organisasi console. Setiap merchant toko klien memiliki identitas dan pencatatan transaksi terpisah."
          />
        </div>
      </Section>

      {/* 3. FITUR CONSOLE UNTUK PEMILIK USAHA */}
      <Section
        eyebrow="Console Bisnis"
        title="Fitur Console Lengkap untuk Mengelola Pembayaran"
        description="Kelola toko, tim, transaksi, dan integrasi dari satu dashboard yang mudah dipahami."
        variant="muted"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2D3FE7] flex items-center justify-center font-bold mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-[17px] font-bold text-[#0F172A]">Banyak Merchant & Aplikasi</h4>
            <p className="text-[13px] text-[#64748B] mt-2 leading-relaxed">
              Hubungkan beberapa akun ShopeePay merchant cabang dan buat aplikasi dengan kunci API serta URL webhook tersendiri.
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold mb-4">
              <Sliders className="w-5 h-5" />
            </div>
            <h4 className="text-[17px] font-bold text-[#0F172A]">Mode Test & Sandbox</h4>
            <p className="text-[13px] text-[#64748B] mt-2 leading-relaxed">
              Coba alur pembayaran dan simulasi tagihan lunas/kedaluwarsa menggunakan merchant Sandbox tanpa uang sungguhan.
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center font-bold mb-4">
              <Palette className="w-5 h-5" />
            </div>
            <h4 className="text-[17px] font-bold text-[#0F172A]">Kustomisasi Checkout</h4>
            <p className="text-[13px] text-[#64748B] mt-2 leading-relaxed">
              Sesuaikan warna aksen brand tokomu, tema terang/gelap, kelengkungan sudut kartu, dan opsi unduh QR di modal pembayaran.
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#8B5CF6] flex items-center justify-center font-bold mb-4">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="text-[17px] font-bold text-[#0F172A]">Peran Tim Terstruktur</h4>
            <p className="text-[13px] text-[#64748B] mt-2 leading-relaxed">
              Ajak anggota tim dengan hak akses presisi: Owner (penuh), Admin (kelola toko & anggota), Developer (kunci API & webhook), dan Viewer (lihat laporan).
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#E0E7FF] text-[#16325B] flex items-center justify-center font-bold mb-4">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h4 className="text-[17px] font-bold text-[#0F172A]">Ekspor Transaksi CSV</h4>
            <p className="text-[13px] text-[#64748B] mt-2 leading-relaxed">
              Unduh riwayat tagihan, status bayar, dan waktu transaksi ke format spreadsheet CSV untuk mempermudah pencatatan pembukuan.
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#FFE4E6] text-[#E11D48] flex items-center justify-center font-bold mb-4">
              <Bell className="w-5 h-5" />
            </div>
            <h4 className="text-[17px] font-bold text-[#0F172A]">Peringatan Email Otomatis</h4>
            <p className="text-[13px] text-[#64748B] mt-2 leading-relaxed">
              Notifikasi email langsung dikirimkan ke Owner dan Admin jika sesi Shopee merchant terputus sehingga bisa segera dihubungkan kembali.
            </p>
          </div>
        </div>
      </Section>

      {/* 4. PERBANDINGAN: QRIS STATIS VS CRAVE PAY */}
      <Section
        eyebrow="Tabel Perbandingan"
        title="QRIS Statis Biasa vs Crave Pay"
        description="Perbandingan komprehensif antara metode stiker QRIS konvensional dengan gateway Crave Pay."
        variant="white"
      >
        <div className="overflow-x-auto rounded-[24px] border border-[#E2E8F0] shadow-sm">
          <table className="w-full text-left border-collapse min-w-[620px]">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[13px] text-[#64748B]">
                <th className="py-4.5 px-6 font-semibold w-1/3">Aspek Operasional</th>
                <th className="py-4.5 px-6 font-semibold w-1/3 text-red-700 bg-red-50/40">
                  QRIS Statis Konvensional
                </th>
                <th className="py-4.5 px-6 font-semibold w-1/3 text-[#16325B] bg-blue-50/50">
                  Crave Pay Gateway
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[13.5px]">
              <tr>
                <td className="py-4 px-6 font-semibold text-[#0F172A]">Input Nominal</td>
                <td className="py-4 px-6 text-[#64748B] bg-red-50/20">
                  <span className="inline-flex items-center gap-1.5 text-red-600 font-medium">
                    <X className="w-4 h-4 shrink-0" />
                    Pelanggan ketik sendiri (sering salah)
                  </span>
                </td>
                <td className="py-4 px-6 text-[#0F172A] bg-blue-50/30 font-medium">
                  <span className="inline-flex items-center gap-1.5 text-[#16A34A]">
                    <Check className="w-4 h-4 shrink-0 font-bold" />
                    Terkunci otomatis di QR (nominal pas)
                  </span>
                </td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-semibold text-[#0F172A]">Verifikasi Pembayaran</td>
                <td className="py-4 px-6 text-[#64748B] bg-red-50/20">
                  <span className="inline-flex items-center gap-1.5 text-red-600 font-medium">
                    <X className="w-4 h-4 shrink-0" />
                    Buka HP toko cek mutasi per transaksi
                  </span>
                </td>
                <td className="py-4 px-6 text-[#0F172A] bg-blue-50/30 font-medium">
                  <span className="inline-flex items-center gap-1.5 text-[#16A34A]">
                    <Check className="w-4 h-4 shrink-0 font-bold" />
                    Otomatis terdeteksi dalam hitungan detik
                  </span>
                </td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-semibold text-[#0F172A]">Notifikasi ke Sistem / Web</td>
                <td className="py-4 px-6 text-[#64748B] bg-red-50/20">
                  <span className="inline-flex items-center gap-1.5 text-red-600 font-medium">
                    <X className="w-4 h-4 shrink-0" />
                    Tidak ada (wajib input kasir manual)
                  </span>
                </td>
                <td className="py-4 px-6 text-[#0F172A] bg-blue-50/30 font-medium">
                  <span className="inline-flex items-center gap-1.5 text-[#16A34A]">
                    <Check className="w-4 h-4 shrink-0 font-bold" />
                    Webhook instan ke server tokomu
                  </span>
                </td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-semibold text-[#0F172A]">Waktu Antrean Kasir</td>
                <td className="py-4 px-6 text-[#64748B] bg-red-50/20">
                  <span className="text-red-600 font-medium">Lama (1–2 menit per orang)</span>
                </td>
                <td className="py-4 px-6 text-[#0F172A] bg-blue-50/30 font-medium">
                  <span className="text-[#16A34A]">Sangat cepat (hanya beberapa detik)</span>
                </td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-semibold text-[#0F172A]">Risiko Penipuan Screenshot</td>
                <td className="py-4 px-6 text-[#64748B] bg-red-50/20">
                  <span className="text-red-600 font-medium">Tinggi (rawan bukti transfer palsu)</span>
                </td>
                <td className="py-4 px-6 text-[#0F172A] bg-blue-50/30 font-medium">
                  <span className="text-[#16A34A]">Nol (sistem hanya percaya mutasi valid)</span>
                </td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-semibold text-[#0F172A]">Potongan Crave Pay</td>
                <td className="py-4 px-6 text-[#64748B] bg-red-50/20">-</td>
                <td className="py-4 px-6 text-[#0F172A] bg-blue-50/30 font-bold text-[#16325B]">
                  Rp0 per transaksi
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* 5. FAQ KHUSUS SOLUSI */}
      <Section
        eyebrow="Tanya Jawab Solusi"
        title="Pertanyaan yang Sering Diajukan"
        description="Informasi penting mengenai penerapan Crave Pay untuk berbagai jenis usaha."
        variant="muted"
      >
        <div className="max-w-3xl mx-auto space-y-3.5">
          {solutionFaqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "bg-white border-slate-200 shadow-sm"
                    : "bg-white/80 border-[#E2E8F0] hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-[15px] font-semibold text-[#0F172A]">{faq.q}</span>
                  <span className="w-7 h-7 rounded-full bg-[#F1F5F9] text-[#16325B] flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-[13.5px] text-[#475569] leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* 6. CTA BANNER */}
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 pb-20 lg:pb-24">
        <CtaBanner
          eyebrow="Tingkatkan Bisnismu"
          title="Solusi QRIS Tepat untuk Usahamu"
          description="Dapatkan akses console Crave Pay dan mulailah menerima pembayaran otomatis tanpa biaya transaksi."
          primaryAction={{ label: "Minta Akses Sekarang", to: "/minta-akses" }}
          secondaryAction={{ label: "Buka Dokumentasi Developer", to: "/dokumentasi" }}
        />
      </div>
    </MarketingLayout>
  );
}
