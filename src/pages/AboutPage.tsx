import { ShieldCheck, Zap, Store, Wallet, Check, X } from "lucide-react";
import { MarketingLayout, PageHero, Section, FeatureCard, StatBox, CtaSection } from "../components/marketing";
import { WalletLogo } from "../components/brands";
import { paymentBrands } from "../content/landing";

const problems = [
  { title: "Nominal rawan salah ketik", body: "Pembeli mengetik angka sendiri, kadang kurang bayar atau kelebihan nol." },
  { title: "Antrean kasir tertahan", body: "Kasir harus membuka HP toko untuk memastikan mutasi sudah masuk sebelum menyerahkan pesanan." },
  { title: "Sistem tidak tahu kapan uang masuk", body: "Toko online atau POS tetap butuh input manual untuk menandai pesanan lunas." },
  { title: "Bukti transfer bisa dipalsukan", body: "Screenshot pembayaran mudah diedit dan sulit dicek di jam ramai." },
];

const solutions = [
  { title: "Nominal terkunci di QR", body: "Pelanggan cukup scan, tidak perlu mengetik jumlah bayar." },
  { title: "Lunas terdeteksi otomatis", body: "Gateway mencocokkan pembayaran dengan mutasi ShopeePay merchant tokomu." },
  { title: "Webhook ke aplikasimu", body: "Status pesanan di web, kasir, atau aplikasi berubah sendiri begitu lunas." },
  { title: "Dana langsung ke tokomu", body: "Crave Pay tidak menampung uang. Pembayaran masuk ke saldo ShopeePay merchant." },
];

const ecosystem = [
  { name: "Crave POS", body: "QRIS nominal pas langsung di layar kasir dan struk." },
  { name: "Toko online", body: "Checkout web & mobile tanpa konfirmasi manual." },
  { name: "Crave Event", body: "E-tiket terkirim setelah QR terbayar." },
];

export default function AboutPage() {
  return (
    <MarketingLayout
      title="Tentang Kami — Apa itu Crave Pay"
      description="Crave Pay adalah gateway pembayaran QRIS nominal pas untuk toko dan aplikasi di Indonesia. Dana langsung ke ShopeePay merchant tanpa potongan per transaksi."
    >
      <PageHero
        eyebrow="Tentang Crave Pay"
        title={
          <>
            Gateway QRIS nominal pas <br className="hidden sm:inline" />
            untuk toko & aplikasimu
          </>
        }
        subtitle="Tagihan dibuat dengan nominal pas, lunas terdeteksi otomatis, dan dana langsung masuk ke merchant ShopeePay tokomu. Tidak perlu lagi cek mutasi satu per satu."
        actions={[
          { label: "Minta Akses", to: "/minta-akses", primary: true },
          { label: "Lihat Cara Kerja", to: "/cara-kerja" },
        ]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-[860px]">
          <StatBox value="Rp0" label="Potongan per transaksi" />
          <StatBox value="1 : 1" label="Satu bayar, satu tagihan" />
          <StatBox value="QRIS" label="Semua e-wallet & m-banking" />
        </div>
      </PageHero>

      {/* Masalah vs solusi */}
      <Section
        eyebrow="Kenapa Crave Pay"
        title="QRIS statis saja belum cukup"
        description="Stiker QRIS di meja kasir atau di website memang praktis, tapi pengecekannya masih manual dan memakan waktu."
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-[26px] bg-[#F5F7FC] p-7 sm:p-8">
            <span className="text-[12px] font-medium text-[#8A93A6]">Dengan QRIS statis</span>
            <h3 className="text-[19px] font-semibold text-[#0F172A] tracking-tight mt-1 mb-6">Kasir & pemilik cek mutasi satu per satu</h3>
            <ul className="space-y-4">
              {problems.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-white border border-gray-200 text-[#8A93A6] flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3" />
                  </span>
                  <div>
                    <div className="text-[13.5px] font-semibold text-[#0F172A]">{p.title}</div>
                    <div className="text-[13px] text-[#667085] leading-[1.6] mt-0.5">{p.body}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-[26px] bg-[#16325B] p-7 sm:p-8 overflow-hidden">
            <span className="text-[12px] font-medium text-blue-200/70">Dengan Crave Pay</span>
            <h3 className="text-[19px] font-semibold text-white tracking-tight mt-1 mb-6">QRIS dinamis & konfirmasi otomatis</h3>
            <ul className="space-y-4">
              {solutions.map((s) => (
                <li key={s.title} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#8EC5FF] text-[#16325B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <div>
                    <div className="text-[13.5px] font-semibold text-white">{s.title}</div>
                    <div className="text-[13px] text-blue-100/65 leading-[1.6] mt-0.5">{s.body}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Cerita */}
      <Section
        variant="muted"
        eyebrow="Cerita kami"
        title="Lahir dari meja kasir"
        description="Crave Pay awalnya dibangun untuk kebutuhan Crave POS sendiri, lalu dibuka untuk toko dan developer lain."
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-4 text-[14px] text-[#475569] leading-[1.75]">
            <p>
              Crave Pay adalah bagian dari ekosistem <strong className="font-semibold text-[#0F172A]">Crave Services</strong>, bersama{" "}
              <strong className="font-semibold text-[#0F172A]">Crave POS</strong> untuk kafe, resto, dan retail, serta{" "}
              <strong className="font-semibold text-[#0F172A]">Crave Event</strong> untuk tiket dan registrasi acara.
            </p>
            <p>
              Saat mengembangkan Crave POS, masalah yang paling sering muncul di jam ramai justru sederhana: kasir bergantian meminjam HP toko hanya untuk
              memastikan pembayaran QRIS pelanggan sudah masuk.
            </p>
            <p>
              Kami butuh QRIS dengan nominal pas per pesanan, dan sistem kasir yang langsung tahu saat uangnya masuk. Gateway itulah yang sekarang menjadi Crave
              Pay.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-white border border-gray-100 p-6 shadow-[0_14px_45px_rgba(0,0,0,0.055)]">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-9 h-9 rounded-xl bg-[#8EC5FF] text-[#16325B] flex items-center justify-center">
                  <Store className="w-[18px] h-[18px]" />
                </span>
                <div>
                  <div className="text-[14.5px] font-semibold text-[#0F172A]">Ekosistem Crave Services</div>
                  <div className="text-[12px] text-[#8A93A6]">Satu gateway untuk semua produk</div>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {ecosystem.map((e) => (
                  <div key={e.name} className="py-3 flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF] mt-2 shrink-0" />
                    <div className="text-[13px] text-[#667085] leading-[1.6]">
                      <span className="font-semibold text-[#0F172A]">{e.name}</span> — {e.body}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Prinsip */}
      <Section eyebrow="Prinsip produk" title="Yang kami pegang" description="Tiga hal yang jadi dasar setiap keputusan produk di Crave Pay.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FeatureCard
            icon={ShieldCheck}
            badge="Keamanan"
            title="Aman sejak awal"
            description="Sesi Shopee merchant disimpan terenkripsi. Password dan OTP tidak pernah disimpan. API key disimpan sebagai hash."
          />
          <FeatureCard
            icon={Zap}
            badge="Sederhana"
            title="Integrasi tanpa ribet"
            description="Cukup satu endpoint untuk membuat tagihan dan satu webhook untuk menerima status. Popup checkout.js dan halaman bayar sudah siap pakai."
          />
          <FeatureCard
            icon={Wallet}
            badge="Transparan"
            title="Rp0 potongan transaksi"
            description="Crave Pay tidak mengambil komisi dari penjualanmu. Uang pelanggan masuk utuh ke saldo ShopeePay tokomu."
          />
        </div>
      </Section>

      {/* Metode bayar */}
      <Section
        variant="muted"
        align="center"
        eyebrow="Metode bayar pelanggan"
        title="Satu QR, semua aplikasi"
        description="Pelanggan bisa membayar dari aplikasi apa pun yang mendukung QRIS."
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
          {paymentBrands.map((b) => (
            <div
              key={b.id}
              className={`h-[72px] rounded-2xl bg-white border border-gray-100 shadow-[0_6px_20px_rgba(0,0,0,0.03)] flex items-center justify-center px-6 ${
                "wide" in b && b.wide ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <WalletLogo id={b.id} className={b.h} />
            </div>
          ))}
        </div>
        <p className="text-[12.5px] text-[#8A93A6] max-w-xl mx-auto text-center">
          Termasuk mobile banking seperti BCA, Mandiri, BRI, BNI, dan e-wallet yang terdaftar di Bank Indonesia.
        </p>
      </Section>

      <CtaSection
        title="Siap mencoba Crave Pay?"
        description="Minta akses untuk mendapatkan organisasi sendiri, atau baca dokumentasinya dulu untuk melihat cara integrasinya."
        primaryAction={{ label: "Minta Akses", to: "/minta-akses" }}
        secondaryAction={{ label: "Baca Dokumentasi", to: "/dokumentasi" }}
      />
    </MarketingLayout>
  );
}
