import {
  ShieldCheck,
  AlertTriangle,
  Zap,
  Store,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  MarketingLayout,
  PageHero,
  Section,
  FeatureCard,
  StatBox,
  CtaBanner,
} from "../components/marketing";
import { WalletLogo } from "../components/brands";
import { paymentBrands } from "../content/landing";

export default function AboutPage() {
  return (
    <MarketingLayout
      title="Tentang Kami — Apa itu Crave Pay"
      description="Crave Pay adalah gateway pembayaran QRIS nominal pas untuk toko dan aplikasi di Indonesia. Dana langsung ke ShopeePay merchant tanpa potongan per transaksi."
    >
      {/* 1. HERO */}
      <PageHero
        eyebrow="Tentang Crave Pay"
        title={
          <>
            Gateway QRIS Nominal Pas untuk <br className="hidden sm:inline" />
            Toko & Aplikasimu
          </>
        }
        subtitle="Crave Pay hadir untuk menghilangkan proses manual cek mutasi QRIS. Tagihan dibuat dengan nominal pas, lunas terdeteksi otomatis, dan dana langsung masuk ke merchant ShopeePay tokomu."
        actions={[
          { label: "Minta Akses", to: "/minta-akses", primary: true },
          { label: "Lihat Cara Kerja", to: "/cara-kerja", primary: false },
        ]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <StatBox
            value="Rp0"
            label="Potongan per transaksi"
            description="Uang masuk 100% utuh ke saldo merchant tokomu"
          />
          <StatBox
            value="1 : 1"
            label="Satu bayar, satu tagihan"
            description="Tidak tertukar antar pesanan karena dicocokkan otomatis"
          />
          <StatBox
            value="100%"
            label="Semua aplikasi QRIS"
            description="Pelanggan bebas scan dari e-wallet & mobile banking apa saja"
          />
        </div>
      </PageHero>

      {/* 2. MASALAH vs SOLUSI */}
      <Section
        eyebrow="Tantangan & Solusi"
        title="Mengapa QRIS Statis Biasa Tidak Lagi Cukup?"
        description="Menerima QRIS dengan stiker statis di meja kasir atau di website membawa banyak kendala operasional yang memakan waktu."
        variant="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Sisi Masalah: QRIS Statis */}
          <div className="rounded-[26px] bg-[#FFF8F8] border border-red-100 p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100/70 text-red-700 text-[12px] font-bold mb-5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Kendala QRIS Statis Manual</span>
              </div>
              <h3 className="text-[20px] font-semibold text-[#0F172A] mb-4">
                Kasir & pemilik harus cek mutasi satu per satu
              </h3>
              <ul className="space-y-3.5 text-[13.5px] text-[#475569]">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-bold">
                    ✕
                  </span>
                  <span>
                    <strong>Nominal rawan salah ketik:</strong> Pembeli sering keliru mengetik angka (kurang bayar atau salah tambah nol).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-bold">
                    ✕
                  </span>
                  <span>
                    <strong>Antrean kasir terhambat:</strong> Kasir harus membuka HP toko untuk memeriksa apakah mutasi sudah masuk sebelum menyerahkan barang.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-bold">
                    ✕
                  </span>
                  <span>
                    <strong>Tidak ada notifikasi ke sistem:</strong> Toko online atau sistem POS tidak tahu kapan pembayaran masuk tanpa input manual.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-bold">
                    ✕
                  </span>
                  <span>
                    <strong>Rawan penipuan:</strong> Rentan terhadap bukti transfer palsu atau screenshot yang diedit oleh pihak tidak bertanggung jawab.
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-red-100/80 text-[12.5px] text-red-600 font-medium">
              Hasil: Waktu terbuang, rawan selisih kas, dan pengalaman pelanggan terganggu.
            </div>
          </div>

          {/* Sisi Solusi: Crave Pay */}
          <div className="rounded-[26px] bg-[#F2F7FF] border border-blue-100 p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#16325B] text-[12px] font-bold mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#2D3FE7]" />
                <span>Solusi Crave Pay</span>
              </div>
              <h3 className="text-[20px] font-semibold text-[#0F172A] mb-4">
                QRIS dinamis nominal pas & konfirmasi otomatis
              </h3>
              <ul className="space-y-3.5 text-[13.5px] text-[#475569]">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#8EC5FF] text-[#16325B] flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-bold">
                    ✓
                  </span>
                  <span>
                    <strong>Nominal terkunci di QR:</strong> Pelanggan cukup scan tanpa mengetik nominal, menghilangkan risiko salah bayar.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#8EC5FF] text-[#16325B] flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-bold">
                    ✓
                  </span>
                  <span>
                    <strong>Deteksi mutasi instan:</strong> Gateway mencocokkan transaksi langsung dari mutasi ShopeePay merchant tokomu.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#8EC5FF] text-[#16325B] flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-bold">
                    ✓
                  </span>
                  <span>
                    <strong>Webhook ke aplikasi:</strong> Status pesanan di web, kasir, atau aplikasi langsung berubah menjadi lunas secara real-time.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#8EC5FF] text-[#16325B] flex items-center justify-center shrink-0 mt-0.5 text-[12px] font-bold">
                    ✓
                  </span>
                  <span>
                    <strong>Dana langsung ke tokomu:</strong> Crave Pay tidak menampung atau menahan dana. Pembayaran langsung masuk ke saldo ShopeePay merchant.
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-blue-100/80 text-[12.5px] text-[#2D3FE7] font-semibold">
              Hasil: Checkout cepat, kasir tenang, dan transaksi tercatat otomatis di sistem.
            </div>
          </div>
        </div>
      </Section>

      {/* 3. SIAPA DI BALIK CRAVE PAY */}
      <Section
        eyebrow="Cerita Kami"
        title="Lahir dari Kebutuhan Nyata Kasir Toko"
        description="Crave Pay bukan sekadar produk teknologi, melainkan solusi yang lahir dari operasional F&B dan retail sehari-hari."
        variant="muted"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 text-[14.5px] text-[#475569] leading-[1.7]">
            <p>
              Crave Pay adalah bagian dari ekosistem <strong>Crave Services</strong>, bersama lini produk{" "}
              <strong>Crave POS</strong> (sistem point-of-sale modern untuk kafe, resto, dan retail) serta{" "}
              <strong>Crave Event</strong> (platform manajemen tiket dan registrasi acara).
            </p>
            <p>
              Saat mengembangkan Crave POS, kami menghadapi masalah klasik di meja kasir: antrean panjang saat jam ramai karena kasir harus bergantian meminjam ponsel toko hanya untuk memastikan pembayaran QRIS pelanggan sudah masuk.
            </p>
            <p>
              Kami membutuhkan cara agar QRIS bisa digenerate dengan nominal pas per struk pesanan, dan sistem kasir langsung mengetahui detik itu juga saat uang sudah masuk ke mutasi toko. Gateway yang awalnya dibangun untuk Crave POS kini telah disempurnakan menjadi platform mandiri yang dapat digunakan oleh pemilik usaha dan developer di seluruh Indonesia.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[12.5px] font-semibold text-[#16325B]">
                Crave POS
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[12.5px] font-semibold text-[#16325B]">
                Crave Event
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[12.5px] font-semibold text-[#16325B]">
                Crave Pay
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-sm space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#8EC5FF] flex items-center justify-center text-[#16325B]">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-[#0F172A]">Crave Services Ecosystem</h4>
                  <p className="text-[12px] text-[#64748B]">Terhubung untuk produktivitas toko</p>
                </div>
              </div>
              <div className="space-y-3 pt-2 text-[13px] text-[#475569]">
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#2D3FE7]" />
                  <span><strong>POS Kasir:</strong> QRIS otomatis di layar kasir & struk belanja.</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#16325B]" />
                  <span><strong>Toko Online:</strong> Checkout web & mobile tanpa konfirmasi manual.</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#8EC5FF]" />
                  <span><strong>Tiket Event:</strong> E-tiket terkirim instan setelah QR terbayar.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. TIGA PRINSIP UTAMA */}
      <Section
        eyebrow="Prinsip Produk"
        title="Prinsip yang Kami Pegang Teguh"
        description="Tiga fondasi utama yang mendasari setiap baris kode dan keputusan produk di Crave Pay."
        variant="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={ShieldCheck}
            iconBg="bg-[#DCFCE7]"
            iconColor="text-[#16A34A]"
            badge="Keamanan"
            title="Aman Sejak Awal"
            description="Sesi Shopee merchant disimpan terenkripsi secara aman. Password dan kode OTP tidak pernah disimpan. API key disimpan sebagai hash satu arah."
          />
          <FeatureCard
            icon={Zap}
            iconBg="bg-[#E0E7FF]"
            iconColor="text-[#2D3FE7]"
            badge="Kesederhanaan"
            title="Integrasi Tanpa Ribet"
            description="Hanya butuh dua endpoint API untuk membuat tagihan dan menerima webhook. Tersedia popup checkout.js siap pakai dan halaman bayar instan."
          />
          <FeatureCard
            icon={Wallet}
            iconBg="bg-[#FEF3C7]"
            iconColor="text-[#D97706]"
            badge="Transparansi"
            title="Rp0 Biaya Transaksi"
            description="Crave Pay tidak memotong komisi per transaksi penjualanmu. Dana pelanggan masuk 100% utuh langsung ke saldo ShopeePay tokomu."
          />
        </div>
      </Section>

      {/* 5. METODE BAYAR PELANGGAN */}
      <Section
        eyebrow="Jangkauan Pembayaran"
        title="Satu QR untuk Semua Aplikasi Pembayaran di Indonesia"
        description="Pelanggan tokomu dapat membayar dengan aplikasi keuangan apa pun yang mendukung QRIS nasional tanpa batasan."
        variant="muted"
        align="center"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 mb-8">
          {paymentBrands.map((b) => (
            <div
              key={b.id}
              className={`h-[78px] rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center px-6 hover:shadow-md transition-all ${
                "wide" in b && b.wide ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <WalletLogo id={b.id} className={b.h} />
            </div>
          ))}
        </div>
        <p className="text-[13px] text-[#64748B] max-w-xl mx-auto">
          Mendukung seluruh mobile banking nasional (BCA, Mandiri, BRI, BNI, CIMB Niaga, Permata, Jenius, Blu, dll.) serta semua e-wallet terdaftar di Bank Indonesia.
        </p>
      </Section>

      {/* 6. CTA BANNER */}
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 pb-20 lg:pb-24">
        <CtaBanner
          eyebrow="Mulai Sekarang"
          title="Tingkatkan Pengalaman Bayar Toko & Aplikasimu"
          description="Daftarkan tokomu lewat permintaan akses atau jelajahi dokumentasi teknis kami untuk melihat kemudahan integrasinya."
          primaryAction={{ label: "Minta Akses Sekarang", to: "/minta-akses" }}
          secondaryAction={{ label: "Pelajari Dokumentasi", to: "/dokumentasi" }}
        />
      </div>
    </MarketingLayout>
  );
}
