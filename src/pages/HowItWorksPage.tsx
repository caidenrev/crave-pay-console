import { Link } from "react-router-dom";
import {
  ArrowRight,
  Server,
  QrCode,
  Smartphone,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Send,
  ExternalLink,
  RefreshCw,
  Lock,
  FileCode,
  Layers,
} from "lucide-react";
import {
  MarketingLayout,
  PageHero,
  Section,
  StepCard,
  FeatureCard,
  CtaBanner,
} from "../components/marketing";

export default function HowItWorksPage() {
  return (
    <MarketingLayout
      title="Cara Kerja — Bagaimana Crave Pay Bekerja"
      description="Pelajari alur lengkap kerja Crave Pay: pembuatan tagihan, deteksi mutasi ShopeePay otomatis, webhook, siklus hidup status tagihan, dan 3 cara menampilkan pembayaran."
    >
      {/* 1. HERO */}
      <PageHero
        eyebrow="Cara Kerja Crave Pay"
        title={
          <>
            Alur Otomatis dari Tagihan <br className="hidden sm:inline" />
            hingga Konfirmasi Lunas
          </>
        }
        subtitle="Lihat bagaimana Crave Pay menghubungkan aplikasimu, mutasi ShopeePay tokomu, dan pelanggan secara aman dan real-time tanpa penahanan dana."
        actions={[
          { label: "Mulai Integrasi Cepat", to: "/dokumentasi/mulai-cepat", primary: true },
          { label: "Minta Akses Console", to: "/minta-akses", primary: false },
        ]}
      />

      {/* 2. DIAGRAM ALUR UTAMA (HTML/SVG + Tailwind) */}
      <Section
        eyebrow="Arsitektur Alur"
        title="Alur Pembayaran End-to-End"
        description="Enam tahap otomatis dari pelanggan checkout sampai pesanan terkonfirmasi di database aplikasimu."
        variant="white"
      >
        <div className="relative rounded-[28px] bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-10 shadow-sm overflow-hidden">
          {/* Grid visual alur */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {/* Tahap 1: Server Toko */}
            <div className="rounded-[22px] bg-white border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between relative group hover:border-[#2D3FE7] transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#2D3FE7] font-bold text-[13px] flex items-center justify-center">
                    01
                  </span>
                  <Server className="w-5 h-5 text-[#2D3FE7]" />
                </div>
                <h4 className="text-[16px] font-bold text-[#0F172A]">Aplikasimu Buat Tagihan</h4>
                <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
                  Backend server-mu memanggil <code className="text-[#2D3FE7] font-mono text-[11px] bg-[#F1F5F9] px-1 py-0.5 rounded">POST /invoices</code> membawa <code className="font-mono text-[11px]">order_id</code> dan nominal pesanan menggunakan secret key.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#16325B] flex items-center justify-between">
                <span>Secret key di server</span>
                <span className="text-[#2D3FE7]">→ Crave Pay</span>
              </div>
            </div>

            {/* Tahap 2: Crave Pay Gateway */}
            <div className="rounded-[22px] bg-white border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between relative group hover:border-[#16325B] transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-xl bg-[#E2ECFC] text-[#16325B] font-bold text-[13px] flex items-center justify-center">
                    02
                  </span>
                  <QrCode className="w-5 h-5 text-[#16325B]" />
                </div>
                <h4 className="text-[16px] font-bold text-[#0F172A]">QR Dinamis Dibuat</h4>
                <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
                  Crave Pay menghasilkan string QRIS nominal pas dari QRIS tokomu, token checkout (<code className="font-mono text-[11px]">ctk_...</code>), dan URL bayar.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#16325B] flex items-center justify-between">
                <span>Nominal pas & deadline</span>
                <span className="text-[#16325B]">→ Ke Pelanggan</span>
              </div>
            </div>

            {/* Tahap 3: Pelanggan Scan */}
            <div className="rounded-[22px] bg-white border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between relative group hover:border-[#16A34A] transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-xl bg-[#DCFCE7] text-[#16A34A] font-bold text-[13px] flex items-center justify-center">
                    03
                  </span>
                  <Smartphone className="w-5 h-5 text-[#16A34A]" />
                </div>
                <h4 className="text-[16px] font-bold text-[#0F172A]">Pelanggan Scan & Bayar</h4>
                <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
                  Pelanggan scan QR memakai aplikasi e-wallet (GoPay, OVO, DANA, ShopeePay) atau mobile banking. Nominal sudah terisi otomatis.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#16A34A] flex items-center justify-between">
                <span>Scan tanpa ketik nominal</span>
                <span>→ ShopeePay Toko</span>
              </div>
            </div>

            {/* Tahap 4: ShopeePay Merchant */}
            <div className="rounded-[22px] bg-white border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between relative group hover:border-[#EA580C] transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-xl bg-[#FFEDD5] text-[#EA580C] font-bold text-[13px] flex items-center justify-center">
                    04
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-[#EA580C]" />
                </div>
                <h4 className="text-[16px] font-bold text-[#0F172A]">Uang Masuk ke Tokomu</h4>
                <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
                  Dana pembayaran langsung masuk ke saldo ShopeePay merchant tokomu. Crave Pay tidak menampung saldo atau menahan uangmu.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#EA580C] flex items-center justify-between">
                <span>Rp0 potongan Crave Pay</span>
                <span>→ Mutasi Merchant</span>
              </div>
            </div>

            {/* Tahap 5: Deteksi Mutasi */}
            <div className="rounded-[22px] bg-white border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between relative group hover:border-[#8B5CF6] transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-xl bg-[#F3E8FF] text-[#8B5CF6] font-bold text-[13px] flex items-center justify-center">
                    05
                  </span>
                  <RefreshCw className="w-5 h-5 text-[#8B5CF6]" />
                </div>
                <h4 className="text-[16px] font-bold text-[#0F172A]">Crave Pay Deteksi Mutasi</h4>
                <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
                  Gateway mendeteksi transaksi masuk yang cocok berdasarkan nominal pas dan rentang waktu aktif. Tagihan ditandai <code className="font-bold text-[#16A34A]">paid</code>.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#8B5CF6] flex items-center justify-between">
                <span>Pencocokan 1 : 1</span>
                <span>→ Webhook Trigger</span>
              </div>
            </div>

            {/* Tahap 6: Webhook ke Aplikasimu */}
            <div className="rounded-[22px] bg-white border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between relative group hover:border-[#2D3FE7] transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#2D3FE7] font-bold text-[13px] flex items-center justify-center">
                    06
                  </span>
                  <Send className="w-5 h-5 text-[#2D3FE7]" />
                </div>
                <h4 className="text-[16px] font-bold text-[#0F172A]">Webhook Dikirim ke Server</h4>
                <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
                  Crave Pay mengirim HTTP POST event <code className="font-mono text-[11px]">invoice.paid</code> lengkap dengan tanda tangan HMAC-SHA256 untuk memproses pesanan.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#2D3FE7] flex items-center justify-between">
                <span>Verifikasi signature</span>
                <span>✓ Pesanan Lunas</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. LANGKAH MEMULAI */}
      <Section
        eyebrow="Panduan Langkah Demi Langkah"
        title="5 Langkah Cepat Memulai dengan Crave Pay"
        description="Ikuti langkah berikut untuk menyambungkan toko fisik atau aplikasimu ke gateway Crave Pay."
        variant="muted"
      >
        <div className="space-y-6">
          <StepCard
            step={1}
            tag="Akses Akun"
            title="Minta Akses & Masuk ke Console"
            description="Isi formulir permintaan akses dengan data tokomu. Setelah disetujui, kamu akan menerima email aktivasi dan organisasi pribadi sebagai Owner untuk mengelola pembayaran."
          />
          <StepCard
            step={2}
            tag="Koneksi Merchant"
            title="Hubungkan Toko ShopeePay & Atur QRIS Statis"
            description="Masuk ke menu Merchant di dashboard console, lakukan login Shopee Partner menggunakan OTP (via WhatsApp atau SMS), lalu unggah atau tempelkan teks QRIS statis tokomu sebagai basis pembuatan QR dinamis."
          />
          <StepCard
            step={3}
            tag="Kunci API"
            title="Buat Aplikasi & Dapatkan API Key (Coba Mode Test)"
            description="Buat aplikasi di console. Kamu akan langsung mendapatkan secret key (diawali pgk_ untuk server) dan client key (pgk_pub_ untuk browser). Kamu bisa langsung mencoba mode test dengan merchant Sandbox otomatis tanpa perlu menghubungkan ShopeePay terlebih dahulu."
          />
          <StepCard
            step={4}
            tag="Integrasi Kasir / Web"
            title="Buat Tagihan dari Server & Tampilkan ke Pembeli"
            description="Panggil endpoint POST /api/v2/invoices dari backend-mu saat pesanan dibuat. Tampilkan pembayaran ke pembeli dengan menyematkan modal checkout.js, mengalihkan ke halaman redirect_url, atau mencetak QR code secara langsung."
          />
          <StepCard
            step={5}
            tag="Otomasi Pesanan"
            title="Terima Webhook & Tandai Pesanan Lunas"
            description="Konfigurasikan URL webhook HTTPS di console. Begitu pembayaran terdeteksi, server-mu akan menerima notifikasi event invoice.paid. Verifikasi tanda tangan digitalnya dan perbarui status pesanan menjadi lunas seketika."
          />
        </div>
      </Section>

      {/* 4. PENJELASAN DETEKSI PEMBAYARAN */}
      <Section
        eyebrow="Mekanisme Internal"
        title="Bagaimana Deteksi Pembayaran Bekerja?"
        description="Memahami prinsip pencocokan mutasi otomatis tanpa membuka rahasia operasional yang tidak perlu."
        variant="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={CheckCircle2}
            iconBg="bg-[#DCFCE7]"
            iconColor="text-[#16A34A]"
            title="Pencocokan Nominal & Waktu"
            description="Gateway membaca mutasi ShopeePay merchant secara periodik, mencocokkan nominal pasti transaksi masuk dengan tagihan yang sedang berstatus pending dalam jendela waktu aktif."
          />
          <FeatureCard
            icon={ShieldCheck}
            iconBg="bg-[#E0E7FF]"
            iconColor="text-[#2D3FE7]"
            title="Satu Transaksi untuk Satu Tagihan"
            description="Setiap transaksi mutasi ShopeePay hanya dapat dialokasikan untuk melunasi satu tagihan (prinsip 1:1). Tidak ada kemungkinan dua pesanan mengklaim mutasi yang sama."
          />
          <FeatureCard
            icon={Clock}
            iconBg="bg-[#FEF3C7]"
            iconColor="text-[#D97706]"
            title="Kedaluwarsa Otomatis"
            description="Setiap tagihan memiliki batas waktu (default 10 menit, bisa diatur 1–60 menit). Tagihan yang tidak dibayar dalam batas waktu otomatis menjadi expired dan tidak akan memicu mutasi keliru."
          />
        </div>
      </Section>

      {/* 5. SIKLUS HIDUP TAGIHAN (STATUS LIFECYCLE) */}
      <Section
        eyebrow="Siklus Transaksi"
        title="Siklus Hidup Status Tagihan (Invoice Lifecycle)"
        description="Setiap tagihan di Crave Pay memiliki alur status yang tegas dan terprediksi."
        variant="muted"
      >
        <div className="rounded-[26px] bg-white border border-[#E2E8F0] p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative items-center">
            {/* Status: PENDING */}
            <div className="rounded-2xl bg-[#FEF3C7]/60 border border-amber-200 p-6 flex flex-col items-center text-center">
              <span className="w-12 h-12 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center font-bold text-lg mb-3">
                <Clock className="w-6 h-6" />
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FEF3C7] text-[#D97706] font-bold text-[12px] uppercase tracking-wider mb-2">
                pending
              </span>
              <h4 className="text-[16px] font-bold text-[#0F172A]">Menunggu Pembayaran</h4>
              <p className="text-[12.5px] text-[#475569] mt-2">
                Tagihan baru dibuat. QR aktif dan siap discan oleh pelanggan sebelum waktu berakhir.
              </p>
            </div>

            {/* Cabang Lunas / Kedaluwarsa */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Status: PAID */}
              <div className="rounded-2xl bg-[#DCFCE7]/60 border border-green-200 p-6 flex flex-col items-center text-center">
                <span className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold text-lg mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </span>
                <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#16A34A] font-bold text-[12px] uppercase tracking-wider mb-2">
                  paid (Lunas)
                </span>
                <h4 className="text-[16px] font-bold text-[#0F172A]">Pembayaran Berhasil</h4>
                <p className="text-[12.5px] text-[#475569] mt-2">
                  Mutasi terdeteksi cocok. Tagihan lunas, mencatat <code className="font-mono text-[11px]">paid_at</code>, dan memicu webhook <code className="font-mono text-[11px]">invoice.paid</code>.
                </p>
              </div>

              {/* Status: EXPIRED */}
              <div className="rounded-2xl bg-[#F1F5F9] border border-slate-200 p-6 flex flex-col items-center text-center">
                <span className="w-12 h-12 rounded-full bg-[#E2E8F0] text-[#64748B] flex items-center justify-center font-bold text-lg mb-3">
                  <RefreshCw className="w-6 h-6" />
                </span>
                <span className="px-3 py-1 rounded-full bg-[#E2E8F0] text-[#64748B] font-bold text-[12px] uppercase tracking-wider mb-2">
                  expired (Kedaluwarsa)
                </span>
                <h4 className="text-[16px] font-bold text-[#0F172A]">Batas Waktu Habis</h4>
                <p className="text-[12.5px] text-[#475569] mt-2">
                  Melewati waktu kedaluwarsa tanpa ada mutasi masuk. Memusnahkan sesi QR dan memicu webhook <code className="font-mono text-[11px]">invoice.expired</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 6. TIGA CARA MENAMPILKAN PEMBAYARAN */}
      <Section
        eyebrow="Fleksibilitas Frontend"
        title="3 Cara Menampilkan Pembayaran ke Pelanggan"
        description="Pilih metode presentasi yang paling cocok dengan alur transaksi toko atau aplikasimu."
        variant="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#E0E7FF] text-[#2D3FE7] flex items-center justify-center font-bold mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-[#0F172A]">1. Popup Checkout (checkout.js)</h3>
              <p className="text-[13px] text-[#475569] mt-2.5 leading-relaxed">
                Menampilkan modal overlay interaktif di atas situs webmu via iframe terisolasi. Tampilan mengikuti tema warna merchant di console.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                to="/dokumentasi/popup-checkout"
                className="text-[13px] font-bold text-[#2D3FE7] hover:underline inline-flex items-center gap-1"
              >
                <span>Lihat Panduan Popup</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold mb-4">
                <ExternalLink className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-[#0F172A]">2. Halaman Bayar (redirect_url)</h3>
              <p className="text-[13px] text-[#475569] mt-2.5 leading-relaxed">
                Cukup alihkan pelanggan ke URL yang dikembalikan dari API. Pelanggan membuka halaman siap pakai yang responsif dengan timer hitung mundur.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                to="/dokumentasi/halaman-bayar"
                className="text-[13px] font-bold text-[#16A34A] hover:underline inline-flex items-center gap-1"
              >
                <span>Lihat Panduan Redirect</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center font-bold mb-4">
                <FileCode className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-[#0F172A]">3. Render QR Sendiri (qris_string)</h3>
              <p className="text-[13px] text-[#475569] mt-2.5 leading-relaxed">
                Gunakan raw string QRIS atau data image Base64 untuk mencetak ke kertas struk printer thermal kasir atau merender QR di aplikasi mobile native.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                to="/dokumentasi/qr-sendiri"
                className="text-[13px] font-bold text-[#D97706] hover:underline inline-flex items-center gap-1"
              >
                <span>Lihat Panduan QR Sendiri</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. RINGKASAN KEAMANAN */}
      <Section
        eyebrow="Proteksi Menyeluruh"
        title="Standar Keamanan Tingkat Tinggi"
        description="Dirancang dengan prinsip Zero-Trust dan enkripsi berlapis untuk melindungi bisnis dan pelangganmu."
        variant="muted"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm">
            <h4 className="text-[15px] font-bold text-[#0F172A] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#2D3FE7]" />
              <span>Secret Key Hanya di Server</span>
            </h4>
            <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
              Secret key (pgk_) hanya boleh disimpan di environment variable server. Gateway hanya menyimpan representasi hash kriptografisnya.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm">
            <h4 className="text-[15px] font-bold text-[#0F172A] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
              <span>Sesi Shopee Terenkripsi</span>
            </h4>
            <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
              Token sesi Shopee merchant dienkripsi dengan standar industri. Password akun dan kode OTP tidak pernah disimpan sama sekali.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm">
            <h4 className="text-[15px] font-bold text-[#0F172A] flex items-center gap-2">
              <Send className="w-4 h-4 text-[#2D3FE7]" />
              <span>Tanda Tangan Webhook HMAC</span>
            </h4>
            <p className="text-[12.5px] text-[#64748B] mt-2 leading-relaxed">
              Setiap event webhook dilengkapi header X-CravePay-Signature untuk memverifikasi keaslian pengirim dan mencegah serangan replay.
            </p>
          </div>
        </div>
      </Section>

      {/* 8. CTA BANNER */}
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 pb-20 lg:pb-24">
        <CtaBanner
          eyebrow="Mulai Integrasi"
          title="Siap Menguji Alur Pembayaran dalam Mode Test?"
          description="Gunakan merchant Sandbox otomatis untuk mencoba pembuatan tagihan dan simulasi pembayaran tanpa perlu menghubungkan ShopeePay sungguhan."
          primaryAction={{ label: "Buka Panduan Mulai Cepat", to: "/dokumentasi/mulai-cepat" }}
          secondaryAction={{ label: "Minta Akses Console", to: "/minta-akses" }}
        />
      </div>
    </MarketingLayout>
  );
}
