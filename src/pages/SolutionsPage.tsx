import { useState } from "react";
import {
  Coffee,
  ShoppingBag,
  CalendarDays,
  Ticket,
  Home,
  Layers,
  Users,
  Palette,
  FileSpreadsheet,
  Bell,
  Sliders,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import { MarketingLayout, PageHero, Section, FeatureCard, CtaSection } from "../components/marketing";

const useCases = [
  {
    icon: Coffee,
    badge: "Kasir & retail",
    title: "Kasir & POS toko fisik",
    body: "Tampilkan QR dengan nominal belanja di layar kedua atau cetak di struk. Begitu dibayar, layar kasir langsung berubah lunas.",
  },
  {
    icon: ShoppingBag,
    badge: "E-commerce",
    title: "Toko online",
    body: "Pasang popup checkout.js di websitemu. Pesanan otomatis diproses tanpa pembeli perlu mengunggah bukti transfer.",
  },
  {
    icon: CalendarDays,
    badge: "Booking",
    title: "Reservasi & sewa lapangan",
    body: "Kunci slot booking hanya setelah QR dibayar. Tagihan yang tidak dibayar kedaluwarsa sendiri, jadi slot tidak tertahan pemesan fiktif.",
  },
  {
    icon: Ticket,
    badge: "Event",
    title: "Tiket event & seminar",
    body: "Kirim e-tiket lewat email atau WhatsApp segera setelah webhook mengonfirmasi pembayaran.",
  },
  {
    icon: Home,
    badge: "Tagihan rutin",
    title: "Iuran & tagihan bulanan",
    body: "Bagikan link bayar untuk sewa kos, langganan internet, atau iuran komunitas. Nominalnya pas sehingga tidak tertukar antar penyewa.",
  },
  {
    icon: Layers,
    badge: "Platform",
    title: "Platform multi-toko",
    body: "Kelola banyak merchant dan aplikasi dalam satu organisasi. Transaksi tiap toko tercatat terpisah.",
  },
];

const consoleFeatures = [
  { icon: Layers, title: "Banyak merchant & aplikasi", body: "Hubungkan beberapa merchant ShopeePay dan buat aplikasi dengan API key serta webhook masing-masing." },
  { icon: Sliders, title: "Mode test & Sandbox", body: "Simulasikan tagihan lunas atau kedaluwarsa dengan merchant Sandbox, tanpa uang sungguhan." },
  { icon: Palette, title: "Tampilan checkout", body: "Atur warna aksen, tema terang/gelap, sudut kartu, dan opsi unduh QR di modal pembayaran." },
  { icon: Users, title: "Peran tim", body: "Owner, Admin, Developer, dan Viewer, masing-masing dengan akses yang sesuai tugasnya." },
  { icon: FileSpreadsheet, title: "Ekspor CSV", body: "Unduh riwayat tagihan dan status bayar ke CSV untuk pembukuan." },
  { icon: Bell, title: "Peringatan email", body: "Owner dan Admin mendapat email saat sesi Shopee merchant terputus, supaya bisa segera disambungkan lagi." },
];

const comparison = [
  { aspect: "Nominal", statis: "Diketik sendiri oleh pembeli", crave: "Terkunci di QR, nominal pas" },
  { aspect: "Cek pembayaran", statis: "Buka HP toko, cek mutasi manual", crave: "Terdeteksi otomatis" },
  { aspect: "Notifikasi ke sistem", statis: "Tidak ada, input manual", crave: "Webhook ke server-mu" },
  { aspect: "Antrean kasir", statis: "Tertahan menunggu cek mutasi", crave: "Lanjut begitu status lunas" },
  { aspect: "Bukti transfer palsu", statis: "Bergantung pada ketelitian kasir", crave: "Hanya mutasi masuk yang dihitung" },
  { aspect: "Potongan Crave Pay", statis: "—", crave: "Rp0 per transaksi" },
];

const faqs = [
  {
    q: "Bisa dipakai untuk usaha dengan banyak cabang?",
    a: "Bisa. Dalam satu organisasi kamu bisa menghubungkan beberapa merchant ShopeePay untuk tiap cabang, dan membuat aplikasi terpisah dengan API key serta webhook masing-masing.",
  },
  {
    q: "Apakah uangnya ditahan oleh Crave Pay?",
    a: "Tidak. Pembayaran pelanggan masuk langsung ke saldo ShopeePay merchant tokomu. Crave Pay hanya membaca mutasi untuk menandai status tagihan.",
  },
  {
    q: "Apakah pelanggan harus punya ShopeePay?",
    a: "Tidak. QRIS adalah standar nasional, jadi pelanggan bisa bayar dari GoPay, OVO, DANA, LinkAja, atau mobile banking yang mendukung QRIS.",
  },
  {
    q: "Bagaimana kalau koneksi kasir putus saat pelanggan membayar?",
    a: "Pengecekan mutasi berjalan di server Crave Pay, bukan di perangkat kasir. Status tagihan tetap tercatat lunas dan webhook tetap dikirim, jadi pesanan aman saat kasir kembali online.",
  },
  {
    q: "Ada biaya bulanan atau potongan per transaksi?",
    a: "Tidak ada potongan per transaksi. Selama masa rilis awal layanan bisa dipakai gratis; paket berlangganan sedang disiapkan.",
  },
];

export default function SolutionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <MarketingLayout
      title="Solusi — Fungsi dan Kegunaan Crave Pay"
      description="Satu gateway QRIS nominal pas untuk kasir POS, e-commerce, sistem booking, tiket event, penagihan manual, dan platform multi-toko di Indonesia."
    >
      <PageHero
        eyebrow="Solusi"
        title={
          <>
            Satu gateway untuk semua <br className="hidden sm:inline" />
            tempat kamu menerima QRIS
          </>
        }
        subtitle="Kasir toko, toko online, booking, tiket, sampai tagihan bulanan. Pembayaran tercatat otomatis tanpa cek mutasi manual."
        actions={[
          { label: "Minta Akses", to: "/minta-akses", primary: true },
          { label: "Lihat Dokumentasi", to: "/dokumentasi" },
        ]}
      />

      {/* Kasus penggunaan */}
      <Section eyebrow="Kasus penggunaan" title="Cocok untuk banyak model usaha" description="QRIS nominal pas bisa dipakai di hampir semua skenario transaksi sehari-hari.">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {useCases.map((u) => (
            <FeatureCard key={u.title} icon={u.icon} badge={u.badge} title={u.title} description={u.body} />
          ))}
        </div>
      </Section>

      {/* Fitur console */}
      <Section variant="navy" eyebrow="Console" title="Semua diatur dari satu dashboard" description="Kelola toko, tim, transaksi, dan integrasi di satu tempat.">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {consoleFeatures.map((f) => (
            <FeatureCard key={f.title} tone="navy" icon={f.icon} title={f.title} description={f.body} />
          ))}
        </div>
      </Section>

      {/* Perbandingan */}
      <Section eyebrow="Perbandingan" title="QRIS statis vs Crave Pay" description="Perbedaan sehari-hari antara stiker QRIS biasa dan gateway Crave Pay.">
        <div className="overflow-x-auto rounded-[24px] bg-white border border-gray-100 shadow-[0_14px_45px_rgba(0,0,0,0.055)]">
          <table className="w-full text-left border-collapse min-w-[620px]">
            <thead>
              <tr className="text-[12.5px]">
                <th className="py-4 px-6 font-medium text-[#8A93A6] w-[28%]">Aspek</th>
                <th className="py-4 px-6 font-medium text-[#8A93A6] w-[36%]">QRIS statis</th>
                <th className="py-4 px-6 font-semibold text-white bg-[#16325B] w-[36%]">Crave Pay</th>
              </tr>
            </thead>
            <tbody className="text-[13.5px]">
              {comparison.map((row, i) => {
                const last = i === comparison.length - 1;
                return (
                  <tr key={row.aspect} className="border-t border-gray-100">
                    <td className="py-4 px-6 font-medium text-[#0F172A]">{row.aspect}</td>
                    <td className="py-4 px-6 text-[#667085]">{row.statis}</td>
                    <td className={`py-4 px-6 bg-[#F1F6FF] text-[#16325B] ${last ? "font-semibold" : "font-medium"}`}>
                      <span className="inline-flex items-start gap-2">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#2D5AA0]" strokeWidth={2.5} />
                        {row.crave}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {/* FAQ */}
      <Section variant="muted" align="center" eyebrow="FAQ" title="Pertanyaan seputar penggunaan">
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border bg-white transition-all duration-200 ${isOpen ? "border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)]" : "border-gray-100"}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-[14px] font-semibold text-[#0F172A]">{faq.q}</span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? "bg-[#8EC5FF] text-[#16325B]" : "bg-[#F1F4FA] text-[#16325B]"
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
                {isOpen && <div className="px-5 sm:px-6 pb-5 -mt-1 text-[12.5px] sm:text-[13px] text-[#667085] leading-[1.7]">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </Section>

      <CtaSection
        title="Mulai terima QRIS otomatis"
        description="Dapatkan akses console Crave Pay dan terima pembayaran tanpa potongan per transaksi."
        primaryAction={{ label: "Minta Akses", to: "/minta-akses" }}
        secondaryAction={{ label: "Dokumentasi Developer", to: "/dokumentasi" }}
      />
    </MarketingLayout>
  );
}
